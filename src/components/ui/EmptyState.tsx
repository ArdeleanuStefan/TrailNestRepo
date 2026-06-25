import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in',
        className,
      )}
    >
      <div className="w-16 h-16 rounded-2xl bg-forest-100 dark:bg-forest-800 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-forest-600 dark:text-forest-300" />
      </div>
      <h3 className="text-lg font-semibold text-forest-900 dark:text-beige-100 mb-2">{title}</h3>
      <p className="text-forest-600 dark:text-forest-300 max-w-sm mb-6">{description}</p>
      {action}
    </div>
  );
}
