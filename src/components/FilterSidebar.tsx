import { X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn, crowdLevelLabel, difficultyLabel } from '@/lib/utils';
import {
  DIFFICULTY_OPTIONS,
  DURATION_OPTIONS,
  DISTANCE_OPTIONS,
  ELEVATION_OPTIONS,
  CROWD_LEVEL_OPTIONS,
  LOCATION_OPTIONS,
} from '@/api';
import { FACILITY_OPTIONS } from '@/api/glamping';
import { useFilterStore, toggleArrayItem, toggleDifficulty } from '@/stores/filterStore';
import { t } from '@/lib/i18n';

interface FilterSidebarProps {
  mode: 'trails' | 'glamping';
  open?: boolean;
  onClose?: () => void;
  className?: string;
}

export function FilterSidebar({ mode, open, onClose, className }: FilterSidebarProps) {
  const { trailFilters, glampingFilters, setTrailFilters, setGlampingFilters, resetTrailFilters, resetGlampingFilters } =
    useFilterStore();

  const isTrails = mode === 'trails';

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={cn(
          'bg-white dark:bg-forest-900 border-r border-forest-100 dark:border-forest-800',
          'p-5 overflow-y-auto',
          'lg:relative lg:translate-x-0 lg:w-72 shrink-0',
          'fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] transition-transform duration-300',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          className,
        )}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-forest-900 dark:text-beige-50">{t.filters.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg hover:bg-forest-100 dark:hover:bg-forest-800"
            aria-label={t.filters.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isTrails ? (
          <div className="space-y-6">
            <FilterSection title={t.filters.difficulty}>
              <div className="flex flex-wrap gap-2">
                {DIFFICULTY_OPTIONS.map((d) => (
                  <FilterChip
                    key={d}
                    label={difficultyLabel(d)}
                    active={trailFilters.difficulty.includes(d)}
                    onClick={() =>
                      setTrailFilters({
                        difficulty: toggleDifficulty(trailFilters.difficulty, d),
                      })
                    }
                  />
                ))}
              </div>
            </FilterSection>
            <FilterSection title={t.filters.duration}>
              <div className="flex flex-wrap gap-2">
                {DURATION_OPTIONS.map((d) => (
                  <FilterChip
                    key={d}
                    label={d}
                    active={trailFilters.duration.includes(d)}
                    onClick={() => {
                      const next = trailFilters.duration.includes(d)
                        ? trailFilters.duration.filter((x) => x !== d)
                        : [...trailFilters.duration, d];
                      setTrailFilters({ duration: next });
                    }}
                  />
                ))}
              </div>
            </FilterSection>
            <FilterSection title={t.filters.geographicZone}>
              <select
                value={trailFilters.location}
                onChange={(e) => setTrailFilters({ location: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950 text-sm"
              >
                <option value="">{t.filters.allZones}</option>
                {LOCATION_OPTIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </FilterSection>
            <FilterSection title={t.filters.distance}>
              <div className="flex flex-wrap gap-2">
                {DISTANCE_OPTIONS.map((d) => (
                  <FilterChip
                    key={d}
                    label={d}
                    active={trailFilters.distance.includes(d)}
                    onClick={() => {
                      const next = trailFilters.distance.includes(d)
                        ? trailFilters.distance.filter((x) => x !== d)
                        : [...trailFilters.distance, d];
                      setTrailFilters({ distance: next });
                    }}
                  />
                ))}
              </div>
            </FilterSection>
            <FilterSection title={t.filters.elevation}>
              <div className="flex flex-wrap gap-2">
                {ELEVATION_OPTIONS.map((e) => (
                  <FilterChip
                    key={e}
                    label={e}
                    active={trailFilters.elevation.includes(e)}
                    onClick={() =>
                      setTrailFilters({
                        elevation: toggleArrayItem(trailFilters.elevation, e),
                      })
                    }
                  />
                ))}
              </div>
            </FilterSection>
            <FilterSection title={t.filters.crowd}>
              <div className="flex flex-wrap gap-2">
                {CROWD_LEVEL_OPTIONS.map((c) => (
                  <FilterChip
                    key={c}
                    label={crowdLevelLabel(c)}
                    active={trailFilters.crowdLevel.includes(c)}
                    onClick={() =>
                      setTrailFilters({
                        crowdLevel: toggleArrayItem(trailFilters.crowdLevel, c),
                      })
                    }
                  />
                ))}
              </div>
            </FilterSection>
            <Button variant="outline" className="w-full" onClick={resetTrailFilters}>
              {t.filters.clearAll}
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <FilterSection title={t.filters.priceRange}>
              <div className="space-y-3">
                <label className="text-sm text-forest-600 dark:text-forest-300">
                  {t.filters.maxPrice}: {glampingFilters.priceMax} lei
                </label>
                <input
                  type="range"
                  min={100}
                  max={1200}
                  step={25}
                  value={glampingFilters.priceMax}
                  onChange={(e) =>
                    setGlampingFilters({ priceMax: Number(e.target.value) })
                  }
                  className="w-full accent-forest-600"
                />
              </div>
            </FilterSection>
            <FilterSection title={t.filters.facilities}>
              <div className="flex flex-wrap gap-2">
                {FACILITY_OPTIONS.map((f) => (
                  <FilterChip
                    key={f}
                    label={f}
                    active={glampingFilters.facilities.includes(f)}
                    onClick={() => {
                      const next = glampingFilters.facilities.includes(f)
                        ? glampingFilters.facilities.filter((x) => x !== f)
                        : [...glampingFilters.facilities, f];
                      setGlampingFilters({ facilities: next });
                    }}
                  />
                ))}
              </div>
            </FilterSection>
            <FilterSection title={t.filters.location}>
              <input
                type="text"
                placeholder={t.filters.locationPlaceholder}
                value={glampingFilters.location}
                onChange={(e) => setGlampingFilters({ location: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950 text-sm"
              />
            </FilterSection>
            <Button variant="outline" className="w-full" onClick={resetGlampingFilters}>
              {t.filters.clearAll}
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-medium text-forest-700 dark:text-forest-300 mb-3">{title}</h3>
      {children}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'px-3 py-1.5 rounded-full text-sm font-medium transition-colors min-h-[36px]',
        active
          ? 'bg-forest-700 text-white dark:bg-forest-500'
          : 'bg-forest-50 text-forest-700 hover:bg-forest-100 dark:bg-forest-800 dark:text-forest-200 dark:hover:bg-forest-700',
      )}
    >
      {label}
    </button>
  );
}
