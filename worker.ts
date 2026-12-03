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
            JSON.stringify({ detail: "کلید OPENROUTER_API_KEY در تنظیمات کلودفلر ثبت نشده است." }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }

        const body = (await request.json()) as {
          message?: string;
          prompt?: string;
          current_body?: string | null;
          current_event?: string | null;
          wavelength?: string | null;
          current_year?: number | null;
        };

        const userMessage = (body.message || body.prompt || "").trim().slice(0, 1000);
        if (!userMessage) {
          return new Response(JSON.stringify({ detail: "متن پیام خالی است." }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const contextParts = [
          body.current_body ? `جرم فضایی انتخاب‌شده: ${body.current_body}` : null,
          body.current_event ? `رویداد: ${body.current_event}` : null,
          body.wavelength ? `طول موج رصدی: ${body.wavelength}` : null,
          body.current_year ? `سال شبیه‌سازی: ${body.current_year}` : null,
        ].filter(Boolean);

        const systemPrompt = `تو دستیار هوشمند رصدخانه فضایی COSMOS هستی. دقیق، علمی و به همان زبانی که کاربر پیام داده (فارسی یا انگلیسی) پاسخ بده. ${
          contextParts.length ? `وضعیت فعلی کاربر: ${contextParts.join(" | ")}` : ""
        }`;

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
              { role: "user", content: userMessage },
            ],
            max_tokens: 700,
          }),
        });

        const data = (await orRes.json()) as any;
        if (!orRes.ok) {
          return new Response(
            JSON.stringify({ detail: data?.error?.message || "خطا از سمت OpenRouter" }),
            { status: orRes.status, headers: { "Content-Type": "application/json" } }
          );
        }

        const reply = data?.choices?.[0]?.message?.content || "پاسخی دریافت نشد.";
        return new Response(
          JSON.stringify({ response: reply, reply, model: data?.model || "openrouter" }),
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