import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Mountain, Sun, Moon, Footprints, Tent, Heart, User, LogIn, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { t } from '@/lib/i18n';
import { useThemeStore } from '@/stores/themeStore';
import { useAuthStore } from '@/stores/authStore';
import { NotificationDropdown } from '@/components/NotificationDropdown';

const navLinks = [
  { to: '/', label: t.nav.home, icon: Mountain },
  { to: '/map', label: t.nav.map, icon: Footprints },
  { to: '/glamping', label: t.nav.glamping, icon: Tent },
  { to: '/favorites', label: t.nav.trips, icon: Heart },
  { to: '/profile', label: t.nav.profile, icon: User },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useThemeStore();
  const { isAuthenticated, user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = isAuthenticated && user !== null;

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-forest-950/80 backdrop-blur-lg border-b border-forest-100 dark:border-forest-800 shadow-nav">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-forest-700 flex items-center justify-center group-hover:bg-forest-600 transition-colors">
                <Mountain className="w-5 h-5 text-beige-50" />
              </div>
              <span className="text-display text-xl font-semibold text-forest-900 dark:text-beige-50">
                TrailNest
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-forest-100 text-forest-800 dark:bg-forest-800 dark:text-beige-100'
                        : 'text-forest-600 hover:bg-forest-50 dark:text-forest-300 dark:hover:bg-forest-900',
                    )
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <NotificationDropdown />
              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-forest-600 hover:bg-forest-50 dark:text-forest-300 dark:hover:bg-forest-900 min-h-[44px]"
                  title={t.nav.logout}
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.nav.logout}</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-forest-600 hover:bg-forest-50 dark:text-forest-300 dark:hover:bg-forest-900 min-h-[44px]"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.nav.auth}</span>
                </Link>
              )}
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-xl hover:bg-forest-100 dark:hover:bg-forest-800 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={t.nav.theme}
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-forest-700" />
                ) : (
                  <Sun className="w-5 h-5 text-beige-200" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2.5 rounded-xl hover:bg-forest-100 dark:hover:bg-forest-800 min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={t.nav.menu}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>

        {mobileOpen && (
          <div className="lg:hidden border-t border-forest-100 dark:border-forest-800 bg-white dark:bg-forest-950 animate-fade-in">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium min-h-[48px]',
                    location.pathname === to
                      ? 'bg-forest-100 text-forest-800 dark:bg-forest-800'
                      : 'text-forest-700 dark:text-forest-200',
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </Link>
              ))}
              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-base font-medium min-h-[48px] text-forest-700 dark:text-forest-200"
                >
                  <LogOut className="w-5 h-5" />
                  {t.nav.logout}
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium min-h-[48px] text-forest-700 dark:text-forest-200"
                >
                  <LogIn className="w-5 h-5" />
                  {t.nav.auth}
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-forest-950/95 backdrop-blur-lg border-t border-forest-100 dark:border-forest-800 safe-area-pb"
        aria-label="Navigare mobilă"
      >
        <div className="flex items-center justify-around px-2 py-2">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl min-w-[56px] min-h-[52px] justify-center transition-colors',
                  active
                    ? 'text-forest-700 dark:text-forest-300'
                    : 'text-forest-400 dark:text-forest-500',
                )}
              >
                <Icon className={cn('w-6 h-6', active && 'stroke-[2.5]')} />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
