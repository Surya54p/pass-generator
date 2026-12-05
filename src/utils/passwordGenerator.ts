import type { PasswordOptions, StrengthAnalysis } from '../types/password';

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()-_=+[]{};:,.<>?/';

const AMBIGUOUS_SET = new Set(['0', 'O', 'o', '1', 'l', 'I']);

function filterAmbiguous(chars: string, exclude: boolean): string {
  if (!exclude) return chars;
  return Array.from(chars)
    .filter((ch) => !AMBIGUOUS_SET.has(ch))
    .join('');
}

/**
 * Cryptographically secure uniform random integer in [0, max).
 * Uses rejection sampling to avoid modulo bias.
 */
function secureRandomInt(max: number): number {
  if (max <= 0) return 0;
  const maxUint32 = 0xffffffff;
  const limit = maxUint32 - (maxUint32 % max);
  const buffer = new Uint32Array(1);

  while (true) {
    window.crypto.getRandomValues(buffer);
    const val = buffer[0];
    if (val < limit) {
      return val % max;
    }
  }
}

/**
 * Fisher-Yates shuffle using CSPRNG.
 */
function secureShuffle(items: string[]): string[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = secureRandomInt(i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

export function getActiveCharacterPools(options: PasswordOptions): string[] {
  const pools: string[] = [];

  if (options.uppercase) {
    pools.push(filterAmbiguous(UPPERCASE_CHARS, options.excludeAmbiguous));
  }
  if (options.lowercase) {
    pools.push(filterAmbiguous(LOWERCASE_CHARS, options.excludeAmbiguous));
  }
  if (options.numbers) {
    pools.push(filterAmbiguous(NUMBER_CHARS, options.excludeAmbiguous));
  }
  if (options.symbols) {
    pools.push(SYMBOL_CHARS);
  }

  return pools.filter((pool) => pool.length > 0);
}

export function generatePassword(options: PasswordOptions): string {
  const pools = getActiveCharacterPools(options);
  if (pools.length === 0) {
    return '';
  }

  const combinedPool = pools.join('');
  const chars: string[] = [];

  // Guarantee at least one character from each enabled pool when length permits
  const guaranteedCount = Math.min(options.length, pools.length);
  for (let i = 0; i < guaranteedCount; i += 1) {
    const pool = pools[i];
    chars.push(pool[secureRandomInt(pool.length)]);
  }

  for (let i = chars.length; i < options.length; i += 1) {
    chars.push(combinedPool[secureRandomInt(combinedPool.length)]);
  }

  return secureShuffle(chars).join('');
}

function formatCrackTime(entropyBits: number): string {
  // Assume 10^10 guesses/second (high-end offline GPU rig)
  const guessesPerSecond = 1e10;
  const totalCombinations = Math.pow(2, entropyBits);
  const averageSeconds = totalCombinations / 2 / guessesPerSecond;

  if (!Number.isFinite(averageSeconds) || averageSeconds > 3.15576e17) {
    return 'Miliaran tahun';
  }
  if (averageSeconds < 1) {
    return 'Kurang dari 1 detik';
  }
  if (averageSeconds < 60) {
    return `${Math.round(averageSeconds)} detik`;
  }
  const minutes = averageSeconds / 60;
  if (minutes < 60) {
    return `${Math.round(minutes)} menit`;
  }
  const hours = minutes / 60;
  if (hours < 24) {
    return `${Math.round(hours)} jam`;
  }
  const days = hours / 24;
  if (days < 365) {
    return `${Math.round(days)} hari`;
  }
  const years = days / 365.25;
  if (years < 1000) {
    return `${Math.round(years)} tahun`;
  }
  if (years < 1_000_000) {
    return `${Math.round(years / 1000)} ribu tahun`;
  }
  if (years < 1_000_000_000) {
    return `${Math.round(years / 1_000_000)} juta tahun`;
  }
  return 'Miliaran tahun';
}

export function analyzeStrength(password: string, options: PasswordOptions): StrengthAnalysis {
  const pools = getActiveCharacterPools(options);
  const poolSize = pools.reduce((sum, p) => sum + p.length, 0);

  if (!password || poolSize === 0) {
    return {
      level: 'weak',
      label: 'Belum Dibuat',
      entropyBits: 0,
      crackTime: '-',
      poolSize: 0,
      score: 0,
    };
  }

  const entropyBits = Math.round(password.length * Math.log2(poolSize));
  const crackTime = formatCrackTime(entropyBits);

  if (entropyBits < 40) {
    return {
      level: 'weak',
      label: 'Lemah',
      entropyBits,
      crackTime,
      poolSize,
      score: 1,
    };
  }
  if (entropyBits < 60) {
    return {
      level: 'fair',
      label: 'Cukup',
      entropyBits,
      crackTime,
      poolSize,
      score: 2,
    };
  }
  if (entropyBits < 80) {
    return {
      level: 'good',
      label: 'Baik',
      entropyBits,
      crackTime,
      poolSize,
      score: 3,
    };
  }
  if (entropyBits < 105) {
    return {
      level: 'strong',
      label: 'Kuat',
      entropyBits,
      crackTime,
      poolSize,
      score: 4,
    };
  }

  return {
    level: 'excellent',
    label: 'Sangat Kuat',
    entropyBits,
    crackTime,
    poolSize,
    score: 5,
  };
}

export type CharCategory = 'uppercase' | 'lowercase' | 'number' | 'symbol';

export function classifyChar(ch: string): CharCategory {
  if (/[A-Z]/.test(ch)) return 'uppercase';
  if (/[a-z]/.test(ch)) return 'lowercase';
  if (/[0-9]/.test(ch)) return 'number';
  return 'symbol';
}
