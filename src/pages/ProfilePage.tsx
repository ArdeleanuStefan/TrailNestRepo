import { useState } from 'react';
import { Bell, MapPin, Settings, Tent } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TrailCard } from '@/components/TrailCard';
import { TrailCardSkeleton } from '@/components/ui/Skeleton';
import { useUserStore } from '@/stores/userStore';
import { useFavoriteTrails } from '@/hooks/useFavorites';
import { formatPrice } from '@/lib/utils';
import { t } from '@/lib/i18n';
import type { Reservation } from '@/types';

function reservationStatusLabel(status: Reservation['status']): string {
  return t.reservationStatus[status];
}

export function ProfilePage() {
  const { user, updateProfile, updatePreferences } = useUserStore();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [age, setAge] = useState(user.age);
  const [bio, setBio] = useState(user.bio);
  const [location, setLocation] = useState(user.location);

  const { trails: savedTrails, loading: trailsLoading } = useFavoriteTrails();

  const handleSave = () => {
    updateProfile({ name, age, bio, location });
    setEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="rounded-2xl bg-white dark:bg-forest-900 shadow-card p-6 text-center animate-fade-in">
            {editing ? (
              <div className="space-y-3 text-left">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700"
                  placeholder={t.common.name}
                />
                <input
                  type="number"
                  min={16}
                  max={99}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700"
                  placeholder="Vârstă"
                />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700"
                  placeholder={t.common.location}
                />
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 resize-none"
                  placeholder={t.common.bio}
                />
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={handleSave}>
                    {t.common.save}
                  </Button>
                  <Button variant="ghost" onClick={() => setEditing(false)}>
                    {t.common.cancel}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-xl font-bold text-forest-900 dark:text-beige-50">{user.name}</h1>
                <p className="text-sm text-forest-500 dark:text-forest-400 mt-0.5">
                  {t.profile.yearsOld(user.age)}
                </p>
                <p className="flex items-center justify-center gap-1 text-sm text-forest-600 dark:text-forest-400 mt-1">
                  <MapPin className="w-4 h-4" />
                  {user.location}
                </p>
                <p className="text-sm text-forest-600 dark:text-forest-300 mt-3 text-left leading-relaxed">
                  {user.bio}
                </p>
                <Button variant="outline" className="mt-4 w-full" onClick={() => setEditing(true)}>
                  {t.profile.editProfile}
                </Button>
              </>
            )}
          </div>

          <div className="rounded-2xl bg-white dark:bg-forest-900 shadow-card p-6 mt-6">
            <h2 className="font-semibold flex items-center gap-2 mb-4 text-forest-900 dark:text-beige-50">
              <Settings className="w-5 h-5" />
              {t.profile.notificationSettings}
            </h2>
            <div className="space-y-4">
              {[
                { key: 'emailNotifications' as const, label: t.profile.emailNotifications },
                { key: 'pushNotifications' as const, label: t.profile.pushNotifications },
                { key: 'weatherAlerts' as const, label: t.profile.weatherAlerts },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-forest-700 dark:text-forest-200">{label}</span>
                  <input
                    type="checkbox"
                    checked={user.preferences[key]}
                    onChange={(e) => updatePreferences({ [key]: e.target.checked })}
                    className="w-5 h-5 rounded accent-forest-600"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-4 text-forest-900 dark:text-beige-50">
              {t.profile.savedTrails}
            </h2>
            {trailsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Array.from({ length: Math.max(user.favorites.trails.length, 1) }).map((_, i) => (
                  <TrailCardSkeleton key={i} />
                ))}
              </div>
            ) : savedTrails.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedTrails.map((tr) => (
                  <TrailCard key={tr.id} trail={tr} variant="compact" />
                ))}
              </div>
            ) : (
              <p className="text-forest-500 text-sm">{t.profile.noSavedTrails}</p>
            )}
          </section>

          <section>
            <h2 className="text-xl font-semibold flex items-center gap-2 mb-4 text-forest-900 dark:text-beige-50">
              <Tent className="w-5 h-5" />
              {t.profile.reservations}
            </h2>
            {user.reservations.length === 0 ? (
              <p className="text-forest-500 text-sm">{t.profile.noReservations}</p>
            ) : (
              <div className="space-y-3">
                {user.reservations.map((res) => (
                  <div
                    key={res.id}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-forest-900 shadow-card"
                  >
                    <div>
                      <p className="font-medium text-forest-900 dark:text-beige-50">
                        {res.glampingName}
                      </p>
                      <p className="text-sm text-forest-600 dark:text-forest-400">
                        {res.checkIn} — {res.checkOut} · {res.guests}{' '}
                        {res.guests === 1 ? t.common.guest : t.common.guests}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatPrice(res.total)}</p>
                      <span
                        className={`text-xs font-medium ${
                          res.status === 'confirmed'
                            ? 'text-emerald-600'
                            : 'text-amber-600'
                        }`}
                      >
                        {reservationStatusLabel(res.status)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-xl font-semibold flex items-center gap-2 mb-4 text-forest-900 dark:text-beige-50">
              <Bell className="w-5 h-5" />
              {t.profile.recentNotifications}
            </h2>
            <div className="space-y-2">
              {user.notifications.slice(0, 4).map((n) => (
                <div
                  key={n.id}
                  className={`p-4 rounded-xl border ${
                    n.read
                      ? 'border-forest-100 dark:border-forest-800 bg-white/50 dark:bg-forest-900/50'
                      : 'border-forest-200 dark:border-forest-700 bg-forest-50 dark:bg-forest-900'
                  }`}
                >
                  <p className="font-medium text-sm text-forest-900 dark:text-beige-50">
                    {n.title}
                  </p>
                  <p className="text-xs text-forest-600 dark:text-forest-400 mt-1">
                    {n.message}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
