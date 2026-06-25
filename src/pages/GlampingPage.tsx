import { useEffect, useState } from 'react';
import { SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { GlampingCard } from '@/components/GlampingCard';
import { FilterSidebar } from '@/components/FilterSidebar';
import { BookingModal } from '@/components/BookingModal';
import { SearchBar } from '@/components/SearchBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { TrailCardSkeleton } from '@/components/ui/Skeleton';
import { glampingApi } from '@/api';
import { useFilterStore } from '@/stores/filterStore';
import { cn } from '@/lib/utils';
import { Tent } from 'lucide-react';
import { t } from '@/lib/i18n';
import type { Glamping } from '@/types';

export function GlampingPage() {
  const [locations, setLocations] = useState<Glamping[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [bookingTarget, setBookingTarget] = useState<Glamping | null>(null);
  const { glampingFilters } = useFilterStore();

  useEffect(() => {
    setLoading(true);
    glampingApi.getAll(glampingFilters).then((data) => {
      setLocations(data);
      setLoading(false);
    });
  }, [glampingFilters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-display text-3xl sm:text-4xl font-bold text-forest-900 dark:text-beige-50 mb-2">
          {t.glamping.title}
        </h1>
        <p className="text-forest-600 dark:text-forest-400 mb-6">
          {t.glamping.subtitle}
        </p>
        <SearchBar placeholder={t.search.glampingPlaceholder} className="max-w-xl" />
      </div>

      <div className="flex gap-8">
        <FilterSidebar
          mode="glamping"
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
              {t.glamping.locationsCount(locations.length)}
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
          ) : locations.length === 0 ? (
            <EmptyState
              icon={Tent}
              title={t.glamping.noLocations}
              description={t.glamping.noLocationsDesc}
            />
          ) : (
            <div
              className={cn(
                'grid gap-6',
                layout === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1',
              )}
            >
              {locations.map((g) => (
                <GlampingCard
                  key={g.id}
                  glamping={g}
                  layout={layout}
                  onReserve={setBookingTarget}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <BookingModal glamping={bookingTarget} onClose={() => setBookingTarget(null)} />
    </div>
  );
}
