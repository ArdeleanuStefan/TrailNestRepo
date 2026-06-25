import { Link } from 'react-router-dom';
import { Clock, MapPin, Mountain, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { FavoriteButton } from '@/components/FavoriteButton';
import { WeatherWidget } from '@/components/WeatherWidget';
import { cn } from '@/lib/utils';
import type { Trail } from '@/types';

interface TrailCardProps {
  trail: Trail;
  variant?: 'default' | 'compact' | 'sidebar';
  selected?: boolean;
  onClick?: () => void;
  showWeather?: boolean;
}

export function TrailCard({
  trail,
  variant = 'default',
  selected,
  onClick,
  showWeather,
}: TrailCardProps) {
  const isSidebar = variant === 'sidebar';

  const inner = (
    <>
      {!isSidebar && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={trail.images[0]}
            alt={trail.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-3 right-3">
            <FavoriteButton id={trail.id} type="trail" />
          </div>
          <div className="absolute top-3 left-3">
            <Badge difficulty={trail.difficulty} />
          </div>
        </div>
      )}
      {isSidebar && (
        <div className="w-24 h-24 shrink-0 overflow-hidden rounded-l-2xl">
          <img src={trail.images[0]} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      <div className={cn('p-4 flex-1 min-w-0', variant === 'compact' && 'p-3', isSidebar && 'p-3')}>
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3
            className={cn(
              'font-semibold text-forest-900 dark:text-beige-50 line-clamp-1',
              isSidebar ? 'text-sm' : 'text-lg',
            )}
          >
            {trail.title}
          </h3>
          {!isSidebar && (
            <div className="flex items-center gap-1 shrink-0 text-sm">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{trail.rating}</span>
            </div>
          )}
        </div>
        <p className="flex items-center gap-1 text-xs text-forest-600 dark:text-forest-300 mb-2">
          <MapPin className="w-3 h-3 shrink-0" />
          <span className="truncate">{trail.location}</span>
        </p>
        <div className="flex flex-wrap gap-2 text-xs text-forest-600 dark:text-forest-400">
          <Badge difficulty={trail.difficulty} />
          <Badge crowdLevel={trail.crowdLevel} />
          <span className="flex items-center gap-0.5">
            <Clock className="w-3 h-3" />
            {trail.duration}
          </span>
          {!isSidebar && (
            <>
              <span>{trail.distance}</span>
              <span className="flex items-center gap-0.5">
                <Mountain className="w-3 h-3" />
                {trail.elevation}
              </span>
            </>
          )}
        </div>
        {showWeather && !isSidebar && (
          <div className="mt-3 pt-3 border-t border-forest-100 dark:border-forest-800">
            <WeatherWidget weather={trail.weather} compact />
          </div>
        )}
      </div>
    </>
  );

  const cardClass = cn(
    'group rounded-2xl overflow-hidden bg-white dark:bg-forest-900',
    'shadow-card hover:shadow-card-hover transition-all duration-300',
    !isSidebar && 'hover:-translate-y-1 block',
    isSidebar && 'flex w-full text-left',
    selected && 'ring-2 ring-forest-500',
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cardClass}>
        {inner}
      </button>
    );
  }

  return (
    <Link to={`/trails/${trail.id}`} className={cardClass}>
      {inner}
    </Link>
  );
}
