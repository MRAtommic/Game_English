/**
 * Cloudflare Worker Proxy for Bak Lae English Gemini AI Tutor.
 * Keeps GEMINI_API_KEY strictly on the server (set via `wrangler secret put GEMINI_API_KEY`).
 * Includes Origin enforcement, per-IP rate limiting, and automatic Gemini model discovery/failover.
 */

const RATE_WINDOW_MS = 60_000;
const MAX_REQ_PER_WINDOW = 20;
const MODEL_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const DEFAULT_FALLBACK_MODEL = "gemini-3.5-flash-lite";
const EXCLUDED_MODEL_RE = /(embedding|tts|image|omni|transcribe|genie|decision|lyria|robotics|computer-use|customtools|aqa)/i;

const ipBuckets = new Map();
let cachedWorkingModel = "";
let cachedDiscoveredModels = [];
let cachedModelsFetchedAt = 0;

function isRateLimited(ip, now) {
  const key = ip || "unknown";
  let hits = ipBuckets.get(key) || [];
  hits = hits.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (hits.length >= MAX_REQ_PER_WINDOW) {
    ipBuckets.set(key, hits);
    return true;
  }
  hits.push(now);
  ipBuckets.set(key, hits);
  if (ipBuckets.size > 1000) {
    const oldestKey = ipBuckets.keys().next().value;
    ipBuckets.delete(oldestKey);
  }
  return false;
}

function scoreModelName(id) {
  const lower = id.toLowerCase();
  let score = 0;
  // Prefer free-tier friendly fast chat tiers first
  if (lower.includes("flash-lite")) score += 300;
  else if (lower.includes("flash")) score += 220;
  else if (lower.includes("hydrogen")) score += 210;
  else if (lower.includes("argon")) score += 180;
  else if (lower.includes("pro") || lower.includes("carbon") || lower.includes("neon")) score += 80;
  else score += 140;

  // Prefer newer generation numbers (e.g. gemini-5 > gemini-4 > gemini-3.5)
  const verMatch = lower.match(/^gemini-(\d+)(?:\.(\d+))?/);
  if (verMatch) {
    score += parseInt(verMatch[1], 10) * 30 + (verMatch[2] ? parseInt(verMatch[2], 10) * 2 : 0);
  }
  if (lower.includes("preview") || lower.includes("exp")) score -= 25;
  return score;
}

function extractSuggestedModel(errData) {
  const msg = String((errData && errData.error && errData.error.message) || "");
  const m = msg.match(/(?:use|try|replace(?:\s+with)?)\s+models\/(gemini-[a-z0-9.-]+)/i);
  return m && m[1] ? m[1] : "";
}

