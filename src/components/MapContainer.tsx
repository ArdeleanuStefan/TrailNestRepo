import { useMemo } from 'react';
import { MapPin, Plus, Minus, Locate } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Trail, Coordinates } from '@/types';

interface MapContainerProps {
  trails: Trail[];
  selectedId?: string;
  onSelectTrail?: (trail: Trail) => void;
  className?: string;
}

/** Proiecție simplificată pentru teritoriul României (lat ~43.5–48.5, lng ~20–30) */
function coordsToPercent(coords: Coordinates): { x: number; y: number } {
  const x = ((coords.lng - 20) / 10) * 100;
  const y = ((48.5 - coords.lat) / 5) * 100;
  return {
    x: Math.min(95, Math.max(5, x)),
    y: Math.min(90, Math.max(10, y)),
  };
}

export function MapContainer({
  trails,
  selectedId,
  onSelectTrail,
  className,
}: MapContainerProps) {
  const markers = useMemo(
    () =>
      trails.map((trail) => ({
        trail,
        pos: coordsToPercent(trail.coordinates),
      })),
    [trails],
  );

  return (
    <div
      className={cn(
        'relative rounded-2xl overflow-hidden bg-forest-800 min-h-[400px] lg:min-h-full',
        className,
      )}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-90"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/30 via-transparent to-forest-950/50" />

      <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {markers.map(({ trail, pos }) => {
        const selected = trail.id === selectedId;
        return (
          <button
            key={trail.id}
            type="button"
            onClick={() => onSelectTrail?.(trail)}
            className={cn(
              'absolute transform -translate-x-1/2 -translate-y-full transition-all duration-200 z-10',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full',
              selected && 'z-20 scale-110',
            )}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            aria-label={`Select ${trail.title}`}
          >
            <div
              className={cn(
                'flex flex-col items-center',
                selected ? 'animate-scale-in' : '',
              )}
            >
              <MapPin
                className={cn(
                  'w-8 h-8 drop-shadow-lg transition-colors',
                  selected
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-forest-300 fill-forest-700 hover:text-amber-300 hover:fill-amber-300',
                )}
              />
              {selected && (
                <span className="mt-1 px-2 py-0.5 rounded-md bg-white/95 text-xs font-medium text-forest-900 whitespace-nowrap shadow-lg">
                  {trail.title}
                </span>
              )}
            </div>
          </button>
        );
      })}

      <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-20">
        <MapControlButton icon={Plus} label="Mărește" />
        <MapControlButton icon={Minus} label="Micșorează" />
        <MapControlButton icon={Locate} label="Locația mea" />
      </div>

      <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-white/90 dark:bg-forest-900/90 text-xs font-medium text-forest-800 dark:text-beige-100 shadow-md">
        {trails.length} trasee pe hartă
      </div>
    </div>
  );
}

function MapControlButton({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="w-10 h-10 rounded-xl bg-white/95 dark:bg-forest-900/95 shadow-md flex items-center justify-center hover:bg-beige-50 dark:hover:bg-forest-800 transition-colors"
    >
      <Icon className="w-5 h-5 text-forest-700 dark:text-beige-200" />
    </button>
  );
}
