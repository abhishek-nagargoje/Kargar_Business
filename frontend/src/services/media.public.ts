import { throwSupabaseError } from '@/lib/supabaseError';
import { getSupabase } from '@/supabase/lazy';
import type { Tables } from '@/supabase/types';
import type { MediaImage, MediaImageAssignment, MediaPlacement, MediaType } from '@/types';

/**
 * Read side of the Media Library, used by public pages. It reaches Supabase through getSupabase(),
 * so the Supabase client downloads only when a page really asks for managed media, not with the
 * first script of every page. Admin write operations stay in media.service.ts.
 */

export type MediaImageRow = Tables<'media_images'>;
type MediaAssignmentRow = Tables<'media_image_assignments'>;

export interface ServiceOption {
  id: string;
  name: string;
  slug: string;
}

export function mapAssignment(row: MediaAssignmentRow): MediaImageAssignment {
  return {
    id: row.id,
    mediaImageId: row.media_image_id,
    placement: row.placement as MediaPlacement,
    pagePath: row.page_path,
    displayOrder: row.display_order,
  };
}

export function mapMediaImage(row: MediaImageRow, assignments: MediaAssignmentRow[]): MediaImage {
  return {
    id: row.id,
    mediaType: row.media_type,
    bucket: row.bucket,
    storagePath: row.storage_path,
    publicUrl: row.public_url,
    thumbnailPath: row.thumbnail_path,
    thumbnailUrl: row.thumbnail_url,
    title: row.title,
    altText: row.alt_text,
    caption: row.caption,
    description: row.description,
    serviceId: row.service_id,
    mimeType: row.mime_type,
    fileSize: row.file_size,
    width: row.width,
    height: row.height,
    status: row.status,
    isFeatured: row.is_featured,
    displayOrder: row.display_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    assignments: assignments.filter((a) => a.media_image_id === row.id).map(mapAssignment),
  };
}

/** Real KARGAR service taxonomy from the database — used to populate the admin "Service" dropdown. */
export async function fetchServiceOptions(): Promise<ServiceOption[]> {
  const { data, error } = await (await getSupabase()).from('services').select('id, name, slug').eq('is_active', true).order('display_order');
  throwSupabaseError(error, 'Services could not be loaded');
  return data;
}

// Media rows reference the database's `services` table, whose slugs do not all match the
// frontend registry's URL slugs — callers pass the registry's `catalogSlug` (the DB slug), see
// Service.catalogSlug. Caching the in-flight *promise* (not just the resolved map) means the
// several managed-media lookups a single page fires (hero, gallery, service card, …) all await
// one shared request instead of each racing to fire their own duplicate `services` fetch before
// the first one resolves — that race was real, observed as multiple concurrent identical
// requests on service-detail pages.
let serviceSlugToIdPromise: Promise<Map<string, string>> | null = null;

async function resolveServiceIdBySlug(slug: string): Promise<string | undefined> {
  serviceSlugToIdPromise ??= fetchServiceOptions().then((options) => new Map(options.map((s) => [s.slug, s.id])));
  const map = await serviceSlugToIdPromise;
  return map.get(slug);
}

/**
 * Public/frontend: published images for a given placement, optionally narrowed to a service
 * and/or a specific page. RLS already restricts this to `status = 'published'`, so no extra
 * filter is needed here — this just narrows by placement/service/page and respects ordering.
 */
export async function fetchPublishedImages(options: {
  placement: MediaPlacement;
  serviceSlug?: string;
  pagePath?: string;
  /** Narrows to only images or only videos — omit to accept either. */
  mediaType?: MediaType;
}): Promise<MediaImage[]> {
  const supabase = await getSupabase();
  let query = supabase
    .from('media_image_assignments')
    .select('*, media_images!inner(*)')
    .eq('placement', options.placement)
    .order('display_order');

  if (options.pagePath) {
    // Quoted so path characters can never be parsed as PostgREST filter syntax.
    query = query.or(`page_path.eq."${options.pagePath.replace(/"/g, '')}",page_path.is.null`);
  }
  if (options.serviceSlug) {
    const serviceId = await resolveServiceIdBySlug(options.serviceSlug);
    // No matching service found for this slug — there can be no results, skip the query.
    if (!serviceId) return [];
    query = query.eq('media_images.service_id', serviceId);
  }
  if (options.mediaType) {
    query = query.eq('media_images.media_type', options.mediaType);
  }

  const { data, error } = await query;
  throwSupabaseError(error, 'Images could not be loaded');

  // Priority: an assignment scoped to this exact page beats a page-agnostic one, then featured
  // media, then the assignment's display order, then the media's own display order.
  const rank = (row: (typeof data)[number]) => {
    const image = row.media_images as unknown as MediaImageRow;
    return [
      options.pagePath && row.page_path === options.pagePath ? 0 : 1,
      image.is_featured ? 0 : 1,
      row.display_order,
      image.display_order,
    ];
  };
  const sorted = [...data].sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    for (let i = 0; i < ra.length; i++) {
      const diff = (ra[i] ?? 0) - (rb[i] ?? 0);
      if (diff !== 0) return diff;
    }
    return 0;
  });

  // The same media can hold both a page-scoped and a page-agnostic assignment for one
  // placement — keep only its highest-priority row so galleries never show it twice.
  const seen = new Set<string>();
  const results: MediaImage[] = [];
  for (const row of sorted) {
    const image = row.media_images as unknown as MediaImageRow;
    if (seen.has(image.id)) continue;
    seen.add(image.id);
    results.push(mapMediaImage(image, [row]));
  }
  return results;
}

