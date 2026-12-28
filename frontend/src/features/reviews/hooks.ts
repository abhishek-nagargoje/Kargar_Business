import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ReviewListParams } from '@/services/reviews.service';
import type { ReviewSubmissionPayload } from '@/types';

// Brings in the 53 KB database library, so it is fetched with the first request and not before the page shows.
const service = () => import('@/services/reviews.service');

interface QueryStateOptions {
  enabled?: boolean;
}

export const reviewQueryKeys = {
  all: ['reviews'] as const,
  list: (params: ReviewListParams) => ['reviews', 'list', params] as const,
  stats: ['reviews', 'stats'] as const,
  services: ['services'] as const,
  clientLogos: ['client-logos'] as const,
};

export function usePublicReviews(params: ReviewListParams = {}, options: QueryStateOptions = {}) {
  return useQuery({
    queryKey: reviewQueryKeys.list(params),
    queryFn: async () => (await service()).fetchPublicReviews(params),
    enabled: options.enabled,
  });
}

export function useReviewStats(options: QueryStateOptions = {}) {
  return useQuery({
    queryKey: reviewQueryKeys.stats,
    queryFn: async () => (await service()).fetchReviewStats(),
    enabled: options.enabled,
  });
}

export function useServiceOptions(options: QueryStateOptions = {}) {
  return useQuery({
    queryKey: reviewQueryKeys.services,
    queryFn: async () => (await service()).fetchServiceOptions(),
    enabled: options.enabled,
  });
}

export function useClientLogos(options: QueryStateOptions = {}) {
  return useQuery({
    queryKey: reviewQueryKeys.clientLogos,
    queryFn: async () => (await service()).fetchClientLogos(),
    enabled: options.enabled,
  });
}

export function useSubmitReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ReviewSubmissionPayload) => (await service()).submitPublicReview(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: reviewQueryKeys.all });
    },
  });
}
