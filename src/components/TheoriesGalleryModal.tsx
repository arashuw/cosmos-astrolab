import React from 'react';
import { X, Play, Sparkles, Atom } from 'lucide-react';
import type { TheoryEventInfo, ActiveEventType } from '../data/cosmosArchive';

interface TheoriesGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  theories: TheoryEventInfo[];
  activeEvent: ActiveEventType;
  onSelectTheory: (theory: TheoryEventInfo) => void;
}

function TheoryVisualArtwork({ id }: { id: ActiveEventType }) {
  switch (id) {
    case 'bigbang':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-amber-950 via-orange-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="absolute w-40 h-40 rounded-full bg-amber-500/20 blur-xl animate-pulse" />
          <div className="absolute w-24 h-24 rounded-full border border-amber-300/40 animate-ping" style={{ animationDuration: '3s' }} />
          <div className="w-8 h-8 rounded-full bg-white shadow-[0_0_35px_#fef08a,0_0_60px_#f97316]" />
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-amber-300/80">T = 0 // SINGULARITY EXPANSION</span>
        </div>
      );
    case 'bigbounce':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="w-28 h-28 rounded-full border-2 border-dashed border-emerald-400/50 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border border-teal-300/70 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-emerald-300 shadow-[0_0_25px_#34d399]" />
            </div>
          </div>
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-emerald-300/80">CRUNCH ⇄ BOUNCE CYCLE</span>
        </div>
      );
    case 'multiverse':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-sky-500/25 border border-sky-400/70 -translate-x-6 -translate-y-2 shadow-[0_0_20px_rgba(56,189,248,0.4)]" />
          <div className="w-20 h-20 rounded-full bg-purple-500/25 border border-purple-400/70 translate-x-2 translate-y-1 shadow-[0_0_25px_rgba(168,85,247,0.4)]" />
          <div className="w-12 h-12 rounded-full bg-rose-500/25 border border-rose-400/70 translate-x-10 -translate-y-5" />
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-purple-300/80">ETERNAL INFLATION BUBBLES</span>
        </div>
      );
    case 'gravwaves':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-sky-950 via-cyan-950 to-slate-950 overflow-hidden flex items-center justify-center">
          {[32, 56, 84, 116].map((size) => (
            <div
              key={size}
              className="absolute rounded-full border border-cyan-400/35"
              style={{ width: `${size}px`, height: `${size}px` }}
            />
          ))}
          <div className="flex items-center gap-3 z-10">
            <div className="w-4 h-4 rounded-full bg-black border border-cyan-300 shadow-[0_0_12px_#38bdf8]" />
            <div className="w-4 h-4 rounded-full bg-black border border-cyan-300 shadow-[0_0_12px_#38bdf8]" />
          </div>
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-cyan-300/80">BINARY MERGER // LIGO RIPPLES</span>
        </div>
      );
    case 'hawking':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-black border-2 border-sky-400/80 shadow-[0_0_30px_rgba(56,189,248,0.6)] z-10" />
          <div className="absolute w-32 h-32 rounded-full border border-dotted border-sky-300/60 animate-spin" style={{ animationDuration: '12s' }} />
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-sky-300/80">QUANTUM EVAPORATION // T_H</span>
        </div>
      );
    case 'supernova':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-rose-950 via-amber-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="absolute w-36 h-36 bg-gradient-to-r from-rose-500/20 via-amber-400/30 to-sky-500/20 rotate-45 blur-md" />
          <div className="w-10 h-10 rounded-full bg-amber-100 shadow-[0_0_35px_#fb923c,0_0_60px_#e11d48]" />
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-rose-300/80">CORE COLLAPSE // SN 1054</span>
        </div>
      );
    case 'blackhole':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-orange-950 via-stone-950 to-black overflow-hidden flex items-center justify-center">
          <div className="absolute w-44 h-10 rounded-full border-2 border-orange-400/80 shadow-[0_0_25px_#f97316] -rotate-12" />
          <div className="w-14 h-14 rounded-full bg-black border border-amber-300/90 shadow-[0_0_20px_#fb923c] z-10" />
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-orange-300/80">EVENT HORIZON // M87*</span>
        </div>
      );
    case 'pulsar':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-cyan-950 via-blue-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="absolute w-48 h-1.5 bg-gradient-to-r from-transparent via-cyan-300 to-transparent -rotate-45 shadow-[0_0_15px_#38bdf8]" />
          <div className="w-7 h-7 rounded-full bg-white shadow-[0_0_25px_#38bdf8] z-10" />
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-cyan-300/80">NEUTRON STAR // 10¹⁵ GAUSS</span>
        </div>
      );
    case 'quasar':
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-violet-950 via-indigo-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="absolute w-2 h-40 bg-gradient-to-b from-transparent via-sky-400 to-transparent shadow-[0_0_20px_#38bdf8]" />
          <div className="w-24 h-7 rounded-full border border-indigo-400/80 bg-indigo-500/20" />
          <div className="absolute w-6 h-6 rounded-full bg-white shadow-[0_0_25px_#818cf8]" />
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-indigo-300/80">RELATIVISTIC JET // 3C 273</span>
        </div>
      );
    case 'vacuum':
    default:
      return (
        <div className="relative w-full h-36 sm:h-40 shrink-0 bg-gradient-to-br from-fuchsia-950 via-purple-950 to-slate-950 overflow-hidden flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border-2 border-fuchsia-400/80 bg-fuchsia-500/15 shadow-[0_0_30px_rgba(217,70,239,0.5)] flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-purple-300/60" />
          </div>
          <span className="absolute bottom-2 left-3 text-[9px] font-mono text-fuchsia-300/80">HIGGS FIELD // TRUE VACUUM</span>
        </div>
      );
  }
}

