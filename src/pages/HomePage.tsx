import { useMemo, useState } from 'react';
import { PasswordGeneratorCard } from '../components/PasswordGeneratorCard';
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
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-normal text-foreground">
            pass-generator
          </h1>
          <p className="text-sm font-normal text-muted-foreground max-w-2xl">
            Buat kata sandi acak secara lokal di peramban menggunakan Web Crypto API tanpa mengirim data ke server mana pun.
          </p>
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

          <div className="lg:col-span-5">
            <StrengthMeter analysis={analysis} length={password.length} />
          </div>
        </div>
      </main>
    </div>
  );
}
