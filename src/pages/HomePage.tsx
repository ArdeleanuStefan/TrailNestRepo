import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter } from 'lucide-react';
import { SearchBar } from '@/components/SearchBar';
import { TrailCard } from '@/components/TrailCard';
import { GlampingCard } from '@/components/GlampingCard';
import { Button } from '@/components/ui/Button';
import { TrailCardSkeleton } from '@/components/ui/Skeleton';
import { trailsApi, DIFFICULTY_OPTIONS } from '@/api';
import { glampingApi } from '@/api/glamping';
import type { Glamping } from '@/types';
import { useFilterStore, toggleDifficulty } from '@/stores/filterStore';
import { difficultyLabel } from '@/lib/utils';
import type { Trail } from '@/types';

export function HomePage() {
  const [trails, setTrails] = useState<Trail[]>([]);
  const [loading, setLoading] = useState(true);
  const { trailFilters, setTrailFilters } = useFilterStore();
  const [glamping, setGlamping] = useState<Glamping[]>([]);

  useEffect(() => {
    setLoading(true);
    trailsApi.getAll().then((data) => {
      setTrails(data.slice(0, 4));
      setLoading(false);
    });
    glampingApi.getAll().then((data) => setGlamping(data.slice(0, 3)));
  }, []);

  return (
    <div>
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/60 via-forest-900/40 to-beige-50 dark:to-forest-950" />
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 text-center animate-fade-in">
          <h1 className="text-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Următoarea ta
            <span className="block text-forest-300">aventură în natură</span>
          </h1>
          <p className="text-lg text-beige-100/90 mb-8 max-w-xl mx-auto">
            Descoperă trasee în România, organizează excursii de grup și rezervă cazări glamping — totul într-un singur loc.
          </p>
          <SearchBar large className="max-w-2xl mx-auto" />

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <span className="flex items-center gap-1 text-beige-200 text-sm mr-2">
              <Filter className="w-4 h-4" /> Filtre rapide:
            </span>
            {DIFFICULTY_OPTIONS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() =>
                  setTrailFilters({
                    difficulty: toggleDifficulty(trailFilters.difficulty, d),
                  })
                }
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors min-h-[40px] ${
                  trailFilters.difficulty.includes(d)
                    ? 'bg-white text-forest-800'
                    : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                }`}
              >
                {difficultyLabel(d)}
              </button>
            ))}
            <Link
              to="/map"
              className="px-4 py-2 rounded-full text-sm font-medium bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm min-h-[40px] flex items-center"
            >
              Vezi traseele
            </Link>
          </div>
        </div>
      </section>

      <section id="popular" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-display text-3xl font-bold text-forest-900 dark:text-beige-50">
              Trasee populare
            </h2>
            <p className="text-forest-600 dark:text-forest-400 mt-2">
              Cele mai apreciate drumeții din comunitatea noastră
            </p>
          </div>
          <Link
            to="/map"
            className="hidden sm:flex items-center gap-1 text-forest-700 dark:text-forest-300 font-medium hover:underline"
          >
            Vezi tot <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <TrailCardSkeleton key={i} />)
            : trails.map((trail) => <TrailCard key={trail.id} trail={trail} />)}
        </div>
      </section>

      <section className="bg-forest-50 dark:bg-forest-900/50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-display text-3xl font-bold text-forest-900 dark:text-beige-50">
                Glamping recomandat
              </h2>
              <p className="text-forest-600 dark:text-forest-400 mt-2">
                Cazări unice lângă traseele tale preferate
              </p>
            </div>
            <Link
              to="/glamping"
              className="hidden sm:flex items-center gap-1 text-forest-700 dark:text-forest-300 font-medium hover:underline"
            >
              Explorează tot <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {glamping.map((g) => (
              <GlampingCard key={g.id} glamping={g} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-forest-700 to-forest-900 p-8 sm:p-12 lg:p-16 text-center relative">
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1478131143081-80f7f84b84e7?w=1200&q=80)',
            }}
          />
          <div className="relative z-10">
            <h2 className="text-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Planifică următoarea excursie de grup
            </h2>
            <p className="text-forest-200 max-w-lg mx-auto mb-8">
              Invită prietenii, distribuie itinerariul și explorați împreună munții României cu TrailNest.
            </p>
            <Link to="/favorites">
              <Button size="lg" variant="secondary">
                Începe planificarea <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