async function discoverChatModels(apiKey, forceRefresh) {
  const now = Date.now();
  if (!forceRefresh && cachedDiscoveredModels.length && now - cachedModelsFetchedAt < MODEL_CACHE_TTL_MS) {
    return cachedDiscoveredModels;
  }
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?pageSize=100&key=${encodeURIComponent(apiKey)}`
    );
    if (!res.ok) return cachedDiscoveredModels;
    const json = await res.json();
    const list = Array.isArray(json && json.models) ? json.models : [];
    const ranked = list
      .filter((m) => {
        const name = String((m && m.name) || "").replace(/^models\//, "");
        const methods = Array.isArray(m && m.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
        return (
          /^gemini-[a-z0-9.-]+$/i.test(name) &&
          !EXCLUDED_MODEL_RE.test(name) &&
          methods.includes("generateContent")
        );
      })
      .map((m) => String(m.name).replace(/^models\//, ""))
      .sort((a, b) => scoreModelName(b) - scoreModelName(a));
    if (ranked.length) {
      cachedDiscoveredModels = ranked;
      cachedModelsFetchedAt = now;
    }
    return ranked;
  } catch (e) {
    return cachedDiscoveredModels;
  }
}

export default {
  async fetch(request, env) {
    const allowedOrigins = (env.ALLOWED_ORIGINS || "*")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const allowAll = allowedOrigins.includes("*");
    const origin = request.headers.get("Origin") || "";
    const originAllowed = allowAll || (origin && allowedOrigins.includes(origin));
    const corsOrigin = allowAll ? (origin || "*") : (originAllowed ? origin : allowedOrigins[0] || "");

    const corsHeaders = {
      "Access-Control-Allow-Origin": corsOrigin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Expose-Headers": "X-Baklae-Model",
      "Vary": "Origin"
    };

    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (!originAllowed) {
      return Response.json({ error: "Origin not allowed" }, { status: 403, headers: corsHeaders });
    }
    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({
        ok: true,
        service: "baklae-gemini-proxy",
        configured: Boolean(env.GEMINI_API_KEY),
        activeModel: cachedWorkingModel || DEFAULT_FALLBACK_MODEL,
        rateLimitPerMin: MAX_REQ_PER_WINDOW
      }, { status: 200, headers: corsHeaders });
    }
    if (request.method === "GET" && url.pathname === "/models") {
      if (!env.GEMINI_API_KEY) {
        return Response.json({ error: "Server missing GEMINI_API_KEY secret" }, { status: 500, headers: corsHeaders });
      }
      const models = await discoverChatModels(env.GEMINI_API_KEY, false);
      return Response.json({
        ok: true,
        activeModel: cachedWorkingModel || models[0] || DEFAULT_FALLBACK_MODEL,
        models
      }, { status: 200, headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
    }
    if (!env.GEMINI_API_KEY) {
      return Response.json({ error: "Server missing GEMINI_API_KEY secret" }, { status: 500, headers: corsHeaders });
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";
    if (isRateLimited(clientIp, Date.now())) {
      return Response.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429, headers: Object.assign({ "Retry-After": "60" }, corsHeaders) }
      );
    }

    try {
      const body = await request.json();
      const rawContents = Array.isArray(body && body.contents) ? body.contents.slice(-10) : [];
      if (!rawContents.length) {
        return Response.json({ error: "Missing conversation contents" }, { status: 400, headers: corsHeaders });
      }

      // Clamp each turn text length to protect token budget
      const contents = rawContents.map((turn) => ({
        role: turn && turn.role === "model" ? "model" : "user",
        parts: Array.isArray(turn && turn.parts)
          ? turn.parts.slice(0, 2).map((p) => ({ text: String((p && p.text) || "").slice(0, 2000) }))
          : [{ text: "" }]
      }));

      const rawModel = typeof body.model === "string" ? body.model : DEFAULT_FALLBACK_MODEL;
      const requestedModel = /^gemini-[a-z0-9.-]+$/i.test(rawModel) ? rawModel : DEFAULT_FALLBACK_MODEL;

      const genCfg = body && body.generationConfig && typeof body.generationConfig === "object"
        ? body.generationConfig
        : {};
      const payload = {
        systemInstruction: body.systemInstruction || undefined,
        contents,
        generationConfig: {
          temperature: typeof genCfg.temperature === "number" ? Math.min(1, Math.max(0.1, genCfg.temperature)) : 0.45,
          maxOutputTokens: typeof genCfg.maxOutputTokens === "number" ? Math.min(800, Math.max(100, genCfg.maxOutputTokens)) : 550
        }
      };

      async function callUpstream(modelId) {
        const upstreamUrl =
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
        const upstreamRes = await fetch(upstreamUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await upstreamRes.json();
        return { status: upstreamRes.status, ok: upstreamRes.ok, data, model: modelId };
      }

      // 1) Try cached healthy model first (if different and requested was the static default), else requested model
      const initialCandidates = [];
      if (cachedWorkingModel && cachedWorkingModel !== requestedModel) initialCandidates.push(cachedWorkingModel);
      if (!initialCandidates.includes(requestedModel)) initialCandidates.push(requestedModel);

      let lastResult = null;
      const tried = new Set();

      for (const m of initialCandidates) {
        tried.add(m);
        lastResult = await callUpstream(m);
        if (lastResult.ok) {
          cachedWorkingModel = m;
          return Response.json(lastResult.data, {
            status: lastResult.status,
            headers: Object.assign({ "X-Baklae-Model": m }, corsHeaders)
          });
        }
        // Check if Google error explicitly suggests replacement model name (e.g. "use models/gemini-X")
        const hinted = extractSuggestedModel(lastResult.data);
        if (hinted && !tried.has(hinted)) {
          tried.add(hinted);
          lastResult = await callUpstream(hinted);
          if (lastResult.ok) {
            cachedWorkingModel = hinted;
            return Response.json(lastResult.data, {
              status: lastResult.status,
              headers: Object.assign({ "X-Baklae-Model": hinted }, corsHeaders)
            });
          }
        }
        if (lastResult.status !== 404 && lastResult.status !== 429 && lastResult.status !== 503 && lastResult.status !== 400) {
          break;
        }
      }

      // 2) Auto-discover live available chat models from Google ListModels and try top working candidates
      const discovered = await discoverChatModels(env.GEMINI_API_KEY, lastResult && lastResult.status === 404);
      let extraAttempts = 0;
      for (const candidate of discovered) {
        if (tried.has(candidate) || extraAttempts >= 4) continue;
        tried.add(candidate);
        extraAttempts += 1;
        const attempt = await callUpstream(candidate);
        if (attempt.ok) {
          cachedWorkingModel = candidate;
          return Response.json(attempt.data, {
            status: attempt.status,
            headers: Object.assign({ "X-Baklae-Model": candidate }, corsHeaders)
          });
        }
        lastResult = attempt;
      }

      if (cachedWorkingModel && tried.has(cachedWorkingModel) && (!lastResult || !lastResult.ok)) {
        cachedWorkingModel = "";
      }

      return Response.json(
        (lastResult && lastResult.data) || { error: "Failed to process AI tutor request" },
        { status: (lastResult && lastResult.status) || 502, headers: corsHeaders }
      );
    } catch (err) {
      console.error("Gemini proxy error:", err && err.message ? err.message : err);
      return Response.json({ error: "Failed to process AI tutor request" }, { status: 500, headers: corsHeaders });
    }
  }
};
