export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export type StrengthLevel = 'weak' | 'fair' | 'good' | 'strong' | 'excellent';

export interface StrengthAnalysis {
  level: StrengthLevel;
  label: string;
  entropyBits: number;
  crackTime: string;
  poolSize: number;
  score: number; // 1 to 5
}

export interface PasswordHistoryItem {
  id: string;
  value: string;
  createdAt: string;
  entropyBits: number;
  strengthLabel: string;
  length: number;
}
