import { useState, useMemo } from 'react';
import {
  X, Compass, MapPin, Moon, Sparkles, Eye,
  SunMedium, Star
} from 'lucide-react';

interface CityPreset {
  id: string;
  name: string;
  lat: number;
  lon: number;
  bortle: string;
}

interface ConstellationData {
  id: string;
  name: string;
  en: string;
  season: string;
  brightestStar: string;
  bestHour: number;
  minLat: number;
  desc: string;
  stars: { x: number; y: number; mag: number }[];
  lines: [number, number][];
}

const CITIES: CityPreset[] = [
  { id: 'tehran', name: 'تهران (ایران)', lat: 35.68, lon: 51.38, bortle: 'کلاس ۷ (آسمان شهری)' },
  { id: 'isfahan', name: 'اصفهان / کویر مرنجاب', lat: 32.65, lon: 51.66, bortle: 'کلاس ۳ (آسمان کویری عالی)' },
  { id: 'shiraz', name: 'شیراز / تخت جمشید', lat: 29.59, lon: 52.58, bortle: 'کلاس ۴ (آسمان روستایی)' },
  { id: 'mashhad', name: 'مشهد (ایران)', lat: 36.26, lon: 59.61, bortle: 'کلاس ۶ (حومه شهر)' },
  { id: 'tabriz', name: 'تبریز / سهند', lat: 38.09, lon: 46.27, bortle: 'کلاس ۴ (کوهستانی شفاف)' },
  { id: 'tokyo', name: 'توکیو (ژاپن)', lat: 35.67, lon: 139.65, bortle: 'کلاس ۸ (کلان‌شهر)' },
  { id: 'atacama', name: 'رصدخانه آتاکاما (شیلی)', lat: -24.62, lon: -70.40, bortle: 'کلاس ۱ (تاریک‌ترین آسمان زمین)' },
];

const CONSTELLATIONS: ConstellationData[] = [
  {
    id: 'orion',
    name: 'شکارچی (جَبّار)',
    en: 'ORION // THE HUNTER',
    season: 'پاییز و زمستان',
    brightestStar: 'رِجل‌الجبار (Rigel) و ابط‌الجوزا (Betelgeuse)',
    bestHour: 22,
    minLat: -75,
    desc: 'مشهورترین صورت فلکی آسمان با کمربند سه‌ستاره (النطاق، النظام، المنطقه) و سحابی بزرگ جبار (M42).',
    stars: [
      { x: 46, y: 34, mag: 0.4 },
      { x: 56, y: 36, mag: 1.6 },
      { x: 49, y: 47, mag: 1.7 },
      { x: 51, y: 48, mag: 1.7 },
      { x: 53, y: 49, mag: 2.2 },
      { x: 45, y: 61, mag: 2.0 },
      { x: 57, y: 60, mag: 0.1 },
    ],
    lines: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]]
  },
  {
    id: 'ursa_major',
    name: 'دُب اکبر (خرس بزرگ / بنات‌النعش)',
    en: 'URSA MAJOR // BIG DIPPER',
    season: 'همه فصول در عرض‌های شمالی',
    brightestStar: 'اَلیوث (Alioth)',
    bestHour: 2,
    minLat: -25,
    desc: 'شامل ۷ ستاره پرنور ملاقه بزرگ است که دو ستاره لبه آن (دبه و مراق) مستقیماً به ستاره قطبی (جدی) اشاره می‌کنند.',
    stars: [
      { x: 22, y: 24, mag: 1.8 },
      { x: 27, y: 23, mag: 2.4 },
      { x: 31, y: 26, mag: 2.4 },
      { x: 35, y: 29, mag: 3.3 },
      { x: 36, y: 36, mag: 2.3 },
      { x: 44, y: 35, mag: 2.4 },
      { x: 43, y: 28, mag: 1.8 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
  },
  {
    id: 'cassiopeia',
    name: 'ذات‌الکرسی (ملکه بر تخت)',
    en: 'CASSIOPEIA // W-ASTERISM',
    season: 'همه فصول (دورقطبی)',
    brightestStar: 'شِدار (Schedar)',
    bestHour: 20,
    minLat: -20,
    desc: 'با شکل W یا M انگلیسی در دل نوار کهکشان راه شیری به راحتی قابل تشخیص است.',
    stars: [
      { x: 66, y: 20, mag: 2.2 },
      { x: 70, y: 26, mag: 2.3 },
      { x: 74, y: 22, mag: 2.5 },
      { x: 78, y: 27, mag: 2.7 },
      { x: 82, y: 21, mag: 3.4 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4]]
  },
  {
    id: 'scorpius',
    name: 'کژدم (عقرب)',
    en: 'SCORPIUS // ANTARES',
    season: 'بهار و تابستان',
    brightestStar: 'قلب‌العقرب (Antares)',
    bestHour: 23,
    minLat: -90,
    desc: 'یکی از زیباترین صورت‌های فلکی منطقهالبروج با ابرغول سرخ قلب‌العقرب که به سمت مرکز کهکشان راه شیری قرار دارد.',
    stars: [
      { x: 72, y: 54, mag: 2.6 },
      { x: 75, y: 57, mag: 2.3 },
      { x: 71, y: 60, mag: 2.9 },
      { x: 68, y: 63, mag: 1.0 },
      { x: 66, y: 69, mag: 2.8 },
      { x: 68, y: 75, mag: 1.9 },
      { x: 73, y: 77, mag: 1.6 },
    ],
    lines: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6]]
  },
  {
    id: 'leo',
    name: 'شیر (اسد)',
    en: 'LEO // REGULUS',
    season: 'زمستان و بهار',
    brightestStar: 'قلب‌الاسد (Regulus)',
    bestHour: 1,
    minLat: -65,
    desc: 'دارای الگوی داس‌مانند مشهور و کانون بارش شهابی معروف اسدی (Leonids) در آبان‌ماه.',
    stars: [
      { x: 24, y: 52, mag: 1.4 },
      { x: 23, y: 46, mag: 3.5 },
      { x: 26, y: 41, mag: 2.0 },
      { x: 30, y: 40, mag: 3.4 },
      { x: 36, y: 48, mag: 2.6 },
      { x: 42, y: 51, mag: 2.1 },
    ],
    lines: [[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 0]]
  }
];

