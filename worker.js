/**
 * worker.js
 * Cloudflare Workers 用 Google Gemini API 中継スクリプト
 *
 * 【セットアップ手順】
 * 1. Cloudflare Workers で新規 Worker を作成し、このコードを貼り付けてデプロイする。
 * 2. Worker の「Settings > Variables and Secrets」に環境変数 `GEMINI_API_KEY` を設定する。
 * 3. デプロイされた Worker の URL を `app.js` の `WORKER_ENDPOINT_URL` に設定する。
 */

const ALLOWED_MODELS = new Set([
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-2.0-flash"
]);

function getCorsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const isAllowedOrigin =
    origin === "https://crve00.github.io" ||
    /^http:\/\/localhost(:\d+)?$/.test(origin) ||
    /^http:\/\/127\.0\.0\.1(:\d+)?$/.test(origin);

  return {
    "Access-Control-Allow-Origin": isAllowedOrigin ? origin : "https://crve00.github.io",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function jsonResponse(data, status, corsHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders
    }
  });
}

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request);

    // プリフライトリクエスト (OPTIONS)
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method Not Allowed" }, 405, corsHeaders);
    }

    if (!env.GEMINI_API_KEY) {
      return jsonResponse(
        { error: "Server configuration error: GEMINI_API_KEY is not set." },
        500,
        corsHeaders
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON body" }, 400, corsHeaders);
    }

    const { action, model = "gemini-2.5-flash", payload } = body || {};
    if (!payload || typeof payload !== "object") {
      return jsonResponse({ error: "Missing payload" }, 400, corsHeaders);
    }

    try {
      let targetUrl = "";

      if (action === "generateContent") {
        const safeModel = ALLOWED_MODELS.has(model) ? model : "gemini-2.5-flash";
        targetUrl = `https://generativelanguage.googleapis.com/v1beta/models/${safeModel}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      } else if (action === "generateImage") {
        targetUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      } else {
        return jsonResponse({ error: "Unsupported action" }, 400, corsHeaders);
      }

      const upstreamRes = await fetch(targetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const responseText = await upstreamRes.text();
      return new Response(responseText, {
        status: upstreamRes.status,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          ...corsHeaders
        }
      });
    } catch (err) {
      return jsonResponse(
        { error: `Worker relay error: ${err.message}` },
        502,
        corsHeaders
      );
    }
  }
};
