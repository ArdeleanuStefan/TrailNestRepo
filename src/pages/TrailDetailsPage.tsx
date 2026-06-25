import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Mountain,
  Route,
  Share2,
  Star,
  ChevronLeft,
} from 'lucide-react';
import { trailsApi } from '@/api';
import { glampingApi } from '@/api/glamping';
import { Badge } from '@/components/ui/Badge';
import { FavoriteButton } from '@/components/FavoriteButton';
import { ReviewCard } from '@/components/ReviewCard';
import { WeatherWidget } from '@/components/WeatherWidget';
import { GlampingCard } from '@/components/GlampingCard';
import { TrailCardSkeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { useToastStore } from '@/stores/toastStore';
import type { Trail, Glamping } from '@/types';

export function TrailDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [trail, setTrail] = useState<Trail | null>(null);
  const [nearbyGlamping, setNearbyGlamping] = useState<Glamping[]>([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const addToast = useToastStore((s) => s.addToast);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([trailsApi.getById(id), glampingApi.getNearbyTrail(id)]).then(
      ([t, g]) => {
        setTrail(t);
        setNearbyGlamping(g);
        setLoading(false);
      },
    );
  }, [id]);

  const handleShare = async () => {
    try {
      await navigator.share?.({
        title: trail?.title,
        url: window.location.href,
      });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
      addToast('Link copiat în clipboard', 'success');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <TrailCardSkeleton />
      </div>
    );
  }

  if (!trail) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-forest-600">Traseul nu a fost găsit.</p>
        <Link to="/map" className="text-forest-700 underline mt-4 inline-block">
          Înapoi la trasee
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="relative h-[50vh] min-h-[320px] max-h-[500px]">
        <img
          src={trail.images[activeImage]}
          alt={trail.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <Link
            to="/map"
            className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-md"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-md"
              aria-label="Distribuie"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <FavoriteButton id={trail.id} type="trail" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto">
          {trail.images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveImage(i)}
              className={`w-16 h-16 rounded-lg overflow-hidden shrink-0 ring-2 transition-all ${
                activeImage === i ? 'ring-white' : 'ring-transparent opacity-70'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <Badge difficulty={trail.difficulty} />
                <Badge crowdLevel={trail.crowdLevel} />
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{trail.rating}</span>
                  <span className="text-forest-500">({trail.reviewCount} recenzii)</span>
                </div>
              </div>
              <h1 className="text-display text-3xl sm:text-4xl font-bold text-forest-900 dark:text-beige-50 mb-2">
                {trail.title}
              </h1>
              <p className="flex items-center gap-2 text-forest-600 dark:text-forest-300">
                <MapPin className="w-5 h-5" />
                {trail.location}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Clock, label: 'Durată', value: trail.duration },
                { icon: Route, label: 'Distanță', value: trail.distance },
                { icon: Mountain, label: 'Elevație', value: trail.elevation },
                { icon: MapPin, label: 'Regiune', value: trail.region },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="p-4 rounded-2xl bg-white dark:bg-forest-900 shadow-card"
                >
                  <Icon className="w-5 h-5 text-forest-500 mb-2" />
                  <p className="text-xs text-forest-500 dark:text-forest-400">{label}</p>
                  <p className="font-semibold text-forest-900 dark:text-beige-50">{value}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3 text-forest-900 dark:text-beige-50">
                Despre acest traseu
              </h2>
              <p className="text-forest-700 dark:text-forest-200 leading-relaxed">
                {trail.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {trail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-sm bg-forest-50 dark:bg-forest-800 text-forest-700 dark:text-forest-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4 text-forest-900 dark:text-beige-50">
                Recenzii
              </h2>
              <div className="space-y-4">
                {trail.reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <WeatherWidget weather={trail.weather} />
            <Link to="/favorites">
              <Button className="w-full" size="lg">
                Planifică excursie de grup
              </Button>
            </Link>
          </div>
        </div>

        {nearbyGlamping.length > 0 && (
          <section className="mt-16">
            <h2 className="text-display text-2xl font-bold mb-6 text-forest-900 dark:text-beige-50">
              Glamping în apropiere
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {nearbyGlamping.map((g) => (
                <GlampingCard key={g.id} glamping={g} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
