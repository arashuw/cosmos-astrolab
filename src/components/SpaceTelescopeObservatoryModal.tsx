import React, { useState } from 'react';
import { X, Telescope, Eye, Sparkles, CheckCircle2, Bot, ChevronDown } from 'lucide-react';

export interface TelescopeObservation {
  id: string;
  title: string;
  enTitle: string;
  telescope: 'JWST (جیمز وب)' | 'Hubble (هابل)' | 'Chandra (چاندرا)';
  instrument: string;
  wavelengthBand: string;
  distance: string;
  constellation: string;
  imageUrl: string;
  scientificDiscovery: string;
  relatedBodyId?: string;
}

const REAL_OBSERVATIONS: TelescopeObservation[] = [
  {
    id: 'pillars_jwst',
    title: 'ستون‌های آفرینش (Pillars of Creation)',
    enTitle: 'M16 // EAGLE NEBULA (NIRCam)',
    telescope: 'JWST (جیمز وب)',
    instrument: 'NIRCam (فروسرخ نزدیک)',
    wavelengthBand: '0.9 - 4.4 میکرومتر',
    distance: '6,500 سال نوری',
    constellation: 'مار (Serpens)',
    imageUrl: 'https://cdn.esawebb.org/archives/images/screen/weic2216b.jpg',
    scientificDiscovery: 'نور فروسرخ جیمز وب از میان غبارهای کیهانی عبور کرده و صدها پیش‌ستاره نوزاد قرمز رنگ را که در نور مرئی هابل پنهان بودند آشکار کرده است.'
  },
  {
    id: 'carina_cliffs',
    title: 'صخره‌های کیهانی سحابی کارینا',
    enTitle: 'NGC 3324 // COSMIC CLIFFS',
    telescope: 'JWST (جیمز وب)',
    instrument: 'NIRCam & MIRI',
    wavelengthBand: '0.9 - 18 میکرومتر',
    distance: '7,600 سال نوری',
    constellation: 'شاه‌تخته (Carina)',
    imageUrl: 'https://cdn.esawebb.org/archives/images/screen/weic2205a.jpg',
    scientificDiscovery: 'تابش شدید فرابنفش ستارگان جوان در حال فرسایش دیواره‌های گاز و غبار این زایشگاه ستاره‌ای است و حفره‌هایی به ارتفاع ۷ سال نوری ایجاد کرده است.'
  },
  {
    id: 'smacs_0723',
    title: 'نخستین میدان ژرف جیمز وب (عدسی گرانشی)',
    enTitle: 'SMACS 0723 // DEEP FIELD',
    telescope: 'JWST (جیمز وب)',
    instrument: 'NIRCam (نوردهی ۱۲.۵ ساعته)',
    wavelengthBand: 'فروسرخ میانی و نزدیک',
    distance: '4.6 میلیارد سال نوری (خوشه پیش‌زمینه)',
    constellation: 'ماهی پرنده (Volans)',
    imageUrl: 'https://cdn.esawebb.org/archives/images/screen/weic2208a.jpg',
    scientificDiscovery: 'جرم عظیم خوشه کهکشانی SMACS 0723 همانند یک عدسی گرانشی عمل کرده و نور کهکشان‌های ۱۳.۱ میلیارد سال پیش را خم و بزرگ‌نمایی کرده است.'
  },
  {
    id: 'andromeda_hubble',
    title: 'کهکشان آندرومدا (M31)',
    enTitle: 'MESSIER 31 // SPIRAL GALAXY',
    telescope: 'Hubble (هابل)',
    instrument: 'ACS / WFC3 (مرئی و فرابنفش)',
    wavelengthBand: '0.27 - 1.6 میکرومتر',
    distance: '2.537 میلیون سال نوری',
    constellation: 'زن برزنجیر (Andromeda)',
    imageUrl: 'https://cdn.esahubble.org/archives/images/screen/heic1502a.jpg',
    scientificDiscovery: 'تفکیک بیش از ۱۰۰ میلیون ستاره مجزا در قرص کهکشان آندرومدا که با سرعت ۱۱۰ کیلومتر بر ثانیه در حال نزدیک شدن به راه شیری است.',
    relatedBodyId: 'andromeda'
  },
  {
    id: 'crab_nebula_chandra',
    title: 'سحابی خرچنگ (بقایای ابرنواختر ۱۰۵۴)',
    enTitle: 'MESSIER 1 // SUPERNOVA REMNANT',
    telescope: 'Chandra (چاندرا)',
    instrument: 'ACIS (پرتو X پرانرژی)',
    wavelengthBand: '0.1 - 10 keV (X-Ray)',
    distance: '6,500 سال نوری',
    constellation: 'ثور (Taurus)',
    imageUrl: 'https://cdn.esawebb.org/archives/images/screen/weic2326a.jpg',
    scientificDiscovery: 'در مرکز این سحابی، یک تپ‌اختر (ستاره نوترونی) با سرعت ۳۰ بار در ثانیه می‌چرخد و حلقه‌هایی از ذرات پرانرژی به فضا پرتاب می‌کند.'
  },
  {
    id: 'jupiter_jwst',
    title: 'شفق‌های قطبی مشتری در نور فروسرخ',
    enTitle: 'JUPITER // AURORAE & HAZES',
    telescope: 'JWST (جیمز وب)',
    instrument: 'NIRCam (فیلترهای F212N / F335M)',
    wavelengthBand: '2.12 - 3.35 میکرومتر',
    distance: '5.2 واحد نجومی',
    constellation: 'منظومه شمسی',
    imageUrl: 'https://cdn.esawebb.org/archives/images/screen/weic2211a.jpg',
    scientificDiscovery: 'نمایش شفق‌های قطبی درخشان در قطب‌های شمال و جنوب مشتری، حلقه‌های کم‌نور غباری و قمرهای کوچک آمالتئا و آدراستئا.',
    relatedBodyId: 'jupiter'
  }
];