const BACKGROUND_STARS = Array.from({ length: 55 }, (_, i) => ({
  x: ((i * 37 + 13) % 86) + 7,
  y: ((i * 53 + 19) % 86) + 7,
  r: (i % 3 === 0 ? 0.45 : 0.28),
  op: 0.35 + (i % 5) * 0.12,
}));

const METEOR_SHOWERS = [
  { name: 'بارش شهابی برساوشی (Perseids)', peak: '۲۱ و ۲۲ مرداد', zhr: '۱۰۰ شهاب در ساعت', parent: 'دنباله‌دار سوئیفت-تاتل', active: false },
  { name: 'بارش شهابی اسدی (Leonids)', peak: '۲۶ و ۲۷ آبان', zhr: '۱۵ تا ۲۰ شهاب در ساعت', parent: 'دنباله‌دار تمپل-تاتل', active: true },
  { name: 'بارش شهابی جوزایی (Geminids)', peak: '۲۲ و ۲۳ آذر', zhr: '۱۲۰ شهاب در ساعت (پربارترین)', parent: 'سیارک ۳۲۰۰ فایتون', active: true },
  { name: 'بارش شهابی ربعی (Quadrantids)', peak: '۱۳ و ۱۴ دی', zhr: '۱۱۰ شهاب در ساعت', parent: 'سیارک 2003 EH1', active: false },
];

const UPCOMING_ECLIPSES = [
  { type: 'کسوف حلقوی (Ring of Fire)', date: '۱۷ بهمن ۱۴۰۵ (۶ فوریه ۲۰۲۷)', visibility: 'آمریکای جنوبی و اقیانوس اطلس' },
  { type: 'خسوف جزئی ماه', date: '۱ اسفند ۱۴۰۵ (۲۰ فوریه ۲۰۲۷)', visibility: 'قابل رصد کامل در ایران و خاورمیانه' },
  { type: 'کسوف کلی بزرگ (۶ دقیقه و ۲۳ ثانیه)', date: '۱۱ مرداد ۱۴۰۶ (۲ اوت ۲۰۲۷)', visibility: 'شمال آفریقا، مصر و عربستان (خاورمیانه)' },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialCityId?: string;
}

