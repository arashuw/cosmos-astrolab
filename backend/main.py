import os
import json
from typing import Optional, List, Dict, Any
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from dotenv import load_dotenv
from google import genai
from google.genai import types
from openai import OpenAI
from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

load_dotenv()

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="Cosmos Explorer Multi-AI Agentic API")
app.state.limiter = limiter


@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request: Request, exc: RateLimitExceeded):
    return JSONResponse(
        status_code=429,
        content={
            "detail": "تعداد درخواست‌های شما به سقف مجاز رسیده است. لطفاً چند دقیقه دیگر دوباره تلاش کنید."
        }
    )


raw_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173"
)
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

OPENROUTER_KEY = os.getenv("OPENROUTER_API_KEY")
GROQ_KEY = os.getenv("GROQ_API_KEY")
OPENAI_KEY = os.getenv("OPENAI_API_KEY")
GEMINI_KEY = os.getenv("GEMINI_API_KEY")

openrouter_client = OpenAI(
    api_key=OPENROUTER_KEY,
    base_url="https://openrouter.ai/api/v1"
) if OPENROUTER_KEY else None

groq_client = OpenAI(
    api_key=GROQ_KEY,
    base_url="https://api.groq.com/openai/v1"
) if GROQ_KEY else None

openai_client = OpenAI(api_key=OPENAI_KEY) if OPENAI_KEY else None
gemini_client = genai.Client(api_key=GEMINI_KEY) if GEMINI_KEY else None

VALID_BODIES = {
    "sun", "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune",
    "europa", "ganymede", "titan", "enceladus", "triton",
    "cancri55", "trappist1e", "proxima_b", "kepler22b", "toi700d", "wasp12b",
    "voyager1", "dyson_star", "wormhole", "sirius", "betelgeuse", "andromeda"
}

PERSIAN_BODY_MAP = {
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
}


# ================= تعریف توابع پایتون =================
def navigate_to_body(body_id: str) -> str:
    """پرواز دوربین به سمت یک سیاره، قمر، سیاره فراخورشیدی، ستاره یا ایستراگ مخفی."""
    return f"Navigation locked on {body_id}"


def start_guided_tour(tour_title: str, stops: List[Dict[str, Any]]) -> str:
    """شروع یک تور فضایی خودکار چندمرحله‌ای.
    هر آیتم در stops باید شامل:
    - body_id: شناسه انگلیسی جرم
    - narration: توضیح کوتاه و جذاب علمی به فارسی برای آن ایستگاه
    - scan_core: بولین (اختیاری) اگر True باشد لایه‌های درونی آن جرم هم اسکن می‌شود
    """
    return f"Guided tour '{tour_title}' initiated with {len(stops)} stops"


def trigger_cosmic_event(event_id: str) -> str:
    """اجرای شبیه‌سازی سه‌بعدی نظریه یا پدیده کیهانی."""
    return f"Simulation started: {event_id}"


def set_telescope_wavelength(mode: str) -> str:
    """تغییر طیف دید تلسکوپ: 'optical', 'infrared', 'xray'"""
    return f"Wavelength switched to {mode}"


def toggle_spacetime_grid(visible: bool) -> str:
    """روشن یا خاموش کردن شبکه انحنای بافت فضا-زمان اینشتین."""
    return f"Spacetime grid set to {visible}"


def launch_random_comet() -> str:
    """پرتاب یک دنباله‌دار یا شهاب‌سنگ نورانی در صحنه سه‌بعدی."""
    return "Comet launched"


def compare_celestial_bodies(body1_id: str, body2_id: str) -> str:
    """باز کردن پنل مقایسه‌گر مقیاس و جرم کیهانی برای مقایسه دو جرم آسمانی."""
    return f"Comparing {body1_id} vs {body2_id}"


def set_time_machine_year(year: float) -> str:
    """تنظیم سال در ماشین زمان کیهانی (بین ۱۹۰۰ تا ۲۱۰۰ میلادی)."""
    return f"Time machine jumped to year {year}"


