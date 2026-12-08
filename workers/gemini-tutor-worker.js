/**
 * Optional Cloudflare Worker Proxy for Bak Lae English Gemini AI Tutor.
 * Keeps your GEMINI_API_KEY strictly on the server (set via `wrangler secret put GEMINI_API_KEY`).
 */
export default {
  async fetch(request, env) {
    const allowedOrigins = (env.ALLOWED_ORIGINS || "*").split(",").map((s) => s.trim());
    const origin = request.headers.get("Origin") || "*";
    const corsOrigin = allowedOrigins.includes("*") || allowedOrigins.includes(origin) ? origin : allowedOrigins[0];

    const corsHeaders = {
      "Access-Control-Allow-Origin": corsOrigin || "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
    }
    if (!env.GEMINI_API_KEY) {
      return Response.json({ error: "Server missing GEMINI_API_KEY secret" }, { status: 500, headers: corsHeaders });
    }

    try {
      const body = await request.json();
      const contents = Array.isArray(body && body.contents) ? body.contents.slice(-10) : [];
      if (!contents.length) {
        return Response.json({ error: "Missing conversation contents" }, { status: 400, headers: corsHeaders });
      }

      const rawModel = typeof body.model === "string" ? body.model : "gemini-2.5-flash";
      const safeModel = /^gemini-[a-z0-9.-]+$/i.test(rawModel) ? rawModel : "gemini-2.5-flash";

      const upstreamUrl =
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

      const upstreamRes = await fetch(upstreamUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: body.systemInstruction || undefined,
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 700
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
