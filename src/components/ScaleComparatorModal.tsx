import { useState, useEffect } from 'react';
import { X, Scale, ArrowLeftRight, Sparkles } from 'lucide-react';
import { UNIVERSE_DATA, type CelestialItem } from '../data/cosmosArchive';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialBody1Id?: string;
  initialBody2Id?: string;
}

function formatNumber(num: number): string {
  if (num >= 1e15) return `${(num / 1e15).toFixed(2)} کوادریلیون`;
  if (num >= 1e12) return `${(num / 1e12).toFixed(2)} تریلیون`;
  if (num >= 1e9) return `${(num / 1e9).toFixed(2)} میلیارد`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)} میلیون`;
  if (num >= 1000) return num.toLocaleString('fa-IR');
  if (num < 0.001) return num.toExponential(2);
  return num.toLocaleString('fa-IR', { maximumFractionDigits: 3 });
}

export function ScaleComparatorModal({
  isOpen,
  onClose,
  initialBody1Id = 'earth',
  initialBody2Id = 'jupiter',
}: Props) {
  const [body1Id, setBody1Id] = useState(initialBody1Id);
  const [body2Id, setBody2Id] = useState(initialBody2Id);
  const [scaleMode, setScaleMode] = useState<'true' | 'log'>('true');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (initialBody1Id) setBody1Id(initialBody1Id);
    if (initialBody2Id) setBody2Id(initialBody2Id);
  }, [initialBody1Id, initialBody2Id]);

  if (!isOpen) return null;

  const b1: CelestialItem = UNIVERSE_DATA.find((i) => i.id === body1Id) || UNIVERSE_DATA[3];
  const b2: CelestialItem = UNIVERSE_DATA.find((i) => i.id === body2Id) || UNIVERSE_DATA[5];

  const d1 = b1.physics.diameterKm;
  const d2 = b2.physics.diameterKm;
  const maxD = Math.max(d1, d2);

  const maxPx = isMobile ? 120 : 185;
  let size1 = maxPx;
  let size2 = maxPx;

  if (scaleMode === 'true') {
    size1 = Math.max(6, (d1 / maxD) * maxPx);
    size2 = Math.max(6, (d2 / maxD) * maxPx);
  } else {
    const log1 = Math.log10(d1 + 1);
    const log2 = Math.log10(d2 + 1);
    const maxLog = Math.max(log1, log2);
    size1 = Math.max(20, (log1 / maxLog) * maxPx);
    size2 = Math.max(20, (log2 / maxLog) * maxPx);
  }

  const diameterRatio = d1 >= d2 ? d1 / d2 : d2 / d1;
  const largerName = d1 >= d2 ? b1.name : b2.name;
  const smallerName = d1 >= d2 ? b2.name : b1.name;
  const volumeRatio = Math.pow(diameterRatio, 3);

  const handleSwap = () => {
    setBody1Id(body2Id);
    setBody2Id(body1Id);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4" dir="rtl">
      <div className="sci-fi-cut w-full max-w-4xl max-h-[94vh] flex flex-col bg-slate-950/95 border border-cyan-400/50 shadow-[0_0_60px_rgba(34,211,238,0.28)] p-3.5 sm:p-6 overflow-hidden">
        {/* هدر */}
        <div className="flex justify-between items-start gap-2 border-b border-cyan-500/25 pb-3 sm:pb-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono text-cyan-400">
              <Scale className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">COSMIC SCALE & MASS COMPARATOR // ASTRO-METRICS</span>
            </div>
            <h2 className="text-base sm:text-xl font-bold text-white mt-0.5 leading-snug">
              مقایسه‌گر مقیاس، جرم و گرانش کیهانی
            </h2>
          </div>
          <button
            onClick={onClose}
            className="cosmic-btn p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* نوار انتخاب اجرام و نوع مقیاس */}
        <div className="mt-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 bg-slate-900/70 p-2.5 sm:p-3 rounded-xl border border-slate-800 shrink-0">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 min-w-0">
            <select
              value={body1Id}
              onChange={(e) => setBody1Id(e.target.value)}
              className="w-full sm:w-auto min-w-0 max-w-full truncate bg-slate-950 border border-cyan-500/40 rounded-lg px-2.5 py-2 text-xs text-cyan-200 focus:outline-none cursor-pointer"
            >
              {UNIVERSE_DATA.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.en.split('//')[0].trim()})
                </option>
              ))}
            </select>

            <button
              onClick={handleSwap}
              title="جابجایی دو جرم"
              className="self-center p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 text-cyan-300 cursor-pointer shrink-0"
            >
              <ArrowLeftRight className="w-4 h-4 rotate-90 sm:rotate-0" />
            </button>

            <select
              value={body2Id}
              onChange={(e) => setBody2Id(e.target.value)}
              className="w-full sm:w-auto min-w-0 max-w-full truncate bg-slate-950 border border-amber-500/40 rounded-lg px-2.5 py-2 text-xs text-amber-200 focus:outline-none cursor-pointer"
            >
              {UNIVERSE_DATA.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.en.split('//')[0].trim()})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-[11px] gap-1">
            <button
              onClick={() => setScaleMode('true')}
              className={`px-2.5 py-1.5 sm:py-1 rounded cursor-pointer transition-all text-center ${
                scaleMode === 'true' ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-slate-400'
              }`}
            >
              مقیاس واقعی (1:1)
            </button>
            <button
              onClick={() => setScaleMode('log')}
              className={`px-2.5 py-1.5 sm:py-1 rounded cursor-pointer transition-all text-center ${
                scaleMode === 'log' ? 'bg-purple-500/25 text-purple-200 font-bold' : 'text-slate-400'
              }`}
            >
              مقیاس لگاریتمی
            </button>
          </div>
        </div>

        {/* ناحیه مقایسه بصری و کارت‌های آماری */}
        <div className="mt-3 flex-1 overflow-y-auto overflow-x-hidden cosmic-scroll space-y-3.5 pl-0.5">
          {/* باکس مقایسه بصری دو سیاره */}
          <div className="relative min-h-[240px] py-5 px-3 sm:px-6 rounded-xl bg-[#020617] border border-slate-800/90 flex flex-col sm:flex-row items-center justify-around gap-4 overflow-hidden">
            <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            {/* جرم اول */}
            <div className="flex flex-col items-center z-10">
              <div className="h-32 sm:h-48 flex items-center justify-center">
                <div
                  className="rounded-full transition-all duration-500 flex items-center justify-center relative shrink-0"
                  style={{
                    width: `${size1}px`,
                    height: `${size1}px`,
                    background: `radial-gradient(circle at 30% 30%, #ffffff, ${b1.color} 45%, #020617 95%)`,
                    boxShadow: `0 0 30px ${b1.color}66`,
                  }}
                >
                  {b1.hasRings && (
                    <div
                      className="absolute border-2 border-amber-200/60 rounded-full pointer-events-none"
                      style={{ width: `${size1 * 1.75}px`, height: `${size1 * 0.42}px`, transform: 'rotate(-18deg)' }}
                    />
                  )}
                </div>
              </div>
              <span className="text-xs font-bold text-cyan-200 mt-1">{b1.name}</span>
              <span className="text-[10px] font-mono text-slate-400">{formatNumber(d1)} km</span>
            </div>

            {/* باکس نسبت ابعاد */}
            <div className="z-10 text-center px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-700/80 w-full sm:w-auto sm:max-w-[210px]">
              <div className="text-[10px] text-slate-400">نسبت ابعاد:</div>
              <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">
                {diameterRatio >= 1000 ? diameterRatio.toExponential(1) : diameterRatio.toFixed(1)}x
              </div>
              <div className="text-[10px] text-slate-300 mt-1 leading-4">
                قطر <strong>{largerName}</strong> حدود{' '}
                <span className="text-cyan-300 font-mono">
                  {diameterRatio >= 1000 ? diameterRatio.toExponential(1) : diameterRatio.toFixed(1)}
                </span>{' '}
                برابر {smallerName} است.
              </div>
            </div>

            {/* جرم دوم */}
            <div className="flex flex-col items-center z-10">
              <div className="h-32 sm:h-48 flex items-center justify-center">
                <div
                  className="rounded-full transition-all duration-500 flex items-center justify-center relative shrink-0"
                  style={{
                    width: `${size2}px`,
                    height: `${size2}px`,
                    background: `radial-gradient(circle at 30% 30%, #ffffff, ${b2.color} 45%, #020617 95%)`,
                    boxShadow: `0 0 30px ${b2.color}66`,
                  }}
                >
                  {b2.hasRings && (
                    <div
                      className="absolute border-2 border-amber-200/60 rounded-full pointer-events-none"
                      style={{ width: `${size2 * 1.75}px`, height: `${size2 * 0.42}px`, transform: 'rotate(-18deg)' }}
                    />
                  )}
                </div>
              </div>
              <span className="text-xs font-bold text-amber-200 mt-1">{b2.name}</span>
              <span className="text-[10px] font-mono text-slate-400">{formatNumber(d2)} km</span>
            </div>
          </div>

          {/* کارت‌های اطلاعات مقایسه */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">مقایسه حجم (تعداد جای‌گیری)</div>
              <div className="text-sm font-bold text-cyan-300 mt-1">
                {formatNumber(volumeRatio)} عدد {smallerName}
              </div>
              <p className="text-[11px] text-slate-400 mt-1 leading-5">
                درون حجم هندسی {largerName} جای می‌گیرد.
              </p>
            </div>

            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400">جرم نسبی (واحد: کره زمین)</div>
              <div className="mt-1 space-y-1 font-mono text-[11px]">
                <div className="text-cyan-300">{b1.name}: {formatNumber(b1.physics.massEarths)} زمین</div>
                <div className="text-amber-300">{b2.name}: {formatNumber(b2.physics.massEarths)} زمین</div>
              </div>
            </div>

            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
              <div className="text-[10px] text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-purple-400 shrink-0" />
                <span>وزن یک فضانورد ۷۵ کیلوگرمی:</span>
              </div>
              <div className="mt-1 space-y-1 font-mono text-[11px]">
                <div className="text-cyan-300">روی {b1.name}: {(75 * b1.physics.gravityG).toFixed(1)} kg</div>
                <div className="text-amber-300">روی {b2.name}: {(75 * b2.physics.gravityG).toFixed(1)} kg</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}