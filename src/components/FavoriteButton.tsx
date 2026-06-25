import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { t } from '@/lib/i18n';
import { useUserStore } from '@/stores/userStore';
import { useToastStore } from '@/stores/toastStore';

interface FavoriteButtonProps {
  id: string;
  type: 'trail' | 'glamping';
  className?: string;
  size?: 'sm' | 'md';
}

export function FavoriteButton({ id, type, className, size = 'md' }: FavoriteButtonProps) {
  const isTrail = type === 'trail';
  const isFavorite = useUserStore((s) =>
    isTrail ? s.isTrailFavorite(id) : s.isGlampingFavorite(id),
  );
  const toggle = useUserStore((s) =>
    isTrail ? s.toggleFavoriteTrail : s.toggleFavoriteGlamping,
  );
  const addToast = useToastStore((s) => s.addToast);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(id);
    addToast(isFavorite ? t.common.removedFavorites : t.common.addedFavorites, 'success');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isFavorite ? 'Elimină din favorite' : 'Adaugă la favorite'}
      className={cn(
        'rounded-full flex items-center justify-center transition-all duration-200',
        'bg-white/90 dark:bg-forest-900/90 backdrop-blur-sm shadow-md',
        'hover:scale-110 active:scale-95',
        size === 'sm' && 'w-9 h-9',
        size === 'md' && 'w-10 h-10',
        className,
      )}
    >
      <Heart
        className={cn(
          'transition-colors',
          size === 'sm' ? 'w-4 h-4' : 'w-5 h-5',
          isFavorite
            ? 'fill-red-500 text-red-500'
            : 'text-forest-700 dark:text-beige-200',
        )}
      />
    </button>
  );
}
