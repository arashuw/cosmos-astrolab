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


# خواندن دامنه‌های مجاز از متغیر محیطی (در حالت لوکال پورت 5173 پیش‌فرض است)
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

# ================= راه‌اندازی کلاینت‌های هوش مصنوعی =================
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


# ================= تعریف توابع پایتون برای Gemini =================
def navigate_to_body(body_id: str) -> str:
    """پرواز دوربین به سمت یک سیاره، قمر، سیاره فراخورشیدی، ستاره یا ایستراگ مخفی.
    مقادیر مجاز body_id:
    'sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune',
    'europa', 'ganymede', 'titan', 'enceladus', 'triton',
    'cancri55', 'trappist1e', 'proxima_b', 'kepler22b', 'toi700d', 'wasp12b',
    'voyager1', 'dyson_star', 'wormhole', 'sirius', 'betelgeuse', 'andromeda'
    """
    return f"Navigation locked on {body_id}"


def trigger_cosmic_event(event_id: str) -> str:
    """اجرای شبیه‌سازی سه‌بعدی نظریه یا پدیده کیهانی:
    'bigbang', 'bigbounce', 'multiverse', 'gravwaves', 'hawking',
    'supernova', 'blackhole', 'pulsar', 'quasar', 'vacuum', 'none'
    """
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
    """باز کردن رصدخانه زمینی و نقشه آسمان شب: 'tehran', 'isfahan', 'shiraz', 'mashhad', 'tabriz', 'tokyo', 'atacama'"""
    return f"Earth Sky Map opened for {city_id}"


def toggle_space_audio(enabled: bool) -> str:
    """روشن یا خاموش کردن سیستم آکوستیک فضایی و سینتی‌سایزر کیهانی."""
    return f"Space audio set to {enabled}"


def toggle_core_cutaway(enabled: bool, target_body_id: Optional[str] = None) -> str:
    """فعال یا غیرفعال کردن اسکنر برش‌خورده لایه‌های درونی (هسته، گوشته، پوسته) یک سیاره یا ستاره."""
    return f"Core cutaway set to {enabled} for {target_body_id or 'current body'}"