function ObservationFallbackArt({ id, compact = false }: { id: string; compact?: boolean }) {
  const configs: Record<string, { bg: string; glow: string; ring: string }> = {
    pillars_jwst: { bg: 'from-amber-950 via-orange-900 to-slate-950', glow: 'bg-amber-400/35', ring: 'border-amber-300/60' },
    carina_cliffs: { bg: 'from-rose-950 via-amber-950 to-slate-950', glow: 'bg-rose-400/35', ring: 'border-rose-300/60' },
    smacs_0723: { bg: 'from-indigo-950 via-purple-950 to-slate-950', glow: 'bg-purple-400/35', ring: 'border-purple-300/60' },
    andromeda_hubble: { bg: 'from-sky-950 via-blue-950 to-slate-950', glow: 'bg-sky-400/35', ring: 'border-sky-300/60' },
    crab_nebula_chandra: { bg: 'from-violet-950 via-cyan-950 to-slate-950', glow: 'bg-cyan-400/35', ring: 'border-cyan-300/60' },
    jupiter_jwst: { bg: 'from-orange-950 via-cyan-950 to-slate-950', glow: 'bg-cyan-300/35', ring: 'border-amber-300/60' }
  };
  const cfg = configs[id] || configs.pillars_jwst;

  return (
    <div className={`w-full h-full bg-gradient-to-br ${cfg.bg} relative overflow-hidden flex items-center justify-center`}>
      <div className={`absolute ${compact ? 'w-10 h-10' : 'w-44 h-44'} rounded-full ${cfg.glow} blur-xl animate-pulse`} />
      <div className={`${compact ? 'w-8 h-8' : 'w-28 h-28'} rounded-full border ${cfg.ring} flex items-center justify-center`}>
        <div className={`${compact ? 'w-3 h-3' : 'w-10 h-10'} rounded-full bg-white/85 shadow-[0_0_25px_#fff]`} />
      </div>
      {!compact && (
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-950/80 border border-slate-700 text-[10px] font-mono text-slate-300">
          OFFLINE TELEMETRY RENDER
        </span>
      )}
    </div>
  );
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAskAgentAboutObservation: (obs: TelescopeObservation) => void;
}

export const SpaceTelescopeObservatoryModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onAskAgentAboutObservation
}) => {
  const [selectedObsId, setSelectedObsId] = useState<string | null>(REAL_OBSERVATIONS[0].id);
  const [filterTelescope, setFilterTelescope] = useState<string>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const filtered = filterTelescope === 'all'
    ? REAL_OBSERVATIONS
    : REAL_OBSERVATIONS.filter((o) => o.telescope.includes(filterTelescope));

  const activeDesktopObs =
    filtered.find((o) => o.id === selectedObsId) || filtered[0] || REAL_OBSERVATIONS[0];

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleToggleCard = (id: string) => {
    setSelectedObsId((prev) => (prev === id ? null : id));
  };

  const renderObservationDetail = (obs: TelescopeObservation, isCompactMobile = false) => (
    <div className="space-y-3">
      <div className={`relative rounded-xl overflow-hidden border border-sky-500/30 bg-black ${isCompactMobile ? 'h-44' : 'h-64'}`}>
        {failedImages[obs.id] ? (
          <ObservationFallbackArt id={obs.id} />
        ) : (
          <img
            src={obs.imageUrl}
            alt={obs.title}
            loading="lazy"
            onError={() => markImageFailed(obs.id)}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded bg-slate-950/85 backdrop-blur-md border border-sky-400/50 text-[10px] sm:text-[11px] font-bold text-sky-200 flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-sky-400" />
          <span>{obs.telescope}</span>
        </div>
        <div className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-black/80 text-[9px] sm:text-[10px] font-mono text-slate-300">
          {obs.enTitle}
        </div>
      </div>

      {!isCompactMobile && (
        <h3 className="text-lg font-bold text-white">{obs.title}</h3>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="bg-slate-950/85 p-2.5 rounded-lg border border-slate-800">
          <div className="text-[10px] text-slate-400">ابزار طیف‌سنج</div>
          <div className="text-sky-300 font-mono text-[11px] mt-0.5">{obs.instrument}</div>
        </div>
        <div className="bg-slate-950/85 p-2.5 rounded-lg border border-slate-800">
          <div className="text-[10px] text-slate-400">باند طول موج</div>
          <div className="text-amber-300 font-mono text-[11px] mt-0.5">{obs.wavelengthBand}</div>
        </div>
        <div className="bg-slate-950/85 p-2.5 rounded-lg border border-slate-800">
          <div className="text-[10px] text-slate-400">فاصله تا زمین</div>
          <div className="text-emerald-300 font-mono text-[11px] mt-0.5">{obs.distance}</div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-950/75 border border-slate-800 text-xs leading-6 text-slate-200">
        <span className="text-sky-400 font-bold flex items-center gap-1 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>دستاورد علمی این رصد:</span>
        </span>
        {obs.scientificDiscovery}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onAskAgentAboutObservation(obs);
          onClose();
        }}
        className="cosmic-btn sci-fi-cut w-full py-2.5 px-4 bg-gradient-to-r from-cyan-500/25 to-sky-500/25 border border-cyan-400/70 text-cyan-100 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
      >
        <Bot className="w-4 h-4 text-cyan-300 shrink-0" />
        <span>تحلیل عمیق این رصد با دستیار هوش مصنوعی</span>
      </button>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4" dir="rtl">
      <div className="sci-fi-cut w-full max-w-5xl max-h-[94vh] flex flex-col bg-slate-950/95 border border-sky-400/50 shadow-[0_0_65px_rgba(56,189,248,0.28)] p-3.5 sm:p-6 overflow-hidden">
        {/* هدر رصدخانه با دکمه خروج دایره‌ای کوچک در بالاترین نقطه */}
        <div className="border-b border-sky-500/25 pb-3 sm:pb-4 shrink-0">
          <div className="flex justify-between items-start gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-scifi text-sky-400">
                <Telescope className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">VIRTUAL SPACE OBSERVATORY // JWST • HUBBLE • CHANDRA</span>
              </div>
              <h2 className="text-base sm:text-xl font-bold text-white mt-0.5 leading-snug">
                آرشیو رصدهای واقعی تلسکوپ‌های فضایی
              </h2>
            </div>

            {/* دکمه خروج دایره‌ای مینیمال بالای همه عناصر */}
            <button
              onClick={onClose}
              aria-label="بستن"
              className="w-8 h-8 rounded-full bg-slate-900/95 border border-slate-700 hover:border-rose-400 text-slate-300 hover:text-rose-300 flex items-center justify-center cursor-pointer shrink-0 transition-all shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-400/40 text-[10px] text-emerald-300 font-bold w-fit">
              <CheckCircle2 className="w-3 h-3 shrink-0" />
              <span>داده رصدی واقعی (Observational Telemetry)</span>
            </div>

            {/* تب‌های فیلتر تلسکوپ */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {['all', 'JWST', 'Hubble', 'Chandra'].map((tel) => (
                <button
                  key={tel}
                  onClick={() => setFilterTelescope(tel)}
                  className={`shrink-0 cosmic-btn px-3 py-1 text-[11px] rounded-full border cursor-pointer transition-all ${
                    filterTelescope === tel
                      ? 'bg-sky-500/30 border-sky-400 text-sky-100 font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {tel === 'all' ? 'همه تلسکوپ‌ها' : tel}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* بدنه اصلی: آکاردئون کشویی سر جای خود در موبایل + نمای دو ستونه در دسکتاپ */}
        <div className="mt-3.5 flex-1 min-h-0 overflow-y-auto overflow-x-hidden cosmic-scroll grid grid-cols-1 lg:grid-cols-12 gap-4 pl-0.5 pb-2">
          {/* لیست کارت‌های کشویی */}
          <div className="lg:col-span-5 space-y-2.5">
            {filtered.map((obs) => {
              const isExpanded = selectedObsId === obs.id;
              return (
                <div
                  key={obs.id}
                  className={`sci-fi-cut border transition-all overflow-hidden ${
                    isExpanded
                      ? 'bg-sky-950/55 border-sky-400 shadow-[0_0_22px_rgba(56,189,248,0.22)]'
                      : 'bg-slate-900/75 border-slate-800 hover:border-sky-500/50'
                  }`}
                >
                  {/* هدر قابل کلیک کارت */}
                  <button
                    type="button"
                    onClick={() => handleToggleCard(obs.id)}
                    className="w-full text-right p-3 flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border border-slate-700 shrink-0 bg-slate-950">
                      {failedImages[obs.id] ? (
                        <ObservationFallbackArt id={obs.id} compact />
                      ) : (
                        <img
                          src={obs.imageUrl}
                          alt={obs.title}
                          loading="lazy"
                          onError={() => markImageFailed(obs.id)}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold text-sky-400">{obs.telescope}</span>
                      <h3 className="text-xs sm:text-sm font-bold text-white truncate mt-0.5">{obs.title}</h3>
                      <p className="text-[10px] font-mono text-slate-400 truncate mt-0.5">{obs.instrument}</p>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 lg:hidden ${
                        isExpanded
                          ? 'bg-sky-500/25 border-sky-400 text-sky-200 rotate-180'
                          : 'bg-slate-950/80 border-slate-700 text-slate-400'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* محتوای کشویی که در موبایل و تبلت بلافاصله زیر همان کارت باز می‌شود */}
                  <div
                    className={`lg:hidden grid transition-all duration-300 ease-in-out ${
                      isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-3 pb-3.5 pt-2 border-t border-sky-500/25 bg-slate-900/70">
                        {renderObservationDetail(obs, true)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* پنل بررسی عمیق در دسکتاپ */}
          <div className="hidden lg:flex lg:col-span-7 sci-fi-cut bg-slate-900/80 border border-slate-800 p-4 flex-col justify-between">
            {renderObservationDetail(activeDesktopObs, false)}
          </div>
        </div>
      </div>
    </div>
  );
};