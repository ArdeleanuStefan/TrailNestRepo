import type { Trail, TrailFilters } from '@/types';
import { trails as mockTrails, getTrailById as getMockTrailById } from '@/data/mockTrails';

const API = '/api/trails';

async function fetchFromApi<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function parseDurationMinutes(duration: string): number {
  const hours = duration.match(/(\d+)\s*h/);
  const minutes = duration.match(/(\d+)\s*m/);
  return (hours ? parseInt(hours[1], 10) * 60 : 0) + (minutes ? parseInt(minutes[1], 10) : 0);
}

function parseDistanceKm(distance: string): number {
  return parseFloat(distance.replace(/[^\d.]/g, '')) || 0;
}

function matchesDuration(minutes: number, option: string): boolean {
  switch (option) {
    case 'Sub 2h':
      return minutes < 120;
    case '2–4h':
      return minutes >= 120 && minutes < 240;
    case '4–6h':
      return minutes >= 240 && minutes < 360;
    case '6h+':
      return minutes >= 360;
    default:
      return true;
  }
}

function matchesDistance(km: number, option: string): boolean {
  switch (option) {
    case 'Sub 5 km':
      return km < 5;
    case '5–10 km':
      return km >= 5 && km < 10;
    case '10–15 km':
      return km >= 10 && km < 15;
    case '15+ km':
      return km >= 15;
    default:
      return true;
  }
}

function matchesElevation(meters: number, option: string): boolean {
  switch (option) {
    case 'Sub 300 m':
      return meters < 300;
    case '300–700 m':
      return meters >= 300 && meters <= 700;
    case '700–1000 m':
      return meters > 700 && meters <= 1000;
    case 'Peste 1000 m':
      return meters > 1000;
    default:
      return true;
  }
}

function filterTrails(all: Trail[], filters: Partial<TrailFilters>): Trail[] {
  return all.filter((trail) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const match =
        trail.title.toLowerCase().includes(q) ||
        trail.location.toLowerCase().includes(q) ||
        trail.region.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (filters.difficulty?.length && !filters.difficulty.includes(trail.difficulty)) {
      return false;
    }
    if (filters.location) {
      const loc = filters.location.toLowerCase();
      if (
        !trail.location.toLowerCase().includes(loc) &&
        !trail.region.toLowerCase().includes(loc)
      ) {
        return false;
      }
    }
    if (filters.duration?.length) {
      const mins = parseDurationMinutes(trail.duration);
      if (!filters.duration.some((opt) => matchesDuration(mins, opt))) return false;
    }
    if (filters.distance?.length) {
      const km = parseDistanceKm(trail.distance);
      if (!filters.distance.some((opt) => matchesDistance(km, opt))) return false;
    }
    if (filters.elevation?.length) {
      if (!filters.elevation.some((opt) => matchesElevation(trail.elevationGainM, opt))) {
        return false;
      }
    }
    if (filters.crowdLevel?.length && !filters.crowdLevel.includes(trail.crowdLevel)) {
      return false;
    }
    return true;
  });
}

export const trailsApi = {
  async getAll(filters?: Partial<TrailFilters>): Promise<Trail[]> {
    const data = await fetchFromApi<Trail[]>(API);
    const trails = data ?? mockTrails;
    return filterTrails(trails, filters ?? {});
  },

  async getById(id: string): Promise<Trail | null> {
    const data = await fetchFromApi<Trail>(`${API}/${id}`);
    if (data) return data;
    return getMockTrailById(id) ?? null;
  },

  async getByIds(ids: string[]): Promise<Trail[]> {
    const unique = [...new Set(ids)];
    const results = await Promise.all(unique.map((id) => this.getById(id)));
    return results.filter((trail): trail is Trail => trail !== null);
  },

  async search(query: string): Promise<Trail[]> {
    const all = await this.getAll({ search: query });
    return all.slice(0, 6);
  },

  async getSuggestions(query: string): Promise<string[]> {
    const all = await this.getAll();
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const suggestions = new Set<string>();
    all.forEach((t) => {
      if (t.title.toLowerCase().includes(q)) suggestions.add(t.title);
      if (t.location.toLowerCase().includes(q)) suggestions.add(t.location);
      if (t.region.toLowerCase().includes(q)) suggestions.add(t.region);
    });
    return Array.from(suggestions).slice(0, 5);
  },
};

export const DIFFICULTY_OPTIONS = ['easy', 'moderate', 'hard', 'expert'] as const;
export const DURATION_OPTIONS = ['Sub 2h', '2–4h', '4–6h', '6h+'];
export const DISTANCE_OPTIONS = ['Sub 5 km', '5–10 km', '10–15 km', '15+ km'];
export const ELEVATION_OPTIONS = ['Sub 300 m', '300–700 m', '700–1000 m', 'Peste 1000 m'];
export const CROWD_LEVEL_OPTIONS = ['low', 'moderate', 'high'] as const;
export const LOCATION_OPTIONS = [
  'Bucegi',
  'Apuseni',
  'Piatra Craiului',
  'Ceahlău',
  'Retezat',
  'Delta Dunării',
];