export function EarthSkyMapModal({ isOpen, onClose, initialCityId = 'tehran' }: Props) {
  const [selectedCityId, setSelectedCityId] = useState(initialCityId);
  const [customLat, setCustomLat] = useState(35.68);
  const [nightHour, setNightHour] = useState(22);
  const [showLines, setShowLines] = useState(true);
  const [selectedConstellation, setSelectedConstellation] = useState<ConstellationData>(CONSTELLATIONS[0]);

  const activeCity = CITIES.find((c) => c.id === selectedCityId) || CITIES[0];

  const handleCityChange = (id: string) => {
    setSelectedCityId(id);
    const found = CITIES.find((c) => c.id === id);
    if (found) setCustomLat(found.lat);
  };

  const skyRotationDeg = useMemo(() => {
    return ((nightHour - 21) * 15) + ((customLat - 35) * 0.4);
  }, [nightHour, customLat]);

  const visiblePlanets = useMemo(() => {
    return [
      {
        name: 'مشتری (Jupiter)',
        color: '#fbbf24',
        mag: '-۲.۶ (بسیار درخشان)',
        x: 38 + Math.sin(nightHour * 0.3) * 14,
        y: 42 - Math.cos(nightHour * 0.3) * 10,
        status: 'قابل رصد با چشم غیرمسلح • ۴ قمر گالیله‌ای با دوربین دوچشمی'
      },
      {
        name: 'زحل (Saturn)',
        color: '#fde047',
        mag: '+۰.۸',
        x: 64 + Math.cos(nightHour * 0.25) * 12,
        y: 55 - Math.sin(nightHour * 0.25) * 8,
        status: 'در افق جنوب‌غربی • حلقه‌ها با تلسکوپ کوچک قابل مشاهده است'
      },
      {
        name: 'مریخ (Mars)',
        color: '#ef4444',
        mag: '-۰.۴ (سرخ‌رنگ)',
        x: 52 - Math.sin(nightHour * 0.2) * 15,
        y: 32 + Math.cos(nightHour * 0.2) * 9,
        status: 'نزدیک صورت فلکی جوزا و شکارچی'
      },
      {
        name: 'زهره (Venus)',
        color: '#e0f2fe',
        mag: '-۴.۱ (درخشان‌ترین جرم پس از ماه)',
        x: 20,
        y: 74,
        status: nightHour <= 20 || nightHour >= 5 ? 'ستاره شامگاهی / صبحگاهی در افق' : 'زیر افق (در این ساعت غروب کرده است)'
      }
    ];
  }, [nightHour]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-5" dir="rtl">
      <div className="sci-fi-cut w-full max-w-6xl max-h-[94vh] flex flex-col bg-slate-950/95 border border-sky-400/50 shadow-[0_0_70px_rgba(56,189,248,0.28)] p-3.5 sm:p-5 overflow-hidden">
        {/* هدر */}
        <div className="flex justify-between items-start gap-2 border-b border-sky-500/25 pb-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono text-sky-400">
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 animate-spin" style={{ animationDuration: '20s' }} />
              <span className="truncate">EARTH PLANETARIUM // TERRESTRIAL SKY MAP</span>
            </div>
            <h2 className="text-base sm:text-xl font-bold text-white mt-0.5 leading-snug">
              رصدخانه زمینی و نقشه زنده آسمان شب
            </h2>
          </div>
          <button
            onClick={onClose}
            className="cosmic-btn p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* نوار تنظیمات موقعیت جغرافیایی و ساعت شب */}
        <div className="mt-2.5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2.5 bg-slate-900/75 p-2.5 sm:p-3 rounded-xl border border-slate-800 shrink-0 text-xs">
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 text-sky-300 font-bold">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
              <span>موقعیت رصدگر:</span>
            </div>
            <select
              value={selectedCityId}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full sm:w-auto min-w-0 bg-slate-950 border border-sky-500/40 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none cursor-pointer"
            >
              {CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} (عرض {c.lat}°)
                </option>
              ))}
            </select>

            <span className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300 truncate">
              کیفیت آسمان: <strong className="text-amber-300">{activeCity.bortle}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
            <div className="flex items-center gap-2 flex-1 sm:flex-initial">
              <span className="text-slate-400 whitespace-nowrap">ساعت شب:</span>
              <input
                type="range"
                min={18}
                max={29}
                step={1}
                value={nightHour < 12 ? nightHour + 24 : nightHour}
                onChange={(e) => {
                  const raw = parseInt(e.target.value, 10);
                  setNightHour(raw >= 24 ? raw - 24 : raw);
                }}
                className="w-full sm:w-28 accent-sky-400 cursor-pointer"
              />
              <span className="font-mono font-bold text-sky-300 w-12 text-left">
                {String(nightHour).padStart(2, '0')}:00
              </span>
            </div>

            <button
              onClick={() => setShowLines(!showLines)}
              className={`px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer transition-all whitespace-nowrap ${
                showLines ? 'bg-sky-500/25 border-sky-400 text-sky-200 font-bold' : 'bg-slate-950 border-slate-700 text-slate-400'
              }`}
            >
              خطوط صورت‌های فلکی
            </button>
          </div>
        </div>

        {/* بدنه اصلی قابل اسکرول */}
        <div className="mt-3 flex-1 overflow-y-auto overflow-x-hidden cosmic-scroll grid grid-cols-1 lg:grid-cols-12 gap-4 pl-0.5">
          {/* گنبد آسمان شب (Sky Dome SVG) */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center bg-[#020510] rounded-2xl border border-slate-800/90 p-3 sm:p-4 relative shrink-0">
            <div className="relative w-[285px] h-[285px] sm:w-[410px] sm:h-[410px] shrink-0 rounded-full border-2 border-sky-500/45 shadow-[inset_0_0_60px_rgba(14,165,233,0.22)] bg-[radial-gradient(circle_at_center,#0b1938_0%,#030712_75%,#010206_100%)] overflow-hidden">
              {/* جهت‌های جغرافیایی افق */}
              <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-[10px] sm:text-[11px] font-bold text-rose-400 bg-slate-950/85 px-2 rounded z-20">شمال (N)</span>
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 text-[10px] sm:text-[11px] font-bold text-sky-300 bg-slate-950/85 px-2 rounded z-20">جنوب (S)</span>
              <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] sm:text-[11px] font-bold text-slate-300 bg-slate-950/85 px-1.5 rounded z-20">شرق (E)</span>
              <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] sm:text-[11px] font-bold text-slate-300 bg-slate-950/85 px-1.5 rounded z-20">غرب (W)</span>

              {/* دوایر ارتفاع نجومی */}
              <div className="absolute inset-[18%] rounded-full border border-dashed border-sky-500/20 pointer-events-none" />
              <div className="absolute inset-[36%] rounded-full border border-dashed border-sky-500/20 pointer-events-none" />
              <div className="absolute inset-[49%] rounded-full bg-sky-400/40 pointer-events-none" title="سمت‌الرأس (Zenith)" />

              {/* نوار کهکشان راه شیری */}
              <div
                className="absolute inset-0 opacity-30 pointer-events-none transition-transform duration-700"
                style={{
                  transform: `rotate(${skyRotationDeg + 35}deg)`,
                  background: 'linear-gradient(90deg, transparent 35%, rgba(168,85,247,0.38) 48%, rgba(56,189,248,0.48) 52%, transparent 65%)'
                }}
              />

              {/* لایه چرخان ستارگان و صورت‌های فلکی */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full block transition-transform duration-700"
                style={{ transform: `rotate(${skyRotationDeg}deg)` }}
              >
                {/* ستارگان پس‌زمینه */}
                {BACKGROUND_STARS.map((bs, idx) => (
                  <circle
                    key={`bg-${idx}`}
                    cx={bs.x}
                    cy={bs.y}
                    r={bs.r}
                    fill="#e2e8f0"
                    opacity={bs.op}
                  />
                ))}

                {CONSTELLATIONS.map((c) => {
                  const isVisible = customLat >= c.minLat;
                  if (!isVisible) return null;
                  const isSel = selectedConstellation.id === c.id;

                  return (
                    <g
                      key={c.id}
                      onClick={() => setSelectedConstellation(c)}
                      className="cursor-pointer group"
                    >
                      {showLines &&
                        c.lines.map(([fromIdx, toIdx], idx) => {
                          const s1 = c.stars[fromIdx];
                          const s2 = c.stars[toIdx];
                          return (
                            <line
                              key={idx}
                              x1={s1.x}
                              y1={s1.y}
                              x2={s2.x}
                              y2={s2.y}
                              stroke={isSel ? '#38bdf8' : 'rgba(148, 163, 184, 0.48)'}
                              strokeWidth={isSel ? '0.65' : '0.38'}
                            />
                          );
                        })}

                      {c.stars.map((st, sIdx) => (
                        <circle
                          key={sIdx}
                          cx={st.x}
                          cy={st.y}
                          r={Math.max(0.65, 1.35 - st.mag * 0.25)}
                          fill={isSel ? '#fef08a' : '#ffffff'}
                        />
                      ))}

                      <text
                        x={c.stars[0].x}
                        y={c.stars[0].y - 2.4}
                        fontSize="2.8"
                        fill={isSel ? '#38bdf8' : '#cbd5e1'}
                        fontWeight={isSel ? 'bold' : 'normal'}
                        textAnchor="middle"
                      >
                        {c.name.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* موقعیت سیارات روی گنبد */}
              {visiblePlanets.map((p) => (
                <div
                  key={p.name}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full animate-pulse"
                    style={{ backgroundColor: p.color, boxShadow: `0 0 10px ${p.color}` }}
                  />
                  <span className="text-[9px] font-bold text-white bg-slate-950/85 px-1 rounded mt-0.5 whitespace-nowrap">
                    {p.name.split(' ')[0]}
                  </span>
                </div>
              ))}

              {/* ماه در آسمان شب */}
              <div
                style={{ left: '72%', top: '34%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10"
              >
                <div className="w-4 h-4 rounded-full bg-amber-100 shadow-[0_0_15px_#fef08a] overflow-hidden relative">
                  <div className="w-2.5 h-4 bg-slate-950/85 absolute left-0 top-0" />
                </div>
                <span className="text-[9px] font-bold text-amber-200 bg-slate-950/85 px-1 rounded mt-0.5 whitespace-nowrap">ماه (تربیع)</span>
              </div>
            </div>

            <div className="mt-3 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300 text-center leading-relaxed">
              روی هر صورت فلکی در نقشه کلیک کنید تا مشخصات و ستارگان شاخص آن نمایش داده شود.
            </div>
          </div>

          {/* پنل جزئیات نجومی */}
          <div className="lg:col-span-5 space-y-3 text-xs">
            {/* کارت صورت فلکی انتخاب‌شده */}
            <div className="bg-slate-900/85 p-3.5 rounded-xl border border-sky-500/40">
              <div className="flex flex-wrap justify-between items-center gap-1.5">
                <span className="text-[10px] font-mono text-sky-400">{selectedConstellation.en}</span>
                <span className="px-2 py-0.5 text-[10px] rounded bg-sky-500/15 text-sky-200 border border-sky-500/30">
                  فصل اوج: {selectedConstellation.season}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-1.5 flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-400 shrink-0" />
                <span>صورت فلکی {selectedConstellation.name}</span>
              </h3>
              <p className="text-[11px] text-slate-300 mt-1.5 leading-5">{selectedConstellation.desc}</p>
              <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] text-amber-200 leading-5">
                <strong>درخشان‌ترین ستارگان:</strong> {selectedConstellation.brightestStar}
              </div>
            </div>

            {/* وضعیت سیارات و ماه امشب */}
            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span>اجرام قابل رصد امشب در {activeCity.name.split(' ')[0]}:</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1 bg-slate-950/70 p-2 rounded-lg border border-slate-800/80">
                <span className="flex items-center gap-1.5 text-amber-200 font-bold">
                  <Moon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>فاز ماه: تربیع دوم (۶۴٪ روشنایی)</span>
                </span>
                <span className="text-[10px] text-slate-400">مناسب رصد دهانه‌ها</span>
              </div>
              <div className="space-y-1.5">
                {visiblePlanets.map((pl) => (
                  <div key={pl.name} className="text-[11px] bg-slate-950/60 p-2 rounded border border-slate-800/70">
                    <div className="flex justify-between font-bold gap-2" style={{ color: pl.color }}>
                      <span>{pl.name}</span>
                      <span className="font-mono text-[10px]">قدر {pl.mag}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 leading-4">{pl.status}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* بارش‌های شهابی و گرفتگی‌ها */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="bg-slate-900/80 p-3 rounded-xl border border-purple-500/30">
                <div className="text-[11px] font-bold text-purple-300 mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>بارش‌های شهابی</span>
                </div>
                <div className="space-y-1.5">
                  {METEOR_SHOWERS.slice(0, 3).map((ms) => (
                    <div key={ms.name} className="text-[10px] border-b border-slate-800 pb-1 last:border-none">
                      <div className="font-bold text-slate-200 flex items-center justify-between">
                        <span>{ms.name.split('(')[0]}</span>
                        {ms.active && <span className="text-emerald-400 text-[9px]">● فعال</span>}
                      </div>
                      <div className="text-slate-400">{ms.peak} • {ms.zhr}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-xl border border-amber-500/30">
                <div className="text-[11px] font-bold text-amber-300 mb-1.5 flex items-center gap-1">
                  <SunMedium className="w-3.5 h-3.5 shrink-0" />
                  <span>تقویم خسوف و کسوف</span>
                </div>
                <div className="space-y-1.5">
                  {UPCOMING_ECLIPSES.map((ec) => (
                    <div key={ec.date} className="text-[10px] border-b border-slate-800 pb-1 last:border-none">
                      <div className="font-bold text-amber-200">{ec.type}</div>
                      <div className="text-slate-400">{ec.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}