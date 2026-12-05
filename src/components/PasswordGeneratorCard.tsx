import { Check, Copy, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import type { PasswordOptions } from '../types/password';
import { classifyChar } from '../utils/passwordGenerator';

interface PasswordGeneratorCardProps {
  password: string;
  options: PasswordOptions;
  onOptionsChange: (next: PasswordOptions) => void;
  onRegenerate: () => void;
  onCopy: (value: string) => Promise<boolean>;
}

const CHAR_COLOR_MAP = {
  uppercase: 'text-zinc-50',
  lowercase: 'text-zinc-300',
  number: 'text-blue-400',
  symbol: 'text-amber-400',
} as const;

const LENGTH_PRESETS = [12, 16, 24, 32] as const;

interface OptionItem {
  key: keyof Omit<PasswordOptions, 'length'>;
  label: string;
  sample: string;
}

const CHARACTER_OPTIONS: OptionItem[] = [
  { key: 'uppercase', label: 'Huruf Besar', sample: 'A-Z' },
  { key: 'lowercase', label: 'Huruf Kecil', sample: 'a-z' },
  { key: 'numbers', label: 'Angka', sample: '0-9' },
  { key: 'symbols', label: 'Simbol Khusus', sample: '!@#$%' },
];

export function PasswordGeneratorCard({
  password,
  options,
  onOptionsChange,
  onRegenerate,
  onCopy,
}: PasswordGeneratorCardProps) {
  const [copied, setCopied] = useState(false);
  const [masked, setMasked] = useState(false);

  async function handleCopyClick() {
    if (!password) return;
    const ok = await onCopy(password);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  function handleLengthChange(length: number) {
    onOptionsChange({ ...options, length });
  }

  function handleToggle(key: keyof Omit<PasswordOptions, 'length'>) {
    onOptionsChange({
      ...options,
      [key]: !options[key],
    });
  }

  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-8">
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold tracking-normal text-foreground">
            Kata Sandi Dihasilkan
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMasked((prev) => !prev)}
              title={masked ? 'Tampilkan karakter' : 'Sembunyikan karakter'}
              aria-label={masked ? 'Tampilkan kata sandi' : 'Sembunyikan kata sandi'}
              className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-border bg-secondary text-secondary-foreground hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              {masked ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onRegenerate}
              title="Buat kata sandi baru"
              aria-label="Buat kata sandi baru"
              className="h-9 px-3.5 inline-flex items-center gap-2 rounded-xl border border-border bg-secondary text-foreground hover:bg-zinc-800 text-sm font-normal transition-colors cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Acak Ulang</span>
            </button>
          </div>
        </div>

        <div className="bg-background border border-border rounded-xl px-5 py-5 min-h-[88px] flex items-center justify-between gap-4">
          <div
            className="font-mono text-xl sm:text-2xl font-semibold tracking-normal break-all select-all leading-relaxed"
            aria-live="polite"
          >
            {!password ? (
              <span className="text-muted-foreground text-base font-normal">
                Pilih minimal satu jenis karakter untuk membuat kata sandi
              </span>
            ) : masked ? (
              <span className="text-foreground">
                {'*'.repeat(password.length)}
              </span>
            ) : (
              Array.from(password).map((ch, idx) => {
                const category = classifyChar(ch);
                return (
                  <span key={`${idx}-${ch}`} className={CHAR_COLOR_MAP[category]}>
                    {ch}
                  </span>
                );
              })
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyClick}
          disabled={!password}
          className={[
            'w-full h-11 px-5 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-normal transition-colors',
            !password
              ? 'bg-zinc-800 text-zinc-500 border border-zinc-700 cursor-not-allowed'
              : copied
                ? 'bg-emerald-500 text-zinc-950 border border-emerald-500 cursor-pointer'
                : 'bg-primary text-primary-foreground border border-primary hover:bg-zinc-200 cursor-pointer',
          ].join(' ')}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Salin Kata Sandi</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <input
            id="password-length"
            aria-label="Panjang Kata Sandi"
            type="range"
            min={8}
            max={64}
            value={options.length}
            onChange={(e) => handleLengthChange(Number(e.target.value))}
            className="w-full pass-slider cursor-pointer"
          />

          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="text-xs font-normal text-muted-foreground">8</span>
            <div className="flex items-center gap-2">
              {LENGTH_PRESETS.map((preset) => {
                const isActive = options.length === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleLengthChange(preset)}
                    className={[
                      'px-3 py-1 rounded-lg text-xs font-normal border transition-colors cursor-pointer',
                      isActive
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background text-muted-foreground border-border hover:bg-secondary hover:text-foreground',
                    ].join(' ')}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-normal text-muted-foreground">64</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CHARACTER_OPTIONS.map((item) => {
            const checked = options[item.key];
            return (
              <label
                key={item.key}
                className={[
                  'flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer select-none',
                  checked
                    ? 'bg-secondary border-zinc-600'
                    : 'bg-background border-border hover:bg-secondary/60',
                ].join(' ')}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggle(item.key)}
                    className="h-4 w-4 rounded border-input accent-zinc-50 cursor-pointer"
                  />
                  <span className="text-sm font-normal text-foreground">
                    {item.label}
                  </span>
                </div>
                <span className="font-mono text-xs font-normal text-muted-foreground">
                  {item.sample}
                </span>
              </label>
            );
          })}
        </div>

        <label
          className={[
            'flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer select-none',
            options.excludeAmbiguous
              ? 'bg-secondary border-zinc-600'
              : 'bg-background border-border hover:bg-secondary/60',
          ].join(' ')}
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={options.excludeAmbiguous}
              onChange={() => handleToggle('excludeAmbiguous')}
              className="h-4 w-4 rounded border-input accent-zinc-50 cursor-pointer"
            />
            <div className="space-y-0.5">
              <span className="block text-sm font-normal text-foreground">
                Hindari Karakter Ambigu
              </span>
              <span className="block text-xs font-normal text-muted-foreground">
                Kecualikan karakter mirip seperti 0, O, o, 1, l, I
              </span>
            </div>
          </div>
        </label>
      </div>
    </section>
  );
}
