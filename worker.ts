export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  OPENROUTER_API_KEY: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/agent" && request.method === "POST") {
      try {
        if (!env.OPENROUTER_API_KEY) {
          return new Response(
            JSON.stringify({ detail: "OPENROUTER_API_KEY is not set in Cloudflare Secrets." }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }

        const body = (await request.json()) as {
          prompt?: string;
          language?: string;
          context?: string;
        };

        const prompt = (body.prompt || "").trim().slice(0, 1000);
        if (!prompt) {
          return new Response(JSON.stringify({ detail: "Prompt is required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const isFa = body.language === "fa";
        const systemPrompt = isFa
          ? `تو دستیار هوشمند رصدخانه فضایی COSMOS هستی. دقیق، علمی و به زبان فارسی روان پاسخ بده. زمینه فعلی کاربر: ${body.context || "منظومه شمسی"}`
          : `You are the COSMOS Astro-Lab AI assistant. Answer concisely and scientifically in English. Current context: ${body.context || "Solar System"}`;

        const orRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "openrouter/auto",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: prompt },
            ],
            max_tokens: 700,
          }),
        });

        const data = (await orRes.json()) as any;
        if (!orRes.ok) {
          return new Response(
            JSON.stringify({ detail: data?.error?.message || "OpenRouter API error" }),
            { status: orRes.status, headers: { "Content-Type": "application/json" } }
          );
        }

        const reply =
          data?.choices?.[0]?.message?.content ||
          (isFa ? "پاسخی از مدل دریافت نشد." : "No response from model.");

        return new Response(
          JSON.stringify({ response: reply, model: data?.model || "openrouter" }),
          { headers: { "Content-Type": "application/json" } }
        );
      } catch (err: any) {
        return new Response(JSON.stringify({ detail: err?.message || "Agent error" }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};