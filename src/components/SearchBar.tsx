import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { t } from '@/lib/i18n';
import { trailsApi } from '@/api/trails';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  large?: boolean;
}

export function SearchBar({
  placeholder = t.search.placeholder,
  className,
  large,
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      const s = await trailsApi.getSuggestions(query);
      setSuggestions(s);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/map?search=${encodeURIComponent(query)}`);
      setShowSuggestions(false);
    }
  };

  return (
    <div ref={ref} className={cn('relative w-full', className)}>
      <form onSubmit={handleSubmit}>
        <div
          className={cn(
            'flex items-center gap-3 bg-white dark:bg-forest-900 rounded-2xl shadow-lg border border-forest-100 dark:border-forest-800',
            large ? 'px-5 py-4' : 'px-4 py-3',
          )}
        >
          <Search className={cn('text-forest-500 shrink-0', large ? 'w-6 h-6' : 'w-5 h-5')} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            placeholder={placeholder}
            className={cn(
              'flex-1 bg-transparent outline-none text-forest-900 dark:text-beige-50 placeholder:text-forest-400',
              large ? 'text-lg' : 'text-base',
            )}
          />
          <button
            type="submit"
            className={cn(
              'shrink-0 rounded-xl bg-forest-700 text-white font-medium hover:bg-forest-800 transition-colors',
              large ? 'px-6 py-2.5' : 'px-4 py-2 text-sm',
            )}
          >
            {t.search.button}
          </button>
        </div>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-2 py-2 bg-white dark:bg-forest-900 rounded-2xl shadow-xl border border-forest-100 dark:border-forest-800 z-50 animate-fade-in">
          {suggestions.map((s) => (
            <li key={s}>
              <button
                type="button"
                className="w-full px-4 py-2.5 text-left text-sm hover:bg-forest-50 dark:hover:bg-forest-800 transition-colors"
                onClick={() => {
                  setQuery(s);
                  navigate(`/map?search=${encodeURIComponent(s)}`);
                  setShowSuggestions(false);
                }}
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
