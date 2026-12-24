import { useEffect, useState } from 'react';
import { Check, MousePointer2, UploadCloud } from 'lucide-react';

type Stage = 'drop' | 'loading' | 'done';

export function LoadingScreen() {
  const [stage, setStage] = useState<Stage>('drop');
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const tDrop = setTimeout(() => {
      setStage('loading');

      const start = performance.now();
      const duration = 1250;
      let rafId = 0;

      const tick = (now: number) => {
        const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
        setProgress(pct);
        if (pct < 100) {
          rafId = requestAnimationFrame(tick);
        } else {
          setStage('done');
          setTimeout(() => setFading(true), 650);
          setTimeout(() => setHidden(true), 1000);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }, 820);

    return () => clearTimeout(tDrop);
  }, []);

  if (hidden) return null;

  const statusText =
    stage === 'drop'
      ? 'Dropping portfolio package…'
      : stage === 'done'
        ? 'Welcome to Sanjana Gudwar’s portfolio'
        : progress < 45
          ? 'Loading projects & white papers…'
          : progress < 85
            ? 'Preparing certifications & resume…'
            : 'Almost ready…';

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#F6F8F8] transition-opacity duration-350 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Large soft ambient radial rings */}
      <div className="pointer-events-none absolute h-[580px] w-[580px] rounded-full border border-[#0D2626]/5 bg-[#5CE1B8]/12 blur-3xl" />
      <div className="pointer-events-none absolute h-[380px] w-[380px] rounded-full border border-[#5CE1B8]/35 animate-pulse" />

      <div className="relative z-10 flex w-full max-w-[92vw] flex-col items-center">
        {/* Stage 1: Large Animated Pointer dragging PDF Card into the pill */}
        <div
          className={`pointer-events-none relative mb-5 flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            stage === 'drop'
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-16 scale-50 opacity-0'
          }`}
        >
          <div className="relative flex h-24 w-[76px] -rotate-3 flex-col justify-between rounded-xl border border-slate-200 bg-white p-2.5 shadow-[0_18px_36px_rgba(13,38,38,0.18)]">
            <div className="space-y-1.5 pt-1.5">
              <span className="block h-1.5 w-full rounded bg-slate-200" />
              <span className="block h-1.5 w-4/5 rounded bg-slate-200" />
              <span className="block h-1.5 w-full rounded bg-slate-200" />
              <span className="block h-1.5 w-3/5 rounded bg-slate-200" />
            </div>
            <span className="inline-block w-fit rounded bg-rose-700 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
              PDF
            </span>
          </div>
          <MousePointer2 className="absolute -bottom-3 -right-4 h-7 w-7 fill-[#0D2626] text-white drop-shadow-md" />
        </div>

        {/* Stage 2: Larger Floating Percentage Badge tracking leading edge */}
        <div
          className={`relative mb-3 h-7 w-[440px] max-w-[90vw] transition-opacity duration-200 ${
            stage === 'loading' ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span
            className="absolute -translate-x-1/2 rounded-full bg-[#0D2626] px-3 py-1 font-mono text-xs font-bold text-[#5CE1B8] shadow-md"
            style={{ left: `${Math.max(9, Math.min(91, progress))}%` }}
          >
            {progress}%
          </span>
        </div>

        {/* Stage 3: Celebratory mint burst dots */}
        {stage === 'done' && (
          <div className="pointer-events-none absolute -top-2 flex items-center gap-4">
            <span className="h-3 w-3 animate-ping rounded-full bg-[#5CE1B8]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-emerald-600" />
            <span className="h-3 w-3 animate-ping rounded-full bg-[#0D2626]/60" />
          </div>
        )}

        {/* Enlarged Taffy Morphing Pill Capsule */}
        <div
          className={`relative flex h-20 items-center overflow-hidden rounded-full border-2 border-white bg-white/95 shadow-[0_18px_50px_rgba(13,38,38,0.16)] ring-1 ring-slate-200/80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            stage === 'done' ? 'w-[240px] justify-center bg-[#0D2626]' : 'w-[440px] max-w-[90vw]'
          }`}
        >
          {stage !== 'drop' && (
            <span
              className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-75 ${
                stage === 'done'
                  ? 'w-full bg-[#0D2626]'
                  : 'bg-gradient-to-r from-[#0D2626] to-[#1A4D3E]'
              }`}
              style={{ width: stage === 'done' ? '100%' : `${progress}%` }}
            />
          )}

          {stage === 'done' ? (
            <span className="relative z-10 inline-flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-[#5CE1B8]">
              <Check className="h-5 w-5 stroke-[3]" />
              Uploaded
            </span>
          ) : (
            <div className="relative z-10 flex w-full items-center">
              <span
                className={`flex h-20 w-20 shrink-0 items-center justify-center border-r border-slate-200/70 transition-colors ${
                  stage === 'loading' && progress > 12 ? 'text-[#5CE1B8]' : 'text-[#0D2626]'
                }`}
              >
                <UploadCloud className="h-7 w-7" />
              </span>
              <span
                className={`flex-1 text-center font-display text-lg font-bold tracking-tight transition-colors sm:text-xl ${
                  stage === 'loading' && progress > 48 ? 'text-white' : 'text-[#0D2626]'
                }`}
              >
                {stage === 'drop' ? 'Drop file to upload' : 'sanjana-portfolio.pdf'}
              </span>
            </div>
          )}
        </div>

        {/* Live Status Caption */}
        <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-slate-600 sm:text-sm">
          {statusText}
        </p>
      </div>
    </div>
  );
}