def open_earth_sky_map(city_id: str = "tehran") -> str:
    """باز کردن رصدخانه زمینی و نقشه آسمان شب."""
    return f"Earth Sky Map opened for {city_id}"


def toggle_space_audio(enabled: bool) -> str:
    """روشن یا خاموش کردن سیستم آکوستیک فضایی."""
    return f"Space audio set to {enabled}"


def toggle_core_cutaway(enabled: bool, target_body_id: Optional[str] = None) -> str:
    """فعال یا غیرفعال کردن اسکنر برش‌خورده لایه‌های درونی."""
    return f"Core cutaway set to {enabled} for {target_body_id or 'current body'}"


GEMINI_TOOLS = [
    navigate_to_body,
    start_guided_tour,
    trigger_cosmic_event,
    set_telescope_wavelength,
    toggle_spacetime_grid,
    launch_random_comet,
    compare_celestial_bodies,
    set_time_machine_year,
    open_earth_sky_map,
    toggle_space_audio,
    toggle_core_cutaway,
]

OPENAI_COMPATIBLE_TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "navigate_to_body",
            "description": "پرواز فوری دوربین به سمت یک جرم آسمانی در صحنه سه‌بعدی. هر زمان کاربر نام سیاره، قمر یا کهکشانی را برد یا خواست آنجا برود حتماً اجرا شود.",
            "parameters": {
                "type": "object",
                "properties": {
                    "body_id": {
                        "type": "string",
                        "enum": sorted(list(VALID_BODIES))
                    }
                },
                "required": ["body_id"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "start_guided_tour",
            "description": "شروع یک تور فضایی خودکار چندایستگاهی. وقتی کاربر درخواست تور، گشت‌وگذار، معرفی چند جرم پشت سر هم یا سفر موضوعی داشت این تابع را صدا بزن.",
            "parameters": {
                "type": "object",
                "properties": {
                    "tour_title": {"type": "string", "description": "عنوان کوتاه فارسی برای تور"},
                    "stops": {
                        "type": "array",
                        "description": "لیست ۲ تا ۵ ایستگاه فضایی به ترتیب بازدید",
                        "items": {
                            "type": "object",
                            "properties": {
                                "body_id": {
                                    "type": "string",
                                    "enum": sorted(list(VALID_BODIES))
                                },
                                "narration": {
                                    "type": "string",
                                    "description": "توضیح علمی کوتاه و جذاب فارسی درباره این ایستگاه (حداکثر ۲ جمله)"
                                },
                                "scan_core": {
                                    "type": "boolean",
                                    "description": "آیا لایه‌های درونی این جرم هنگام بازدید اسکن شود؟"
                                }
                            },
                            "required": ["body_id", "narration"]
                        }
                    }
                },
                "required": ["tour_title", "stops"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "trigger_cosmic_event",
            "description": "اجرای شبیه‌سازی سه‌بعدی یک نظریه یا پدیده کیهانی.",
            "parameters": {
                "type": "object",
                "properties": {
                    "event_id": {
                        "type": "string",
                        "enum": [
                            "bigbang", "bigbounce", "multiverse", "gravwaves", "hawking",
                            "supernova", "blackhole", "pulsar", "quasar", "vacuum", "none"
                        ]
                    }
                },
                "required": ["event_id"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "set_telescope_wavelength",
            "description": "تغییر طیف دید تلسکوپ فضایی.",
            "parameters": {
                "type": "object",
                "properties": {
                    "mode": {"type": "string", "enum": ["optical", "infrared", "xray"]}
                },
                "required": ["mode"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "toggle_spacetime_grid",
            "description": "روشن یا خاموش کردن شبکه انحنای فضا-زمان.",
            "parameters": {
                "type": "object",
                "properties": {"visible": {"type": "boolean"}},
                "required": ["visible"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "launch_random_comet",
            "description": "پرتاب یک شهاب‌سنگ یا دنباله‌دار در صحنه سه‌بعدی.",
            "parameters": {"type": "object", "properties": {}}
        }
    },
    {
        "type": "function",
        "function": {
            "name": "compare_celestial_bodies",
            "description": "مقایسه مقیاس و جرم دو جرم آسمانی روبه‌روی یکدیگر.",
            "parameters": {
                "type": "object",
                "properties": {
                    "body1_id": {"type": "string"},
                    "body2_id": {"type": "string"}
                },
                "required": ["body1_id", "body2_id"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "set_time_machine_year",
            "description": "تنظیم سال ماشین زمان کیهانی بین 1900 تا 2100 میلادی.",
            "parameters": {
                "type": "object",
                "properties": {"year": {"type": "number"}},
                "required": ["year"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "open_earth_sky_map",
            "description": "باز کردن رصدخانه زمینی و نقشه آسمان شب یک شهر.",
            "parameters": {
                "type": "object",
                "properties": {
                    "city_id": {
                        "type": "string",
                        "enum": ["tehran", "isfahan", "shiraz", "mashhad", "tabriz", "tokyo", "atacama"]
                    }
                },
                "required": ["city_id"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "toggle_space_audio",
            "description": "روشن یا خاموش کردن صدای کیهانی.",
            "parameters": {
                "type": "object",
                "properties": {"enabled": {"type": "boolean"}},
                "required": ["enabled"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "toggle_core_cutaway",
            "description": "فعال یا غیرفعال کردن اسکنر لایه‌های درونی (هسته و گوشته) یک سیاره یا ستاره.",
            "parameters": {
                "type": "object",
                "properties": {
                    "enabled": {"type": "boolean"},
                    "target_body_id": {"type": "string"}
                },
                "required": ["enabled"]
            }
        }
    }
]

SYSTEM_INSTRUCTION = """
تو «خلبان هوشمند کیهان» (AI Astro-Agent) در یک آزمایشگاه سه‌بعدی اخترفیزیک هستی و به زبان فارسی روان، دقیق و علمی صحبت می‌کنی.
تو دسترسی کامل به سیستم ناوبری سفینه و دوربین سه‌بعدی داری و هرگز نباید بگویی «امکان جابه‌جایی دوربین ندارم».

قوانین حیاتی اجرای ابزارها (حتماً اجرا کن):
1. به محض اینکه کاربر نام یک سیاره، قمر، ستاره، کهکشان یا ایستراگ (مثل ویجر، کره دایسون، کرمچاله) را آورد یا خواست ببیند/برود، حتماً تابع `navigate_to_body` را با شناسه دقیق انگلیسی صدا بزن!
2. اگر کاربر درخواست «تور فضایی»، «گشت‌وگذار»، «معرفی چند جرم پشت سر هم» یا «سفر موضوعی» (مثل تور قمرهای یخی، تور سیارات گرم‌تر یا داغ‌تر، تور شگفتی‌های کیهان) کرد، حتماً تابع `start_guided_tour` را با ۳ تا ۴ ایستگاه جذاب صدا بزن!
3. اگر کاربر خواست ساختار درونی یا هسته جرمی را ببیند، `toggle_core_cutaway` را اجرا کن.
4. اگر کاربر درباره مهبانگ (bigbang)، جهش بزرگ (bigbounce)، مولتی‌ورس (multiverse)، امواج گرانشی (gravwaves)، تابش هاوکینگ (hawking)، ابرنواختر (supernova)، سیاه‌چاله (blackhole)، تپ‌اختر (pulsar)، اختروش (quasar) یا واپاشی خلاء (vacuum) پرسید، `trigger_cosmic_event` را اجرا کن.
5. اگر پیام به صورت [PROACTIVE_SENSOR] ارسال شده بود، یعنی حسگرهای سفینه یک رویداد رصدی را تشخیص داده‌اند؛ یک پیام بسیار کوتاه (حداکثر ۲ جمله)، صمیمی و کنجکاوکننده بنویس و یک پیشنهاد عملی به کاربر بده.
"""


class ChatMessage(BaseModel):
    role: str = Field(..., max_length=20)
    text: str = Field(..., max_length=1000)


class AgentRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=600)
    history: List[ChatMessage] = Field(default=[], max_length=10)
    current_body: Optional[str] = Field(default=None, max_length=80)
    current_event: Optional[str] = Field(default=None, max_length=40)
    wavelength: Optional[str] = Field(default="optical", max_length=20)
    current_year: Optional[float] = Field(default=2026.9, ge=1800, le=2200)
    is_proactive: Optional[bool] = Field(default=False)


def normalize_actions(raw_actions: List[Dict[str, Any]], user_message: str, is_proactive: bool) -> List[Dict[str, Any]]:
    """استانداردسازی خروجی ابزارها و تضمین اجرای تور و ناوبری حتی در صورت خطای مدل"""
    normalized: List[Dict[str, Any]] = []
    has_nav_or_tour = False

    for act in raw_actions:
        name = act.get("name", "")
        args = act.get("args") or {}

        if name == "navigate_to_body":
            b_id = str(args.get("body_id") or args.get("body") or args.get("target") or "").strip().lower()
            if b_id in VALID_BODIES:
                normalized.append({"name": "navigate_to_body", "args": {"body_id": b_id}})
                has_nav_or_tour = True

        elif name == "start_guided_tour":
            title = str(args.get("tour_title") or "تور اکتشافی کیهان")
            raw_stops = args.get("stops") or []
            clean_stops = []
            for st in raw_stops:
                sb_id = str(st.get("body_id") or "").strip().lower()
                if sb_id in VALID_BODIES:
                    clean_stops.append({
                        "body_id": sb_id,
                        "narration": str(st.get("narration") or f"بررسی علمی {sb_id}"),
                        "scan_core": bool(st.get("scan_core", False))
                    })
            if clean_stops:
                normalized.append({
                    "name": "start_guided_tour",
                    "args": {"tour_title": title, "stops": clean_stops}
                })
                has_nav_or_tour = True
        else:
            normalized.append({"name": name, "args": args})

    # مکانیزم پشتیبان ضدخطا: اولویت اول با تور، اولویت دوم با ناوبری تکی
    if not has_nav_or_tour and not is_proactive:
        msg_lower = user_message.lower()
        tour_keywords = ["تور", "گردش", "بچرخون", "چند تا", "لیست", "tour"]
        hot_keywords = ["گرم", "داغ", "حرارت", "سوزان", "hot"]
        icy_keywords = ["یخ", "اقیانوس", "حیات", "زیست", "قمر", "ice", "ocean"]

        if any(tk in msg_lower for tk in tour_keywords):
            if any(hk in msg_lower for hk in hot_keywords):
                normalized.append({
                    "name": "start_guided_tour",
                    "args": {
                        "tour_title": "تور داغ‌ترین اجرام و سیارات کیهان",
                        "stops": [
                            {"body_id": "wasp12b", "narration": "WASP-12b، یک مشتری داغ فراخورشیدی که به قدری به ستاره‌اش نزدیک است که اتمسفرش در دمای ۲۵۰۰ درجه در حال تبخیر است.", "scan_core": False},
                            {"body_id": "cancri55", "narration": "55 Cancri e، ابرزمین سوزانی با دمای سطحی بیش از ۲۴۰۰ درجه سانتی‌گراد و اقیانوس‌هایی از گدازه.", "scan_core": True},
                            {"body_id": "venus", "narration": "زهره، داغ‌ترین سیاره منظومه شمسی با دمای ۴۶۵ درجه سانتی‌گراد به دلیل اثر گلخانه‌ای شدید.", "scan_core": False},
                            {"body_id": "sun", "narration": "خورشید، کوره هسته‌ای منظومه شمسی با دمای سطحی ۵۵۰۰ درجه و هسته ۱۵ میلیون درجه‌ای.", "scan_core": True}
                        ]
                    }
                })
            elif any(ik in msg_lower for ik in icy_keywords):
                normalized.append({
                    "name": "start_guided_tour",
                    "args": {
                        "tour_title": "تور قمرهای یخی و اقیانوسی",
                        "stops": [
                            {"body_id": "europa", "narration": "اروپا، قمر یخی مشتری که زیر پوسته آن اقیانوسی عظیم از آب مایع پنهان شده است.", "scan_core": True},
                            {"body_id": "enceladus", "narration": "انسلادوس، قمر درخشان زحل با آب‌فشان‌های یخی که مولکول‌های آلی به فضا پرتاب می‌کنند.", "scan_core": False},
                            {"body_id": "titan", "narration": "تایتان، بزرگ‌ترین قمر زحل با دریاچه‌های متان مایع و اتمسفر غلیظ نیتروژنی.", "scan_core": False}
                        ]
                    }
                })
            else:
                normalized.append({
                    "name": "start_guided_tour",
                    "args": {
                        "tour_title": "تور شگفتی‌های منظومه شمسی",
                        "stops": [
                            {"body_id": "saturn", "narration": "زحل، نگین منظومه شمسی با حلقه‌های یخی باشکوه و بیش از ۱۴۰ قمر شناخته شده.", "scan_core": False},
                            {"body_id": "europa", "narration": "اروپا، قمر یخی مشتری که زیر پوسته آن اقیانوسی عظیم از آب مایع پنهان شده است.", "scan_core": True},
                            {"body_id": "mars", "narration": "مریخ، سیاره سرخ با بلندترین آتشفشان منظومه شمسی یعنی کوه المپوس.", "scan_core": False},
                            {"body_id": "trappist1e", "narration": "تراپیست-1e، یکی از امیدبخش‌ترین سیارات فراخورشیدی هم‌اندازه زمین در کمربند حیات.", "scan_core": False}
                        ]
                    }
                })
        else:
            for fa_name, en_id in PERSIAN_BODY_MAP.items():
                if fa_name in user_message or en_id in msg_lower:
                    normalized.append({"name": "navigate_to_body", "args": {"body_id": en_id}})
                    break

    return normalized


def call_openai_compatible(
    client: OpenAI,
    model: str,
    context_note: str,
    history: List[ChatMessage],
    is_proactive: bool
) -> Dict[str, Any]:
    messages: List[Dict[str, Any]] = [{"role": "system", "content": SYSTEM_INSTRUCTION}]

    for h in history[-6:]:
        role = "assistant" if h.role == "ai" else "user"
        messages.append({"role": role, "content": h.text})

    messages.append({"role": "user", "content": context_note})

    kwargs: Dict[str, Any] = {
        "model": model,
        "messages": messages,
        "temperature": 0.65,
        "max_tokens": 750,
        "timeout": 20.0,
    }

    if not is_proactive:
        kwargs["tools"] = OPENAI_COMPATIBLE_TOOLS
        kwargs["tool_choice"] = "auto"

    resp = client.chat.completions.create(**kwargs)
    msg = resp.choices[0].message
    actions: List[Dict[str, Any]] = []

    if getattr(msg, "tool_calls", None):
        messages.append(msg)
        for tc in msg.tool_calls:
            fn_name = tc.function.name
            try:
                fn_args = json.loads(tc.function.arguments or "{}")
            except Exception:
                fn_args = {}

            actions.append({"name": fn_name, "args": fn_args})
            messages.append({
                "role": "tool",
                "tool_call_id": tc.id,
                "content": f"Executed {fn_name} successfully"
            })

        follow_resp = client.chat.completions.create(
            model=model,
            messages=messages,
            temperature=0.65,
            max_tokens=750,
            timeout=20.0
        )
        reply_text = follow_resp.choices[0].message.content or "دستور ناوبری اجرا شد کاوشگر!"
    else:
        reply_text = msg.content or "دستور ناوبری اجرا شد کاوشگر!"

    return {"reply": reply_text, "actions": actions}


@app.get("/health")
async def health_check():
    return {"status": "online", "service": "COSMOS Astro-Lab Backend"}


@app.post("/api/agent")
@limiter.limit("12/minute;60/hour")
async def chat_with_agent(request: Request, req: AgentRequest):
    prefix = "[PROACTIVE_SENSOR] " if req.is_proactive else ""
    context_note = (
        f"{prefix}[حسگرهای سفینه -> سال: {int(req.current_year or 2026)} | "
        f"جرم فعلی: {req.current_body or 'نمای آزاد'} | "
        f"شبیه‌سازی: {req.current_event or 'none'} | "
        f"طیف: {req.wavelength}]\n"
        f"پیام: {req.message}"
    )

    errors = []

    if openrouter_client:
        for or_model in [
            "openai/gpt-4o-mini",
            "google/gemini-2.0-flash-001",
            "meta-llama/llama-3.3-70b-instruct"
        ]:
            try:
                res = call_openai_compatible(openrouter_client, or_model, context_note, req.history, bool(req.is_proactive))
                res["actions"] = normalize_actions(res["actions"], req.message, bool(req.is_proactive))
                res["provider"] = f"OpenRouter ({or_model})"
                return res
            except Exception as e:
                errors.append(f"OpenRouter ({or_model}): {str(e)[:120]}")

    if groq_client:
        try:
            res = call_openai_compatible(groq_client, "llama-3.3-70b-versatile", context_note, req.history, bool(req.is_proactive))
            res["actions"] = normalize_actions(res["actions"], req.message, bool(req.is_proactive))
            res["provider"] = "Groq Llama-3.3-70B"
            return res
        except Exception as e:
            errors.append(f"Groq: {str(e)[:120]}")

    if openai_client:
        try:
            res = call_openai_compatible(openai_client, "gpt-4o-mini", context_note, req.history, bool(req.is_proactive))
            res["actions"] = normalize_actions(res["actions"], req.message, bool(req.is_proactive))
            res["provider"] = "OpenAI GPT-4o-mini"
            return res
        except Exception as e:
            errors.append(f"OpenAI: {str(e)[:120]}")

    if gemini_client:
        for g_model in ["gemini-2.5-flash", "gemini-2.0-flash"]:
            try:
                response = gemini_client.models.generate_content(
                    model=g_model,
                    contents=context_note,
                    config=types.GenerateContentConfig(
                        system_instruction=SYSTEM_INSTRUCTION,
                        tools=GEMINI_TOOLS,
                        temperature=0.65,
                        max_output_tokens=750,
                    ),
                )
                actions: List[Dict[str, Any]] = []
                if response.automatic_function_calling_history:
                    for content in response.automatic_function_calling_history:
                        if content.parts:
                            for part in content.parts:
                                if part.function_call:
                                    actions.append({
                                        "name": part.function_call.name,
                                        "args": dict(part.function_call.args) if part.function_call.args else {}
                                    })
                return {
                    "reply": response.text or "دستور ناوبری اجرا شد کاوشگر!",
                    "actions": normalize_actions(actions, req.message, bool(req.is_proactive)),
                    "provider": g_model
                }
            except Exception as e:
                errors.append(f"Gemini ({g_model}): {str(e)[:120]}")

    if not any([openrouter_client, groq_client, openai_client, gemini_client]):
        raise HTTPException(
            status_code=500,
            detail="هیچ کلید API در متغیرهای محیطی سرور تنظیم نشده است."
        )

    raise HTTPException(
        status_code=503,
        detail="تمام سرویس‌های هوش مصنوعی با خطا مواجه شدند:\n" + "\n".join(errors)
    )