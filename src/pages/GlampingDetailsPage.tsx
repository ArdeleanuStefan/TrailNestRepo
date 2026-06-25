import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, MapPin, Star } from 'lucide-react';
import { glampingApi } from '@/api/glamping';
import { ReviewCard } from '@/components/ReviewCard';
import { FavoriteButton } from '@/components/FavoriteButton';
import { BookingModal } from '@/components/BookingModal';
import { Button } from '@/components/ui/Button';
import type { Glamping } from '@/types';

export function GlampingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [glamping, setGlamping] = useState<Glamping | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    glampingApi.getById(id).then((g) => {
      setGlamping(g);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-forest-600">
        Se încarcă...
      </div>
    );
  }

  if (!glamping) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-forest-600">Locația nu a fost găsită.</p>
        <Link to="/glamping" className="text-forest-700 underline mt-4 inline-block">
          Înapoi la glamping
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="animate-fade-in">
        <div className="relative h-[45vh] min-h-[280px] max-h-[480px]">
          <img
            src={glamping.images[activeImage]}
            alt={glamping.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent" />
          <div className="absolute top-4 left-4 right-4 flex justify-between">
            <Link
              to="/glamping"
              className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <FavoriteButton id={glamping.id} type="glamping" />
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto">
            {glamping.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`w-16 h-16 rounded-lg overflow-hidden shrink-0 ring-2 ${
                  activeImage === i ? 'ring-white' : 'ring-transparent opacity-70'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm mb-2">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold">{glamping.rating}</span>
                <span className="text-forest-500">({glamping.reviewCount} review-uri)</span>
              </div>
              <h1 className="text-display text-3xl font-bold text-forest-900 dark:text-beige-50">
                {glamping.name}
              </h1>
              <p className="flex items-center gap-2 text-forest-600 dark:text-forest-300 mt-2">
                <MapPin className="w-5 h-5" />
                {glamping.location} · {glamping.region}
              </p>
            </div>
            <Button size="lg" onClick={() => setBookingOpen(true)} className="shrink-0">
              Rezervare locație
            </Button>
          </div>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-forest-900 dark:text-beige-50">
              Detalii locație
            </h2>
            <p className="text-forest-700 dark:text-forest-200 leading-relaxed max-w-3xl">
              {glamping.description}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-forest-900 dark:text-beige-50">
              Facilități și servicii
            </h2>
            <div className="flex flex-wrap gap-2">
              {glamping.amenities.map((a) => (
                <span
                  key={a}
                  className="px-4 py-2 rounded-xl bg-forest-50 dark:bg-forest-800 text-forest-800 dark:text-forest-200 text-sm font-medium"
                >
                  {a}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 text-forest-900 dark:text-beige-50">
              Review-uri și fotografii
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {glamping.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${glamping.name} ${i + 1}`}
                  className="aspect-square rounded-xl object-cover w-full"
                />
              ))}
            </div>
            <div className="space-y-4">
              {glamping.reviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          </section>
        </div>
      </div>

      <BookingModal
        glamping={bookingOpen ? glamping : null}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}
