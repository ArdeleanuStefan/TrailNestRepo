import { Cloud, CloudRain, Snowflake, Sun, Wind } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Weather } from '@/types';

const iconMap = {
  sun: Sun,
  cloud: Cloud,
  rain: CloudRain,
  snow: Snowflake,
  wind: Wind,
};

interface WeatherWidgetProps {
  weather: Weather;
  compact?: boolean;
  className?: string;
}

export function WeatherWidget({ weather, compact, className }: WeatherWidgetProps) {
  const Icon = iconMap[weather.icon];

  if (compact) {
    return (
      <div
        className={cn(
          'flex items-center gap-2 text-sm text-forest-700 dark:text-forest-200',
          className,
        )}
      >
        <Icon className="w-4 h-4" />
        <span className="font-medium">{weather.temp}°C</span>
        <span className="text-forest-500 dark:text-forest-400">{weather.condition}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'rounded-2xl bg-gradient-to-br from-forest-50 to-beige-100 dark:from-forest-900 dark:to-forest-800 p-5 shadow-card',
        className,
      )}
    >
      <h4 className="text-sm font-medium text-forest-600 dark:text-forest-300 mb-3">
        Prognoză meteo
      </h4>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-white/60 dark:bg-forest-950/40 flex items-center justify-center">
          <Icon className="w-8 h-8 text-forest-600 dark:text-forest-300" />
        </div>
        <div>
          <p className="text-3xl font-bold text-forest-900 dark:text-beige-50">
            {weather.temp}°C
          </p>
          <p className="text-forest-600 dark:text-forest-300">{weather.condition}</p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-forest-200/60 dark:border-forest-700 flex gap-6 text-sm">
        <div>
          <span className="text-forest-500 dark:text-forest-400">Umiditate</span>
          <p className="font-semibold text-forest-800 dark:text-beige-100">{weather.humidity}%</p>
        </div>
        <div>
          <span className="text-forest-500 dark:text-forest-400">Vânt</span>
          <p className="font-semibold text-forest-800 dark:text-beige-100">{weather.windSpeed} km/h</p>
        </div>
      </div>
    </div>
  );
}
