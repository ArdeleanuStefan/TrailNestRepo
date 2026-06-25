import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { FavoriteButton } from '@/components/FavoriteButton';
import { Button } from '@/components/ui/Button';
import { formatPrice, cn } from '@/lib/utils';
import { t } from '@/lib/i18n';
import type { Glamping } from '@/types';

interface GlampingCardProps {
  glamping: Glamping;
  onReserve?: (glamping: Glamping) => void;
  layout?: 'grid' | 'list';
}

export function GlampingCard({ glamping, onReserve, layout = 'grid' }: GlampingCardProps) {
  const isList = layout === 'list';

  return (
    <article
      className={cn(
        'group relative rounded-2xl overflow-hidden bg-white dark:bg-forest-900 shadow-card',
        'hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1',
        isList && 'flex flex-col sm:flex-row',
      )}
    >
      <Link
        to={`/glamping/${glamping.id}`}
        className={cn('relative overflow-hidden block', isList ? 'sm:w-72 shrink-0' : 'aspect-[4/3]')}
      >
        <img
          src={glamping.images[0]}
          alt={glamping.name}
          className={cn(
            'w-full object-cover transition-transform duration-500 group-hover:scale-105',
            isList ? 'h-full min-h-[200px] sm:min-h-0 sm:h-full' : 'h-full w-full',
          )}
          loading="lazy"
        />
        <div className="absolute top-3 right-3 z-10">
          <FavoriteButton id={glamping.id} type="glamping" />
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <Link to={`/glamping/${glamping.id}`} className="block">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-semibold text-forest-900 dark:text-beige-50 group-hover:text-forest-700">
              {glamping.name}
            </h3>
            <div className="flex items-center gap-1 text-sm shrink-0">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{glamping.rating}</span>
            </div>
          </div>
        </Link>
        <p className="flex items-center gap-1 text-sm text-forest-600 dark:text-forest-300 mb-3">
          <MapPin className="w-4 h-4" />
          {glamping.location}
        </p>
        <p className="text-sm text-forest-600 dark:text-forest-400 line-clamp-2 mb-4 flex-1">
          {glamping.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {glamping.amenities.slice(0, 4).map((a) => (
            <span
              key={a}
              className="text-xs px-2 py-1 rounded-lg bg-forest-50 dark:bg-forest-800 text-forest-700 dark:text-forest-200"
            >
              {a}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 mt-auto flex-wrap">
          <div>
            <span className="text-2xl font-bold text-forest-800 dark:text-beige-100">
              {formatPrice(glamping.price)}
            </span>
            <span className="text-sm text-forest-500 dark:text-forest-400">{t.common.perNight}</span>
          </div>
          <div className="flex gap-2">
            <Link to={`/glamping/${glamping.id}`}>
              <Button variant="outline" size="sm">
                {t.common.details}
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                onReserve?.(glamping);
              }}
            >
              {t.common.reserve}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
