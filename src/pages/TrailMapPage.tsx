import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, LayoutGrid, List, Mountain } from 'lucide-react';
import { TrailCard } from '@/components/TrailCard';
import { FilterSidebar } from '@/components/FilterSidebar';
import { SearchBar } from '@/components/SearchBar';
import { TrailCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { trailsApi } from '@/api';
import { useFilterStore } from '@/stores/filterStore';
import { cn } from '@/lib/utils';
import { t } from '@/lib/i18n';
import type { Trail } from '@/types';

export function TrailMapPage() {
  const [trails, setTrails] = useState<Trail[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const { trailFilters, setTrailFilters } = useFilterStore();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const search = searchParams.get('search') ?? '';
    if (search) setTrailFilters({ search });
  }, [searchParams, setTrailFilters]);

  useEffect(() => {
    setLoading(true);
    trailsApi.getAll(trailFilters).then((data) => {
      setTrails(data);
      setLoading(false);
    });
  }, [trailFilters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-display text-3xl sm:text-4xl font-bold text-forest-900 dark:text-beige-50 mb-2">
          {t.nav.map}
        </h1>
        <p className="text-forest-600 dark:text-forest-400 mb-6">
          {t.map.subtitle}
        </p>
        <SearchBar placeholder={t.search.placeholder} className="max-w-xl" />
      </div>

      <div className="flex gap-8">
        <FilterSidebar
          mode="trails"
          open={filtersOpen}
          onClose={() => setFiltersOpen(false)}
          className="hidden lg:block"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6 gap-4">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-forest-100 dark:bg-forest-800 font-medium min-h-[44px]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              {t.filters.title}
            </button>
            <p className="text-sm text-forest-600 dark:text-forest-400">
              {t.map.trailsCount(trails.length)}
            </p>
            <div className="flex gap-1 p-1 rounded-xl bg-forest-100 dark:bg-forest-800">
              <button
                type="button"
                onClick={() => setLayout('grid')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  layout === 'grid' && 'bg-white dark:bg-forest-900 shadow-sm',
                )}
                aria-label={t.glamping.gridView}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLayout('list')}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  layout === 'list' && 'bg-white dark:bg-forest-900 shadow-sm',
                )}
                aria-label={t.glamping.listView}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <TrailCardSkeleton key={i} />
              ))}
            </div>
          ) : trails.length === 0 ? (
            <EmptyState
                icon={Mountain}
              title={t.map.noTrails}
              description={t.map.noTrailsDesc}
            />
          ) : (
            <div
              className={cn(
                'grid gap-6',
                layout === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1',
              )}
            >
              {trails.map((trail) => (
                <TrailCard key={trail.id} trail={trail} showWeather />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
