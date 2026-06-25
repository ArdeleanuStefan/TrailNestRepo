import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToastStore } from '@/stores/toastStore';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

export function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-24 lg:bottom-6 right-4 z-[110] flex flex-col gap-2 max-w-sm"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        return (
          <div
            key={toast.id}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg animate-slide-up',
              'bg-white dark:bg-forest-900 border border-forest-100 dark:border-forest-800',
            )}
          >
            <Icon
              className={cn(
                'w-5 h-5 shrink-0',
                toast.type === 'success' && 'text-emerald-500',
                toast.type === 'error' && 'text-red-500',
                toast.type === 'info' && 'text-forest-500',
              )}
            />
            <p className="text-sm font-medium text-forest-900 dark:text-beige-50 flex-1">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-lg hover:bg-forest-100 dark:hover:bg-forest-800"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
