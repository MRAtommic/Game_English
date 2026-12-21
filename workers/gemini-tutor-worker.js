/**
 * Cloudflare Worker Proxy for Bak Lae English Gemini AI Tutor.
 * Keeps GEMINI_API_KEY strictly on the server (set via `wrangler secret put GEMINI_API_KEY`).
 * Includes Origin enforcement and per-IP sliding-window rate limiting.
 */

const RATE_WINDOW_MS = 60_000;
const MAX_REQ_PER_WINDOW = 20;
const ipBuckets = new Map();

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
        rateLimitPerMin: MAX_REQ_PER_WINDOW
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

      const rawModel = typeof body.model === "string" ? body.model : "gemini-3.5-flash-lite";
      const safeModel = /^gemini-[a-z0-9.-]+$/i.test(rawModel) ? rawModel : "gemini-3.5-flash-lite";

      const upstreamUrl =
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

      const upstreamRes = await fetch(upstreamUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: body.systemInstruction || undefined,
          contents,
          generationConfig: {
            temperature: 0.45,
            maxOutputTokens: 550
          }
        })
      });

      const data = await upstreamRes.json();
      return Response.json(data, { status: upstreamRes.status, headers: corsHeaders });
    } catch (err) {
      console.error("Gemini proxy error:", err && err.message ? err.message : err);
      return Response.json({ error: "Failed to process AI tutor request" }, { status: 500, headers: corsHeaders });
    }
  }
};