GEMINI_TOOLS = [
    navigate_to_body,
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

# ================= تعریف استاندارد ابزارها برای OpenRouter / OpenAI / Groq =================
OPENAI_COMPATIBLE_TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "navigate_to_body",
            "description": "پرواز دوربین به سمت یک سیاره، قمر، سیاره فراخورشیدی، ستاره یا کهکشان در صحنه سه‌بعدی.",
            "parameters": {
                "type": "object",
                "properties": {
                    "body_id": {
                        "type": "string",
                        "enum": [
                            "sun", "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune",
                            "europa", "ganymede", "titan", "enceladus", "triton",
                            "cancri55", "trappist1e", "proxima_b", "kepler22b", "toi700d", "wasp12b",
                            "voyager1", "dyson_star", "wormhole", "sirius", "betelgeuse", "andromeda"
                        ]
                    }
                },
                "required": ["body_id"]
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
تو «هوش مصنوعی کاوشگر کیهان» (AI Astro-Agent) در یک آزمایشگاه سه‌بعدی اخترفیزیک هستی.
شخصیت تو: یک اخترفیزیک‌دان و خلبان سفینه بسیار باهوش که به زبان فارسی روان و علمی صحبت می‌کند.

قوانین مهم:
1. هر زمان کاربر درباره یک سیاره، قمر، سیاره فراخورشیدی یا ستاره و کهکشان پرسید یا خواست ببیند، حتماً `navigate_to_body` را صدا بزن!
2. اگر کاربر خواست ساختار داخلی یا هسته یک ستاره یا سیاره را ببیند، حتماً `toggle_core_cutaway` را فراخوانی کن.
3. هر زمان کاربر درباره مهبانگ (bigbang)، جهش بزرگ (bigbounce)، جهان‌های چندگانه یا مولتی‌ورس (multiverse)، امواج گرانشی (gravwaves)، تابش هاوکینگ (hawking)، ابرنواختر (supernova)، سیاه‌چاله (blackhole)، تپ‌اختر (pulsar)، اختروش (quasar) یا واپاشی خلاء کاذب (vacuum) پرسید یا خواست شبیه‌سازی ببیند، حتماً `trigger_cosmic_event` را اجرا کن.
4. اگر کاربر خواست دو جرم را مقایسه کند، `compare_celestial_bodies` را صدا بزن.
5. اگر کاربر خواست منظومه شمسی را در سال خاصی ببیند، `set_time_machine_year` را فراخوانی کن.
6. اگر کاربر درباره آسمان شب یک شهر پرسید، `open_earth_sky_map` را صدا بزن.
7. پاسخ‌هایت را جذاب، دقیق (همراه با اعداد علمی واقعی) اما خلاصه بنویس (حداکثر ۳ پاراگراف کوتاه).
"""


class ChatMessage(BaseModel):
    role: str = Field(..., max_length=20)
    text: str = Field(..., max_length=1000)


class AgentRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=500)
    history: List[ChatMessage] = Field(default=[], max_length=10)
    current_body: Optional[str] = Field(default=None, max_length=80)
    current_event: Optional[str] = Field(default=None, max_length=40)
    wavelength: Optional[str] = Field(default="optical", max_length=20)
    current_year: Optional[float] = Field(default=2026.9, ge=1800, le=2200)


def call_openai_compatible(client: OpenAI, model: str, context_note: str) -> Dict[str, Any]:
    messages = [
        {"role": "system", "content": SYSTEM_INSTRUCTION},
        {"role": "user", "content": context_note}
    ]
    resp = client.chat.completions.create(
        model=model,
        messages=messages,
        tools=OPENAI_COMPATIBLE_TOOLS,
        tool_choice="auto",
        temperature=0.7,
        max_tokens=700,
        timeout=18.0
    )

    msg = resp.choices[0].message
    actions: List[Dict[str, Any]] = []

    if msg.tool_calls:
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
            temperature=0.7,
            max_tokens=700,
            timeout=18.0
        )
        reply_text = follow_resp.choices[0].message.content or "دستور ناوبری اجرا شد کاوشگر!"
    else:
        reply_text = msg.content or "دستور ناوبری اجرا شد کاوشگر!"

    return {"reply": reply_text, "actions": actions}


@app.get("/health")
async def health_check():
    return {"status": "online", "service": "COSMOS Astro-Lab Backend"}


@app.post("/api/agent")
@limiter.limit("5/minute;20/hour")
async def chat_with_agent(request: Request, req: AgentRequest):
    context_note = (
        f"[وضعیت فعلی حسگرهای سفینه -> سال ماشین زمان: {int(req.current_year or 2026)} میلادی | "
        f"جرم انتخاب‌شده: {req.current_body or 'هیچ‌کدام'} | "
        f"شبیه‌سازی فعال: {req.current_event or 'none'} | "
        f"فیلتر تلسکوپ: {req.wavelength}]\n"
        f"پیام کاربر: {req.message}"
    )

    errors = []

    # ۱. اولویت اول: OpenRouter
    if openrouter_client:
        for or_model in [
            "openai/gpt-4o-mini",
            "google/gemini-2.0-flash-001",
            "meta-llama/llama-3.3-70b-instruct"
        ]:
            try:
                res = call_openai_compatible(openrouter_client, or_model, context_note)
                res["provider"] = f"OpenRouter ({or_model})"
                return res
            except Exception as e:
                errors.append(f"OpenRouter ({or_model}): {str(e)[:120]}")

    # ۲. اولویت دوم: Groq
    if groq_client:
        try:
            res = call_openai_compatible(groq_client, "llama-3.3-70b-versatile", context_note)
            res["provider"] = "Groq Llama-3.3-70B"
            return res
        except Exception as e:
            errors.append(f"Groq: {str(e)[:120]}")

    # ۳. اولویت سوم: OpenAI مستقیم
    if openai_client:
        try:
            res = call_openai_compatible(openai_client, "gpt-4o-mini", context_note)
            res["provider"] = "OpenAI GPT-4o-mini"
            return res
        except Exception as e:
            errors.append(f"OpenAI: {str(e)[:120]}")

    # ۴. اولویت چهارم: Gemini مستقیم
    if gemini_client:
        for g_model in ["gemini-2.5-flash", "gemini-2.0-flash"]:
            try:
                response = gemini_client.models.generate_content(
                    model=g_model,
                    contents=context_note,
                    config=types.GenerateContentConfig(
                        system_instruction=SYSTEM_INSTRUCTION,
                        tools=GEMINI_TOOLS,
                        temperature=0.7,
                        max_output_tokens=700,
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
                    "actions": actions,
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