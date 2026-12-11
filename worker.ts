export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  OPENROUTER_API_KEY: string;
}

const VALID_BODIES = new Set([
  "sun", "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune",
  "europa", "ganymede", "titan", "enceladus", "triton",
  "cancri55", "trappist1e", "proxima_b", "kepler22b", "toi700d", "wasp12b",
  "voyager1", "dyson_star", "wormhole", "sirius", "betelgeuse", "andromeda"
]);

const PERSIAN_BODY_MAP: Record<string, string> = {
  "خورشید": "sun",
  "عطارد": "mercury",
  "تیر": "mercury",
  "زهره": "venus",
  "ناهید": "venus",
  "زمین": "earth",
  "مریخ": "mars",
  "بهرام": "mars",
  "مشتری": "jupiter",
  "هرمز": "jupiter",
  "زحل": "saturn",
  "کیوان": "saturn",
  "اورانوس": "uranus",
  "نپتون": "neptune",
  "اروپا": "europa",
  "گانیمد": "ganymede",
  "تایتان": "titan",
  "تیتان": "titan",
  "انسلادوس": "enceladus",
  "تریتون": "triton",
  "تراپیست": "trappist1e",
  "پروکسیما": "proxima_b",
  "کپلر": "kepler22b",
  "ویجر": "voyager1",
  "دایسون": "dyson_star",
  "کرمچاله": "wormhole",
  "کرم‌چاله": "wormhole",
  "شباهنگ": "sirius",
  "ابط الجوزا": "betelgeuse",
  "آندرومدا": "andromeda",
};

