import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Heart, MapPin, Plus, Share2, Tent, Users } from 'lucide-react';
import { TrailCard } from '@/components/TrailCard';
import { GlampingCard } from '@/components/GlampingCard';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { TrailCardSkeleton } from '@/components/ui/Skeleton';
import { useUserStore } from '@/stores/userStore';
import { useFavoriteGlamping, useFavoriteTrails } from '@/hooks/useFavorites';
import { cn } from '@/lib/utils';
import { useToastStore } from '@/stores/toastStore';
import { t } from '@/lib/i18n';
import type { GroupTrip } from '@/types';

const CALENDAR_DAYS = ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'] as const;

function tripStatusLabel(status: GroupTrip['status']): string {
  return t.tripStatus[status];
}

export function FavoritesPage() {
  const user = useUserStore((s) => s.user);
  const addGroupTrip = useUserStore((s) => s.addGroupTrip);
  const addToast = useToastStore((s) => s.addToast);
  const { trails: savedTrails, loading: trailsLoading } = useFavoriteTrails();
  const { glamping: savedGlamping, loading: glampingLoading } = useFavoriteGlamping();
  const [showInvite, setShowInvite] = useState<string | null>(null);
  const [inviteEmail, setInviteEmail] = useState('');
  const [newTripName, setNewTripName] = useState('');

  const handleCreateTrip = () => {
    if (!newTripName.trim() || savedTrails.length === 0) return;
    addGroupTrip({
      name: newTripName,
      trailId: savedTrails[0].id,
      date: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      participants: [user.name],
      status: 'planning',
    });
    setNewTripName('');
  };

  const handleShareTrip = async (tripName: string, trailTitle: string, date: string) => {
    const text = `Excursie TrailNest: ${tripName}\nTraseu: ${trailTitle}\nData: ${date}\n${window.location.origin}/favorites`;
    try {
      if (navigator.share) {
        await navigator.share({ title: tripName, text });
      } else {
        await navigator.clipboard.writeText(text);
        addToast('Detaliile excursiei au fost copiate', 'success');
      }
    } catch {
      /* user cancelled share */
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="text-display text-3xl sm:text-4xl font-bold text-forest-900 dark:text-beige-50 mb-2">
        {t.favorites.title}
      </h1>
      <p className="text-forest-600 dark:text-forest-400 mb-10">{t.favorites.subtitle}</p>

      <section className="mb-16">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-6 text-forest-900 dark:text-beige-50">
          <Heart className="w-5 h-5 text-red-500" />
          {t.favorites.savedTrails}
        </h2>
        {trailsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: Math.max(user.favorites.trails.length, 1) }).map((_, i) => (
              <TrailCardSkeleton key={i} />
            ))}
          </div>
        ) : savedTrails.length === 0 ? (
          <EmptyState
            icon={MapPin}
            title={t.favorites.noSavedTrails}
            description={t.favorites.noSavedTrailsDesc}
            action={
              <Link to="/map">
                <Button>{t.favorites.browseTrails}</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedTrails.map((tr) => (
              <TrailCard key={tr.id} trail={tr} />
            ))}
          </div>
        )}
      </section>

      <section className="mb-16">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-6 text-forest-900 dark:text-beige-50">
          <Tent className="w-5 h-5" />
          {t.favorites.savedGlamping}
        </h2>
        {glampingLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: Math.max(user.favorites.glamping.length, 1) }).map((_, i) => (
              <TrailCardSkeleton key={i} />
            ))}
          </div>
        ) : savedGlamping.length === 0 ? (
          <EmptyState
            icon={Tent}
            title={t.favorites.noSavedGlamping}
            description={t.favorites.noSavedGlampingDesc}
            action={
              <Link to="/glamping">
                <Button>{t.favorites.exploreGlamping}</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedGlamping.map((g) => (
              <GlampingCard key={g.id} glamping={g} />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold flex items-center gap-2 text-forest-900 dark:text-beige-50">
            <Users className="w-5 h-5" />
            {t.favorites.groupPlanner}
          </h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder={t.favorites.newTripPlaceholder}
              value={newTripName}
              onChange={(e) => setNewTripName(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-forest-200 dark:border-forest-700 bg-white dark:bg-forest-900 text-sm flex-1 sm:w-48"
            />
            <Button onClick={handleCreateTrip} className="shrink-0">
              <Plus className="w-4 h-4" /> {t.common.create}
            </Button>
          </div>
        </div>

        {user.groupTrips.length === 0 ? (
          <EmptyState
            icon={Users}
            title={t.favorites.noGroupTrips}
            description={t.favorites.noGroupTripsDesc}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {user.groupTrips.map((trip) => {
              const trail = savedTrails.find((tr) => tr.id === trip.trailId);
              return (
                <article
                  key={trip.id}
                  className="rounded-2xl bg-white dark:bg-forest-900 shadow-card p-6 animate-fade-in"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg text-forest-900 dark:text-beige-50">
                        {trip.name}
                      </h3>
                      <p className="text-sm text-forest-600 dark:text-forest-400">
                        {trail?.title ?? t.common.trail}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'px-3 py-1 rounded-full text-xs font-medium',
                        trip.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                          : trip.status === 'completed'
                            ? 'bg-forest-100 text-forest-600'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
                      )}
                    >
                      {tripStatusLabel(trip.status)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-forest-600 dark:text-forest-400 mb-4">
                    <Calendar className="w-4 h-4" />
                    {trip.date}
                    {trip.endDate && ` — ${trip.endDate}`}
                  </div>

                  <div className="flex -space-x-2 mb-4">
                    {trip.participants.slice(0, 5).map((p) => (
                      <div
                        key={p}
                        className="w-9 h-9 rounded-full bg-forest-200 dark:bg-forest-700 border-2 border-white dark:border-forest-900 flex items-center justify-center text-xs font-medium"
                        title={p}
                      >
                        {p.charAt(0)}
                      </div>
                    ))}
                    {trip.participants.length > 5 && (
                      <div className="w-9 h-9 rounded-full bg-forest-100 dark:bg-forest-800 border-2 border-white dark:border-forest-900 flex items-center justify-center text-xs">
                        +{trip.participants.length - 5}
                      </div>
                    )}
                  </div>

                  {showInvite === trip.id ? (
                    <div className="flex gap-2">
                      <input
                        type="email"
                        placeholder={t.favorites.inviteEmailPlaceholder}
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-xl border border-forest-200 dark:border-forest-700 text-sm"
                      />
                      <Button size="sm" onClick={() => setShowInvite(null)}>
                        {t.common.send}
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowInvite(trip.id)}
                      >
                        {t.favorites.inviteParticipants}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          handleShareTrip(trip.name, trail?.title ?? t.common.trail, trip.date)
                        }
                      >
                        <Share2 className="w-4 h-4" />
                        {t.favorites.shareDetails}
                      </Button>
                    </div>
                  )}
                </article>
              );
            })}

            <div className="rounded-2xl border-2 border-dashed border-forest-200 dark:border-forest-700 p-6">
              <h3 className="font-medium mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" /> {t.favorites.calendarPreview}
              </h3>
              <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2 text-forest-500">
                {CALENDAR_DAYS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 35 }).map((_, i) => {
                  const day = i - 2;
                  const hasTrip = user.groupTrips.some((gt) => {
                    const d = new Date(gt.date).getDate();
                    return d === day && day > 0 && day <= 31;
                  });
                  return (
                    <div
                      key={i}
                      className={cn(
                        'aspect-square rounded-lg flex items-center justify-center text-xs',
                        day > 0 && day <= 31
                          ? hasTrip
                            ? 'bg-forest-600 text-white font-medium'
                            : 'hover:bg-forest-50 dark:hover:bg-forest-800'
                          : '',
                      )}
                    >
                      {day > 0 && day <= 31 ? day : ''}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
