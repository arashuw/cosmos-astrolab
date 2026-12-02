import React, { useState } from 'react';
import { X, Telescope, Eye, Sparkles, CheckCircle2, Bot } from 'lucide-react';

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

// تصویرسازی اختصاصی آفلاین در صورتی که اینترنت یا سرور تصویر در دسترس نباشد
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
  const [selectedObs, setSelectedObs] = useState<TelescopeObservation>(REAL_OBSERVATIONS[0]);
  const [filterTelescope, setFilterTelescope] = useState<string>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const filtered = filterTelescope === 'all'
    ? REAL_OBSERVATIONS
    : REAL_OBSERVATIONS.filter((o) => o.telescope.includes(filterTelescope));

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-4" dir="rtl">
      <div className="sci-fi-cut w-full max-w-5xl max-h-[90vh] flex flex-col bg-slate-950/95 border border-sky-400/50 shadow-[0_0_65px_rgba(56,189,248,0.28)] p-6">
        {/* هدر رصدخانه */}
        <div className="flex flex-wrap justify-between items-start gap-3 border-b border-sky-500/25 pb-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-scifi text-sky-400">
              <Telescope className="w-4 h-4" />
              <span>VIRTUAL SPACE OBSERVATORY // JWST • HUBBLE • CHANDRA</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">آرشیو رصدهای واقعی تلسکوپ‌های فضایی</h2>
            <div className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 text-[10px] text-emerald-300 font-bold">
              <CheckCircle2 className="w-3 h-3" />
              <span>اصالت علمی: داده رصدی واقعی (Observational Telemetry Data)</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {['all', 'JWST', 'Hubble', 'Chandra'].map((tel) => (
              <button
                key={tel}
                onClick={() => setFilterTelescope(tel)}
                className={`cosmic-btn px-3 py-1 text-xs rounded-lg border cursor-pointer ${
                  filterTelescope === tel
                    ? 'bg-sky-500/30 border-sky-400 text-sky-100 font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {tel === 'all' ? 'همه تلسکوپ‌ها' : tel}
              </button>
            ))}

            <button
              onClick={onClose}
              className="cosmic-btn p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer mr-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* بدنه دو ستونه */}
        <div className="mt-4 flex-1 overflow-y-auto cosmic-scroll grid grid-cols-1 lg:grid-cols-12 gap-5 pl-1">
          {/* لیست کارت‌های رصدی */}
          <div className="lg:col-span-5 space-y-2.5">
            {filtered.map((obs) => (
              <div
                key={obs.id}
                onClick={() => setSelectedObs(obs)}
                className={`sci-fi-cut p-3 border transition-all cursor-pointer flex items-center gap-3 ${
                  selectedObs.id === obs.id
                    ? 'bg-sky-950/60 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.25)]'
                    : 'bg-slate-900/75 border-slate-800 hover:border-sky-500/50'
                }`}
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-slate-700 shrink-0 bg-slate-950">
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
                  <h3 className="text-xs font-bold text-white truncate mt-0.5">{obs.title}</h3>
                  <p className="text-[10px] font-mono text-slate-400 truncate mt-0.5">{obs.instrument}</p>
                </div>
              </div>
            ))}
          </div>

          {/* پنل بررسی عمیق رصد انتخاب‌شده */}
          <div className="lg:col-span-7 sci-fi-cut bg-slate-900/80 border border-slate-800 p-4 flex flex-col justify-between">
            <div>
              <div className="relative rounded-xl overflow-hidden border border-sky-500/30 bg-black h-64">
                {failedImages[selectedObs.id] ? (
                  <ObservationFallbackArt id={selectedObs.id} />
                ) : (
                  <img
                    src={selectedObs.imageUrl}
                    alt={selectedObs.title}
                    loading="lazy"
                    onError={() => markImageFailed(selectedObs.id)}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-slate-950/85 backdrop-blur-md border border-sky-400/50 text-[11px] font-bold text-sky-200 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-sky-400" />
                  <span>{selectedObs.telescope}</span>
                </div>
                <div className="absolute bottom-2 left-3 px-2 py-0.5 rounded bg-black/75 text-[10px] font-mono text-slate-300">
                  {selectedObs.enTitle}
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mt-4">{selectedObs.title}</h3>

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-400">ابزار طیف‌سنج</div>
                  <div className="text-sky-300 font-mono text-[11px] mt-0.5">{selectedObs.instrument}</div>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-400">باند طول موج</div>
                  <div className="text-amber-300 font-mono text-[11px] mt-0.5">{selectedObs.wavelengthBand}</div>
                </div>
                <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] text-slate-400">فاصله تا زمین</div>
                  <div className="text-emerald-300 font-mono text-[11px] mt-0.5">{selectedObs.distance}</div>
                </div>
              </div>

              <div className="mt-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs leading-6 text-slate-200">
                <span className="text-sky-400 font-bold flex items-center gap-1 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>دستاورد علمی این رصد:</span>
                </span>
                {selectedObs.scientificDiscovery}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  onAskAgentAboutObservation(selectedObs);
                  onClose();
                }}
                className="cosmic-btn sci-fi-cut flex-1 py-2.5 px-4 bg-gradient-to-r from-cyan-500/25 to-sky-500/25 border border-cyan-400/70 text-cyan-100 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Bot className="w-4 h-4 text-cyan-300" />
                <span>تحلیل عمیق این رصد با دستیار هوش مصنوعی</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};