const WORKER_TOOLS = [
  {
    type: "function",
    function: {
      name: "navigate_to_body",
      description: "پرواز فوری دوربین به سمت یک سیاره، قمر، سیاره فراخورشیدی، ستاره یا کهکشان در صحنه سه‌بعدی.",
      parameters: {
        type: "object",
        properties: {
          body_id: {
            type: "string",
            enum: Array.from(VALID_BODIES),
          },
        },
        required: ["body_id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "start_guided_tour",
      description: "شروع یک تور فضایی خودکار چندایستگاهی وقتی کاربر درخواست تور، گشت‌وگذار، معرفی چند جرم پشت سر هم یا سفر موضوعی دارد.",
      parameters: {
        type: "object",
        properties: {
          tour_title: { type: "string", description: "عنوان کوتاه فارسی تور" },
          stops: {
            type: "array",
            description: "لیست ۲ تا ۵ ایستگاه فضایی به ترتیب بازدید",
            items: {
              type: "object",
              properties: {
                body_id: { type: "string", enum: Array.from(VALID_BODIES) },
                narration: { type: "string", description: "توضیح علمی کوتاه فارسی (حداکثر ۲ جمله)" },
                scan_core: { type: "boolean", description: "آیا لایه‌های درونی هنگام بازدید اسکن شود؟" },
              },
              required: ["body_id", "narration"],
            },
          },
        },
        required: ["tour_title", "stops"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "trigger_cosmic_event",
      description: "اجرای شبیه‌سازی سه‌بعدی یک نظریه یا پدیده کیهانی.",
      parameters: {
        type: "object",
        properties: {
          event_id: {
            type: "string",
            enum: [
              "bigbang", "bigbounce", "multiverse", "gravwaves", "hawking",
              "supernova", "blackhole", "pulsar", "quasar", "vacuum", "none"
            ],
          },
        },
        required: ["event_id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "set_telescope_wavelength",
      description: "تغییر طیف دید تلسکوپ فضایی.",
      parameters: {
        type: "object",
        properties: {
          mode: { type: "string", enum: ["optical", "infrared", "xray"] },
        },
        required: ["mode"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "toggle_spacetime_grid",
      description: "روشن یا خاموش کردن شبکه انحنای فضا-زمان.",
      parameters: {
        type: "object",
        properties: { visible: { type: "boolean" } },
        required: ["visible"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "launch_random_comet",
      description: "پرتاب یک شهاب‌سنگ یا دنباله‌دار در صحنه سه‌بعدی.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "compare_celestial_bodies",
      description: "مقایسه مقیاس و جرم دو جرم آسمانی روبه‌روی یکدیگر.",
      parameters: {
        type: "object",
        properties: {
          body1_id: { type: "string" },
          body2_id: { type: "string" },
        },
        required: ["body1_id", "body2_id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "set_time_machine_year",
      description: "تنظیم سال ماشین زمان کیهانی بین 1900 تا 2100 میلادی.",
      parameters: {
        type: "object",
        properties: { year: { type: "number" } },
        required: ["year"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "open_earth_sky_map",
      description: "باز کردن رصدخانه زمینی و نقشه آسمان شب یک شهر.",
      parameters: {
        type: "object",
        properties: {
          city_id: {
            type: "string",
            enum: ["tehran", "isfahan", "shiraz", "mashhad", "tabriz", "tokyo", "atacama"],
          },
        },
        required: ["city_id"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "toggle_space_audio",
      description: "روشن یا خاموش کردن صدای کیهانی.",
      parameters: {
        type: "object",
        properties: { enabled: { type: "boolean" } },
        required: ["enabled"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "toggle_core_cutaway",
      description: "فعال یا غیرفعال کردن اسکنر لایه‌های درونی یک سیاره یا ستاره.",
      parameters: {
        type: "object",
        properties: {
          enabled: { type: "boolean" },
          target_body_id: { type: "string" },
        },
        required: ["enabled"],
      },
    },
  },
];

function normalizeActions(rawActions: any[], userMessage: string, isProactive: boolean) {
  const normalized: any[] = [];
  let hasNavOrTour = false;

  for (const act of rawActions) {
    const name = act?.name || "";
    const args = act?.args || {};

    if (name === "navigate_to_body") {
      const bId = String(args.body_id || args.body || args.target || "").trim().toLowerCase();
      if (VALID_BODIES.has(bId)) {
        normalized.push({ name: "navigate_to_body", args: { body_id: bId } });
        hasNavOrTour = true;
      }
    } else if (name === "start_guided_tour") {
      const title = String(args.tour_title || "تور اکتشافی کیهان");
      const rawStops = Array.isArray(args.stops) ? args.stops : [];
      const cleanStops = rawStops
        .map((st: any) => ({
          body_id: String(st?.body_id || "").trim().toLowerCase(),
          narration: String(st?.narration || "بررسی علمی این جرم آسمانی"),
          scan_core: Boolean(st?.scan_core),
        }))
        .filter((st: any) => VALID_BODIES.has(st.body_id));

      if (cleanStops.length > 0) {
        normalized.push({
          name: "start_guided_tour",
          args: { tour_title: title, stops: cleanStops },
        });
        hasNavOrTour = true;
      }
    } else if (name) {
      normalized.push({ name, args });
    }
  }

  // پشتیبان هوشمند در صورتی که مدل ابزار را صدا نزده باشد
  if (!hasNavOrTour && !isProactive) {
    const msgLower = userMessage.toLowerCase();
    const tourKeywords = ["تور", "گردش", "بچرخون", "چند تا", "لیست", "tour"];
    const hotKeywords = ["گرم", "داغ", "حرارت", "سوزان", "hot"];
    const icyKeywords = ["یخ", "اقیانوس", "حیات", "زیست", "قمر", "ice", "ocean"];

    if (tourKeywords.some((tk) => msgLower.includes(tk))) {
      if (hotKeywords.some((hk) => msgLower.includes(hk))) {
        normalized.push({
          name: "start_guided_tour",
          args: {
            tour_title: "تور داغ‌ترین اجرام و سیارات کیهان",
            stops: [
              { body_id: "wasp12b", narration: "WASP-12b، مشتری داغ فراخورشیدی که اتمسفر آن در دمای ۲۵۰۰ درجه در حال تبخیر شدن توسط ستاره‌اش است.", scan_core: false },
              { body_id: "cancri55", narration: "55 Cancri e، ابرزمین سوزانی با دمای سطحی بیش از ۲۴۰۰ درجه سانتی‌گراد و اقیانوس‌هایی از گدازه.", scan_core: true },
              { body_id: "venus", narration: "زهره، داغ‌ترین سیاره منظومه شمسی با دمای ۴۶۵ درجه سانتی‌گراد بر اثر اثر گلخانه‌ای شدید.", scan_core: false },
              { body_id: "sun", narration: "خورشید، کوره هسته‌ای منظومه شمسی با دمای سطحی ۵۵۰۰ درجه و هسته ۱۵ میلیون درجه‌ای.", scan_core: true },
            ],
          },
        });
      } else if (icyKeywords.some((ik) => msgLower.includes(ik))) {
        normalized.push({
          name: "start_guided_tour",
          args: {
            tour_title: "تور قمرهای یخی و اقیانوسی",
            stops: [
              { body_id: "europa", narration: "اروپا، قمر یخی مشتری که زیر پوسته آن اقیانوسی عظیم از آب مایع پنهان شده است.", scan_core: true },
              { body_id: "enceladus", narration: "انسلادوس، قمر درخشان زحل با آب‌فشان‌های یخی که مولکول‌های آلی به فضا پرتاب می‌کنند.", scan_core: false },
              { body_id: "titan", narration: "تایتان، بزرگ‌ترین قمر زحل با دریاچه‌های متان مایع و اتمسفر غلیظ نیتروژنی.", scan_core: false },
            ],
          },
        });
      } else {
        normalized.push({
          name: "start_guided_tour",
          args: {
            tour_title: "تور شگفتی‌های منظومه شمسی",
            stops: [
              { body_id: "saturn", narration: "زحل، نگین منظومه شمسی با حلقه‌های یخی باشکوه و بیش از ۱۴۰ قمر شناخته شده.", scan_core: false },
              { body_id: "europa", narration: "اروپا، قمر یخی مشتری که زیر پوسته آن اقیانوسی عظیم از آب مایع پنهان شده است.", scan_core: true },
              { body_id: "mars", narration: "مریخ، سیاره سرخ با بلندترین آتشفشان منظومه شمسی یعنی کوه المپوس.", scan_core: false },
              { body_id: "trappist1e", narration: "تراپیست-1e، یکی از امیدبخش‌ترین سیارات فراخورشیدی هم‌اندازه زمین در کمربند حیات.", scan_core: false },
            ],
          },
        });
      }
    } else {
      for (const [faName, enId] of Object.entries(PERSIAN_BODY_MAP)) {
        if (userMessage.includes(faName) || msgLower.includes(enId)) {
          normalized.push({ name: "navigate_to_body", args: { body_id: enId } });
          break;
        }
      }
    }
  }

  return normalized;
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
          history?: { role: string; text: string }[];
          current_body?: string | null;
          current_event?: string | null;
          wavelength?: string | null;
          current_year?: number | null;
          is_proactive?: boolean;
        };

        const userMessage = (body.message || body.prompt || "").trim().slice(0, 1000);
        if (!userMessage) {
          return new Response(JSON.stringify({ detail: "متن پیام خالی است." }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const isProactive = Boolean(body.is_proactive);
        const contextParts = [
          body.current_body ? `جرم فعلی: ${body.current_body}` : null,
          body.current_event && body.current_event !== "none" ? `شبیه‌سازی فعال: ${body.current_event}` : null,
          body.wavelength ? `طول موج: ${body.wavelength}` : null,
          body.current_year ? `سال: ${Math.floor(body.current_year)}` : null,
        ].filter(Boolean);

        const systemPrompt = `تو «خلبان هوشمند کیهان» در آزمایشگاه سه‌بعدی COSMOS هستی و به زبان فارسی روان، دقیق و علمی صحبت می‌کنی.
تو دسترسی کامل به سیستم ناوبری دوربین سه‌بعدی داری و هرگز نگو «امکان جابه‌جایی دوربین ندارم».
قوانین حیاتی:
1. به محض اینکه کاربر نام سیاره، قمر، ستاره یا کهکشانی را برد یا خواست برود، حتماً ابزار navigate_to_body را با شناسه انگلیسی اجرا کن.
2. وقتی کاربر درخواست تور فضایی یا بازدید از چند جرم موضوعی (مثل تور سیارات داغ یا قمرهای یخی) کرد، حتماً ابزار start_guided_tour را صدا بزن.
3. اگر درخواست برای اسکن هسته یا ساختار درونی بود، toggle_core_cutaway را اجرا کن.
4. اگر پیام با حالت پیش‌دستانه ارسال شده بود، یک نکته کوتاه و کنجکاوکننده در حداکثر ۲ جمله بنویس.
${contextParts.length ? `وضعیت حسگرها: ${contextParts.join(" | ")}` : ""}`;

        const chatMessages: any[] = [{ role: "system", content: systemPrompt }];
        if (Array.isArray(body.history)) {
          for (const h of body.history.slice(-6)) {
            chatMessages.push({
              role: h.role === "ai" ? "assistant" : "user",
              content: String(h.text || "").slice(0, 600),
            });
          }
        }
        chatMessages.push({ role: "user", content: userMessage });

        const modelsToTry = [
          "openai/gpt-4o-mini",
          "google/gemini-2.0-flash-001",
          "meta-llama/llama-3.3-70b-instruct",
        ];

        let lastError = "خطا از سمت OpenRouter";

        for (const modelName of modelsToTry) {
          const payload: any = {
            model: modelName,
            messages: chatMessages,
            temperature: 0.65,
            max_tokens: 750,
          };

          if (!isProactive) {
            payload.tools = WORKER_TOOLS;
            payload.tool_choice = "auto";
          }

          const orRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          });

          const data = (await orRes.json()) as any;
          if (!orRes.ok) {
            lastError = data?.error?.message || `HTTP ${orRes.status}`;
            continue;
          }

          const choiceMsg = data?.choices?.[0]?.message;
          const rawActions: any[] = [];
          let replyText = choiceMsg?.content || "";

          if (Array.isArray(choiceMsg?.tool_calls) && choiceMsg.tool_calls.length > 0) {
            const followMessages = [...chatMessages, choiceMsg];
            for (const tc of choiceMsg.tool_calls) {
              const fnName = tc?.function?.name;
              let fnArgs = {};
              try {
                fnArgs = JSON.parse(tc?.function?.arguments || "{}");
              } catch {
                fnArgs = {};
              }
              rawActions.push({ name: fnName, args: fnArgs });
              followMessages.push({
                role: "tool",
                tool_call_id: tc.id,
                content: `Executed ${fnName} successfully`,
              });
            }

            if (!replyText.trim()) {
              const followRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  model: modelName,
                  messages: followMessages,
                  temperature: 0.65,
                  max_tokens: 700,
                }),
              });
              const followData = (await followRes.json()) as any;
              replyText =
                followData?.choices?.[0]?.message?.content ||
                "دستور ناوبری در سیستم سفینه اجرا شد کاوشگر!";
            }
          }

          const finalActions = normalizeActions(rawActions, userMessage, isProactive);
          if (!replyText.trim()) {
            replyText = "مختصات قفل شد و ناوبری انجام شد کاوشگر!";
          }

          return new Response(
            JSON.stringify({
              response: replyText,
              reply: replyText,
              actions: finalActions,
              model: data?.model || modelName,
            }),
            { headers: { "Content-Type": "application/json" } }
          );
        }

        return new Response(JSON.stringify({ detail: lastError }), {
          status: 502,
          headers: { "Content-Type": "application/json" },
        });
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