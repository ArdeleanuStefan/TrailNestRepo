import type { Glamping, GlampingFilters } from '@/types';
import { glampingLocations as mockGlamping, getGlampingById as getMockGlampingById } from '@/data/mockGlamping';

const API = '/api/glampings';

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

function filterGlamping(all: Glamping[], filters: Partial<GlampingFilters>): Glamping[] {
  return all.filter((g) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !g.name.toLowerCase().includes(q) &&
        !g.location.toLowerCase().includes(q) &&
        !g.region.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    if (filters.priceMin != null && g.price < filters.priceMin) return false;
    if (filters.priceMax != null && g.price > filters.priceMax) return false;
    if (filters.location) {
      const loc = filters.location.toLowerCase();
      if (
        !g.location.toLowerCase().includes(loc) &&
        !g.region.toLowerCase().includes(loc)
      ) {
        return false;
      }
    }
    if (filters.facilities?.length) {
      const hasAll = filters.facilities.every((f) =>
        g.amenities.some((a) => a.toLowerCase().includes(f.toLowerCase())),
      );
      if (!hasAll) return false;
    }
    return true;
  });
}

export const glampingApi = {
  async getAll(filters?: Partial<GlampingFilters>): Promise<Glamping[]> {
    const data = await fetchFromApi<Glamping[]>(API);
    const items = data ?? mockGlamping;
    return filterGlamping(items, filters ?? {});
  },

  async getById(id: string): Promise<Glamping | null> {
    const data = await fetchFromApi<Glamping>(`${API}/${id}`);
    if (data) return data;
    return getMockGlampingById(id) ?? null;
  },

  async getByIds(ids: string[]): Promise<Glamping[]> {
    const unique = [...new Set(ids)];
    const results = await Promise.all(unique.map((id) => this.getById(id)));
    return results.filter((item): item is Glamping => item !== null);
  },

  async getNearbyTrail(trailId: string): Promise<Glamping[]> {
    const data = await fetchFromApi<Glamping[]>(`${API}?trailId=${trailId}`);
    if (data && data.length > 0) return data;
    return mockGlamping.filter((g) => g.nearbyTrails.includes(trailId));
  },
};

export const FACILITY_OPTIONS = [
  'Wi-Fi',
  'Ciubăr',
  'Bucătărie',
  'Foc de tabără',
  'Vedere munte',
  'Saună',
  'Eco',
  'Barcă',
];
