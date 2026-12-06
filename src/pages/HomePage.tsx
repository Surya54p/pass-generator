import { Code2, ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PasswordGeneratorCard } from '../components/PasswordGeneratorCard';
import { PrivacyGuaranteeCard } from '../components/PrivacyGuaranteeCard';
import { StrengthMeter } from '../components/StrengthMeter';
import type { PasswordOptions } from '../types/password';
import { analyzeStrength, generatePassword } from '../utils/passwordGenerator';

const DEFAULT_OPTIONS: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

export function HomePage() {
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_OPTIONS);
  const [password, setPassword] = useState<string>(() =>
    generatePassword(DEFAULT_OPTIONS),
  );

  const analysis = useMemo(
    () => analyzeStrength(password, options),
    [password, options],
  );

  function handleOptionsChange(nextOptions: PasswordOptions) {
    setOptions(nextOptions);
    const nextPassword = generatePassword(nextOptions);
    setPassword(nextPassword);
  }

  function handleRegenerate() {
    const nextPassword = generatePassword(options);
    setPassword(nextPassword);
  }

  async function handleCopy(value: string): Promise<boolean> {
    if (!value) return false;
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-normal text-foreground">
              pass-generator
            </h1>
            <p className="text-sm font-normal text-muted-foreground max-w-2xl">
              Buat kata sandi acak secara lokal di peramban menggunakan Web Crypto API tanpa mengirim atau menyimpan data ke server mana pun.
            </p>
          </div>

          <a
            href="https://github.com/Surya54p/pass-generator"
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 shrink-0 self-start sm:self-center inline-flex items-center gap-2 rounded-xl border border-border bg-card text-foreground hover:bg-secondary text-sm font-normal transition-colors"
          >
            <Code2 className="h-4 w-4 text-zinc-300" />
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
          </a>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <PasswordGeneratorCard
              password={password}
              options={options}
              onOptionsChange={handleOptionsChange}
              onRegenerate={handleRegenerate}
              onCopy={handleCopy}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <StrengthMeter analysis={analysis} length={password.length} />
            <PrivacyGuaranteeCard />
          </div>
        </div>
      </main>
    </div>
  );
}
