import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { CrowdLevel, Difficulty } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ro-RO', {
    style: 'currency',
    currency: 'RON',
    maximumFractionDigits: 0,
  }).format(price);
}

export function difficultyColor(difficulty: Difficulty): string {
  const map: Record<Difficulty, string> = {
    easy: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
    moderate: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    hard: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
    expert: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
  };
  return map[difficulty];
}

export function difficultyLabel(difficulty: Difficulty): string {
  const map: Record<Difficulty, string> = {
    easy: 'Ușor',
    moderate: 'Mediu',
    hard: 'Dificil',
    expert: 'Expert',
  };
  return map[difficulty];
}

export function crowdLevelLabel(level: CrowdLevel): string {
  const map: Record<CrowdLevel, string> = {
    low: 'Scăzut',
    moderate: 'Mediu',
    high: 'Ridicat',
  };
  return map[level];
}

export function crowdLevelBadgeLabel(level: CrowdLevel): string {
  const map: Record<CrowdLevel, string> = {
    low: 'Puțin aglomerat',
    moderate: 'Aglomerare medie',
    high: 'Foarte aglomerat',
  };
  return map[level];
}

export function crowdLevelColor(level: CrowdLevel): string {
  const map: Record<CrowdLevel, string> = {
    low: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
    moderate: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    high: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
  };
  return map[level];
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