export const TheoriesGalleryModal: React.FC<TheoriesGalleryModalProps> = ({
  isOpen,
  onClose,
  theories,
  activeEvent,
  onSelectTheory
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-lg flex items-center justify-center p-2 sm:p-4" dir="rtl">
      <div className="sci-fi-cut w-full max-w-5xl max-h-[94vh] flex flex-col bg-slate-950/95 border border-amber-500/50 shadow-[0_0_60px_rgba(245,158,11,0.25)] p-3.5 sm:p-6 overflow-hidden">
        {/* هدر مودال */}
        <div className="flex justify-between items-start gap-2 border-b border-amber-500/25 pb-3 sm:pb-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-scifi text-amber-400">
              <Atom className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">COSMIC THEORIES & PHENOMENA // 3D SIMULATION LAB</span>
            </div>
            <h2 className="text-base sm:text-xl font-bold text-white mt-0.5 leading-snug">
              اطلس نظریه‌های کیهان‌شناسی و پدیده‌های اخترفیزیکی
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-relaxed">
              روی هر نظریه یا پدیده کلیک کنید تا وارد شبیه‌سازی سه‌بعدی زنده و تحلیل کامل فیزیکی آن شوید.
            </p>
          </div>

          <button
            onClick={onClose}
            className="cosmic-btn p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* لیست کارت‌های نظریه‌ها: در موبایل Flex عمودی بدون فشردگی و در دسکتاپ Grid سه‌ستونه */}
        <div className="mt-4 flex-1 min-h-0 overflow-y-auto overflow-x-hidden cosmic-scroll flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 md:auto-rows-max gap-4 pl-0.5 pb-4">
          {theories.map((theory) => {
            const isCurrent = activeEvent === theory.id;
            return (
              <div
                key={theory.id}
                onClick={() => {
                  onSelectTheory(theory);
                  onClose();
                }}
                className={`sci-fi-cut group shrink-0 flex flex-col justify-between bg-slate-900/85 border transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.4)]'
                    : 'border-slate-800 hover:border-amber-400/70 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(245,158,11,0.18)]'
                }`}
              >
                <div className="flex flex-col">
                  {/* تصویرسازی اختصاصی */}
                  <div className="relative border-b border-slate-800 shrink-0">
                    <TheoryVisualArtwork id={theory.id} />
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-bold rounded bg-slate-950/85 backdrop-blur-md text-amber-300 border border-amber-500/40">
                      {theory.tag}
                    </span>
                  </div>

                  {/* عنوان و خلاصه کامل */}
                  <div className="p-3.5 sm:p-4">
                    <div className="text-[10px] font-mono text-slate-400">{theory.en}</div>
                    <h3 className="text-sm sm:text-base font-bold text-white mt-0.5 group-hover:text-amber-300 transition-colors">
                      {theory.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-6">
                      {theory.summary}
                    </p>
                  </div>
                </div>

                {/* دکمه پایین کارت */}
                <div className="px-3.5 sm:px-4 pb-3.5 sm:pb-4 pt-1 shrink-0">
                  <div className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/15 border border-amber-500/40 group-hover:bg-amber-500/30 group-hover:border-amber-400 text-amber-200 text-xs font-bold flex items-center justify-center gap-2 transition-all">
                    <Play className="w-3.5 h-3.5 fill-amber-300 text-amber-300 shrink-0" />
                    <span>اجرای شبیه‌سازی سه‌بعدی</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 opacity-75 shrink-0" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};