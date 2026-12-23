import CountUpModule from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Star, ShieldCheck } from 'lucide-react';
import { useReviewStats } from '@/features/reviews/hooks';
import { isPrerendering } from '@/lib/prerender';

// Handle dynamic import of react-countup correctly
const CountUp =
  typeof CountUpModule === 'function'
    ? CountUpModule
    : (CountUpModule as unknown as { default: typeof CountUpModule }).default;

/**
 * Review figures come only from the published reviews in the database. There are deliberately no
 * fallback numbers: the page is prerendered before any data loads, so a fallback would be shipped
 * to crawlers and no-JS visitors as if it were real. Until data arrives (or if there are no
 * published reviews) the strip shows a neutral placeholder or is omitted.
 *
 * The former "500+ Projects Completed" and "50+ Enterprise Clients" counters were removed on
 * 2026-12-12: they were hard-coded, not in any source document, and prerendered as "0+".
 * Restore them only with business records behind the figures.
 */
export function ReviewStats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const statsQuery = useReviewStats({ enabled: inView && !isPrerendering });

  const data = statsQuery.data;
  const hasData = Boolean(data && data.totalReviews > 0);

  if ((statsQuery.isSuccess && !hasData) || statsQuery.isError) return null;

  return (
    <div
      ref={ref}
      className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mt-12 mb-8 relative overflow-hidden"
      aria-busy={!hasData}
    >
      {/* Decorative background element */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-orange-50 rounded-full blur-3xl opacity-60" aria-hidden="true" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-100">
        {/* Rating Stat */}
        <div className="flex flex-col items-center justify-center text-center px-4">
          <div className="flex gap-1 mb-3 text-orange-500" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={24} fill="currentColor" />
            ))}
          </div>
          <div className="text-4xl font-extrabold text-navy-900 mb-1 flex items-baseline gap-1">
            {hasData && data ? <CountUp end={data.averageRating} decimals={1} duration={2} /> : <span aria-hidden="true">–</span>}
            <span className="text-xl text-gray-400 font-medium">/5</span>
          </div>
          <p className="text-gray-500 font-medium">Average Rating</p>
        </div>

        {/* Published Reviews Stat */}
        <div className="flex flex-col items-center justify-center text-center px-4 pt-8 md:pt-0">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4" aria-hidden="true">
            <ShieldCheck size={24} />
          </div>
          <div className="text-4xl font-extrabold text-navy-900 mb-1 flex items-baseline gap-1">
            {hasData && data ? <CountUp end={data.totalReviews} duration={2.5} /> : <span aria-hidden="true">–</span>}
          </div>
          <p className="text-gray-500 font-medium">Published Reviews</p>
        </div>
      </div>
    </div>
  );
}
