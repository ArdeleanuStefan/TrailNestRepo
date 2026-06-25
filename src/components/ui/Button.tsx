import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:pointer-events-none',
        'active:scale-[0.98]',
        variant === 'primary' &&
          'bg-forest-700 text-white hover:bg-forest-800 shadow-md hover:shadow-lg dark:bg-forest-500 dark:hover:bg-forest-400',
        variant === 'secondary' &&
          'bg-beige-200 text-forest-800 hover:bg-beige-300 dark:bg-forest-800 dark:text-beige-100 dark:hover:bg-forest-700',
        variant === 'ghost' &&
          'text-forest-700 hover:bg-forest-100 dark:text-beige-200 dark:hover:bg-forest-800',
        variant === 'outline' &&
          'border-2 border-forest-300 text-forest-700 hover:bg-forest-50 dark:border-forest-600 dark:text-beige-100 dark:hover:bg-forest-900',
        size === 'sm' && 'px-3 py-2 text-sm min-h-[40px]',
        size === 'md' && 'px-5 py-2.5 text-sm min-h-[44px]',
        size === 'lg' && 'px-7 py-3.5 text-base min-h-[52px]',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
