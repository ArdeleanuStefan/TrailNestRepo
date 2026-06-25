import { create } from 'zustand';
import type { TrailFilters, GlampingFilters, Difficulty } from '@/types';

interface FilterState {
  trailFilters: TrailFilters;
  glampingFilters: GlampingFilters;
  setTrailFilters: (filters: Partial<TrailFilters>) => void;
  resetTrailFilters: () => void;
  setGlampingFilters: (filters: Partial<GlampingFilters>) => void;
  resetGlampingFilters: () => void;
}

const defaultTrailFilters: TrailFilters = {
  difficulty: [],
  duration: [],
  distance: [],
  elevation: [],
  crowdLevel: [],
  location: '',
  search: '',
};

const defaultGlampingFilters: GlampingFilters = {
  priceMin: 0,
  priceMax: 1200,
  facilities: [],
  location: '',
  search: '',
};

export const useFilterStore = create<FilterState>((set) => ({
  trailFilters: defaultTrailFilters,
  glampingFilters: defaultGlampingFilters,

  setTrailFilters: (filters) =>
    set((state) => ({ trailFilters: { ...state.trailFilters, ...filters } })),

  resetTrailFilters: () => set({ trailFilters: defaultTrailFilters }),

  setGlampingFilters: (filters) =>
    set((state) => ({ glampingFilters: { ...state.glampingFilters, ...filters } })),

  resetGlampingFilters: () => set({ glampingFilters: defaultGlampingFilters }),
}));

export function toggleArrayItem<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];
}

export function toggleDifficulty(current: Difficulty[], d: Difficulty): Difficulty[] {
  return toggleArrayItem(current, d);
}
