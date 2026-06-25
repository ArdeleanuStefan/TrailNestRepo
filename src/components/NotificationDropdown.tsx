import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CloudRain, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUserStore } from '@/stores/userStore';
import { t } from '@/lib/i18n';
import type { AppNotification, NotificationType } from '@/types';

const typeIcons: Record<NotificationType, typeof Bell> = {
  weather: CloudRain,
  restriction: AlertTriangle,
  reservation: CheckCircle,
  recommendation: Sparkles,
};

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const notifications = useUserStore((s) => s.user.notifications);
  const markRead = useUserStore((s) => s.markNotificationRead);
  const markAllRead = useUserStore((s) => s.markAllNotificationsRead);
  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="relative p-2.5 rounded-xl hover:bg-forest-100 dark:hover:bg-forest-800 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
        aria-label={t.nav.notifications}
      >
        <Bell className="w-5 h-5 text-forest-700 dark:text-beige-200" />
        {unread > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-forest-950" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 max-h-[70vh] overflow-hidden rounded-2xl bg-white dark:bg-forest-900 shadow-xl border border-forest-100 dark:border-forest-800 z-50 animate-scale-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-forest-100 dark:border-forest-800">
            <h3 className="font-semibold text-forest-900 dark:text-beige-50">{t.notifications.title}</h3>
            {unread > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs text-forest-600 dark:text-forest-400 hover:underline"
              >
                {t.notifications.markAllRead}
              </button>
            )}
          </div>
          <div className="overflow-y-auto max-h-80">
            {notifications.length === 0 ? (
              <p className="p-6 text-center text-sm text-forest-500">{t.notifications.empty}</p>
            ) : (
              notifications.map((n) => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  onRead={() => markRead(n.id)}
                />
              ))
            )}
          </div>
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-center text-sm font-medium text-forest-600 dark:text-forest-400 border-t border-forest-100 dark:border-forest-800 hover:bg-forest-50 dark:hover:bg-forest-800"
          >
            {t.notifications.settings}
          </Link>
        </div>
      )}
    </div>
  );
}

function NotificationItem({
  notification,
  onRead,
}: {
  notification: AppNotification;
  onRead: () => void;
}) {
  const Icon = typeIcons[notification.type];

  return (
    <button
      type="button"
      onClick={onRead}
      className={cn(
        'w-full flex gap-3 px-4 py-3 text-left hover:bg-forest-50 dark:hover:bg-forest-800/50 transition-colors',
        !notification.read && 'bg-forest-50/50 dark:bg-forest-800/30',
      )}
    >
      <div className="w-10 h-10 rounded-xl bg-forest-100 dark:bg-forest-800 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-forest-600 dark:text-forest-300" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm text-forest-900 dark:text-beige-50 line-clamp-1">
          {notification.title}
        </p>
        <p className="text-xs text-forest-600 dark:text-forest-400 line-clamp-2 mt-0.5">
          {notification.message}
        </p>
        <time className="text-xs text-forest-400 mt-1 block">
          {new Date(notification.date).toLocaleDateString('ro-RO')}
        </time>
      </div>
      {!notification.read && (
        <span className="w-2 h-2 rounded-full bg-forest-500 shrink-0 mt-2" />
      )}
    </button>
  );
}
