import { ShieldAlert, ShieldCheck, ShieldHalf } from 'lucide-react';
import type { StrengthAnalysis, StrengthLevel } from '../types/password';

interface StrengthMeterProps {
  analysis: StrengthAnalysis;
  length: number;
}

const LEVEL_STYLES: Record<
  StrengthLevel,
  {
    text: string;
    bar: string;
  }
> = {
  weak: {
    text: 'text-rose-400',
    bar: 'bg-rose-500',
  },
  fair: {
    text: 'text-amber-400',
    bar: 'bg-amber-500',
  },
  good: {
    text: 'text-sky-400',
    bar: 'bg-sky-400',
  },
  strong: {
    text: 'text-blue-400',
    bar: 'bg-blue-400',
  },
  excellent: {
    text: 'text-emerald-400',
    bar: 'bg-emerald-400',
  },
};

export function StrengthMeter({ analysis, length }: StrengthMeterProps) {
  const style = LEVEL_STYLES[analysis.level];

  function renderIcon() {
    if (analysis.score >= 4) {
      return <ShieldCheck className="h-4 w-4 text-emerald-400" />;
    }
    if (analysis.score >= 2) {
      return <ShieldHalf className="h-4 w-4 text-amber-400" />;
    }
    return <ShieldAlert className="h-4 w-4 text-rose-400" />;
  }

  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {renderIcon()}
          <h2 className="text-sm font-semibold tracking-normal text-foreground">
            Analisis Kekuatan
          </h2>
        </div>
        <span className={`text-sm font-semibold tracking-normal ${style.text}`}>
          {analysis.label}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2" aria-label={`Skor kekuatan ${analysis.score} dari 5`}>
        {[1, 2, 3, 4, 5].map((step) => (
          <div
            key={step}
            className={`h-2 rounded-full transition-colors ${
              step <= analysis.score ? style.bar : 'bg-secondary'
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-background border border-border rounded-xl p-3.5 space-y-1">
          <p className="text-xs font-normal text-muted-foreground">Panjang</p>
          <p className="text-lg font-semibold tracking-normal text-foreground">
            {length}
          </p>
        </div>
        <div className="bg-background border border-border rounded-xl p-3.5 space-y-1">
          <p className="text-xs font-normal text-muted-foreground">Entropi</p>
          <p className="text-lg font-semibold tracking-normal text-foreground">
            {analysis.entropyBits} bit
          </p>
        </div>
        <div className="bg-background border border-border rounded-xl p-3.5 space-y-1">
          <p className="text-xs font-normal text-muted-foreground">Kombinasi</p>
          <p className="text-lg font-semibold tracking-normal text-foreground">
            {analysis.poolSize}
          </p>
        </div>
      </div>

      <div className="bg-background border border-border rounded-xl px-4 py-3 flex items-center justify-between gap-3">
        <span className="text-xs font-normal text-muted-foreground">
          Estimasi waktu brute-force
        </span>
        <span className="text-xs font-semibold tracking-normal text-foreground">
          {analysis.crackTime}
        </span>
      </div>
    </section>
  );
}
