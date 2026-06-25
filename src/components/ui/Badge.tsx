import { cn, crowdLevelBadgeLabel, crowdLevelColor, difficultyColor, difficultyLabel } from '@/lib/utils';
import type { CrowdLevel, Difficulty } from '@/types';

interface BadgeProps {
  difficulty?: Difficulty;
  crowdLevel?: CrowdLevel;
  children?: React.ReactNode;
  className?: string;
}

export function Badge({ difficulty, crowdLevel, children, className }: BadgeProps) {
  if (difficulty) {
    return (
      <span
        className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
          difficultyColor(difficulty),
          className,
        )}
      >
        {difficultyLabel(difficulty)}
      </span>
    );
  }
  if (crowdLevel) {
    return (
      <span
        className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
          crowdLevelColor(crowdLevel),
          className,
        )}
      >
        {crowdLevelBadgeLabel(crowdLevel)}
      </span>
    );
  }
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-forest-100 text-forest-700 dark:bg-forest-800 dark:text-forest-200',
        className,
      )}
    >
      {children}
    </span>
  );
}
