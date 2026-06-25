import { Star } from 'lucide-react';
import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="p-5 rounded-2xl bg-white dark:bg-forest-900 shadow-card animate-fade-in">
      <div className="flex items-start gap-4">
        <img
          src={review.avatar}
          alt={review.author}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-forest-100 dark:ring-forest-700"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4 className="font-semibold text-forest-900 dark:text-beige-50">{review.author}</h4>
            <time className="text-xs text-forest-500 dark:text-forest-400">{review.date}</time>
          </div>
          <div className="flex gap-0.5 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < review.rating
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-forest-200 dark:text-forest-700'
                }`}
              />
            ))}
          </div>
          <p className="text-forest-700 dark:text-forest-200 text-sm leading-relaxed">
            {review.comment}
          </p>
        </div>
      </div>
    </article>
  );
}
