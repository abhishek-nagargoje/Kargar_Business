import { lazy, Suspense, useState } from 'react';
import { LoadErrorBoundary } from '@/components/LoadErrorBoundary';
import { useInView } from 'react-intersection-observer';
import { PenLine } from 'lucide-react';
import { ReviewsHeader } from './ReviewsHeader';
import { ReviewStats } from './ReviewStats';
import { ReviewsFilter } from './ReviewsFilter';
import { ReviewsLoading } from './ui/ReviewSkeleton';
import type { ReviewListParams } from '@/services/reviews.service';

// Carousel, dialog and form code is only downloaded when the visitor gets near the reviews.
const ReviewsCarousel = lazy(() => import('./ReviewsCarousel').then((m) => ({ default: m.ReviewsCarousel })));
const ReviewFormModal = lazy(() => import('./ReviewFormModal'));

export function ReviewsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: '220px' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [filterParams, setFilterParams] = useState<ReviewListParams>({ sortBy: 'featured', fetchAll: true });

  return (
    <section className="relative w-full py-20 lg:py-32 bg-(--surface-secondary) overflow-hidden" id="reviews" ref={ref}>
      {/* Decorative Background Blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-screen-xl min-h-96 md:h-[500px] bg-blue-50/50 rounded-full blur-3xl opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full">
        <ReviewsHeader />
        
        <ReviewsFilter onFilterChange={setFilterParams} />

        {/* Full width carousel */}
        {inView ? (
          <LoadErrorBoundary>
            <Suspense fallback={<ReviewsLoading />}>
              <ReviewsCarousel onOpenForm={() => { setIsFormOpen(true); }} params={filterParams} />
              <ReviewFormModal isOpen={isFormOpen} onClose={() => { setIsFormOpen(false); }} />
            </Suspense>
          </LoadErrorBoundary>
        ) : <ReviewsLoading />}
        
        <div className="w-full max-w-screen-2xl mx-auto px-[clamp(24px,4vw,80px)] mt-8">
          <ReviewStats />
          
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => { setIsFormOpen(true); }}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-(--surface-primary) border border-gray-200 shadow-(--shadow-premium-card) rounded-full hover:shadow-(--shadow-premium-hover) hover:-translate-y-1 transition-all duration-(--duration-slow) ease-(--ease-spring)"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-orange-50 text-(--text-accent) rounded-full group-hover:bg-(--text-accent) group-hover:text-white transition-colors duration-300">
                <PenLine size={20} />
              </div>
              <span className="text-(--text-primary) font-bold tracking-tight text-lg pr-2">
                Write a Review
              </span>
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}
