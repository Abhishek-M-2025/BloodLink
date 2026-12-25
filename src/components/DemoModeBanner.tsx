import { useState } from 'react';
import { HardDrive, RotateCcw } from 'lucide-react';
import { resetAllDemoData } from '../services/bloodlinkService';

interface DemoModeBannerProps {
  compact?: boolean;
}

export function DemoModeBanner({ compact = false }: DemoModeBannerProps) {
  const [justReset, setJustReset] = useState(false);

  function handleReset() {
    const ok = window.confirm(
      'Reset Demo Data? This restores the original 14 sample donors and 9 sample blood requests in this browser.',
    );
    if (!ok) return;
    resetAllDemoData();
    setJustReset(true);
    window.setTimeout(() => setJustReset(false), 2500);
  }

  return (
    <div
      className={`rounded-2xl border border-iceblue-border bg-iceblue-soft text-navy ${
        compact ? 'px-3.5 py-2' : 'px-4 py-3'
      }`}
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-crimson px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
            <HardDrive className="h-3 w-3" />
            Demo Mode
          </span>
          <p className="font-medium text-navy">
            {justReset
              ? 'Demo dataset restored to original sample records.'
              : 'Demo Mode Active — Data is stored locally in this browser.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[34px] shrink-0 items-center justify-center gap-1.5 self-start rounded-xl border border-crimson/20 bg-white px-3 py-1.5 text-xs font-bold text-crimson shadow-soft transition hover:bg-rosewash sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>
    </div>
  );
}
