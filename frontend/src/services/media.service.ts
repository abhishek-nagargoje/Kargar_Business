import { supabase } from '@/supabase/client';
import { throwSupabaseError } from '@/lib/supabaseError';
import { MediaRepository } from '@/repositories/media.repository';
import { mapAssignment, mapMediaImage, type ServiceOption } from './media.public';

export { fetchPublishedImages, fetchServiceOptions } from './media.public';
export type { ServiceOption };
import type { Updates, Inserts } from '@/supabase/types';
import type { MediaImage, MediaImageAssignment, MediaPlacement, MediaStatus, MediaType } from '@/types';


export interface CreateMediaImagePayload {
  file: File;
  /** Defaults to 'image' — pass 'video' to upload a video file instead. */
  mediaType?: MediaType;
  /** Video only: an optional poster/thumbnail image, uploaded to the image bucket alongside the video. */
  posterFile?: File;
  title: string;
  altText: string;
  caption?: string;
  description?: string;
  serviceId?: string | null;
  status?: MediaStatus;
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface UpdateMediaImagePayload {
  title?: string;
  altText?: string;
  caption?: string | null;
  description?: string | null;
  serviceId?: string | null;
  status?: MediaStatus;
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface AssignMediaImagePayload {
  mediaImageId: string;
  placement: MediaPlacement;
  pagePath?: string | null;
  displayOrder?: number;
}

/** Admin: every image regardless of status, with its assignments, for the Media Library. */
export async function fetchMediaLibrary(): Promise<MediaImage[]> {
  const [imagesResult, assignmentsResult] = await Promise.all([
    supabase.from('media_images').select('*').order('display_order').order('created_at', { ascending: false }),
    supabase.from('media_image_assignments').select('*'),
  ]);

  throwSupabaseError(imagesResult.error, 'Media library could not be loaded');
  throwSupabaseError(assignmentsResult.error, 'Media assignments could not be loaded');

  return imagesResult.data.map((row) => mapMediaImage(row, assignmentsResult.data));
}

export async function createMediaImage(payload: CreateMediaImagePayload): Promise<MediaImage> {
  const mediaType: MediaType = payload.mediaType ?? 'image';

  const service = payload.serviceId
    ? (await supabase.from('services').select('slug').eq('id', payload.serviceId).single()).data
    : null;

  const uploaded = await MediaRepository.uploadMedia(payload.file, mediaType, service?.slug ?? null);

  // Video poster: uploaded as a normal image (its own bucket/path), independent of the video file.
  let poster: { storagePath: string; publicUrl: string } | null = null;
  if (mediaType === 'video' && payload.posterFile) {
    const uploadedPoster = await MediaRepository.uploadMedia(payload.posterFile, 'image', service?.slug ?? null);
    poster = { storagePath: uploadedPoster.storagePath, publicUrl: uploadedPoster.publicUrl };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const insert: Inserts<'media_images'> = {
    media_type: mediaType,
    bucket: uploaded.bucket,
    storage_path: uploaded.storagePath,
    public_url: uploaded.publicUrl,
    // Video: the admin-supplied poster. Image: the auto-generated small preview used for
    // cards/thumbnails — the full `public_url` is still what the hero, gallery main image, and
    // lightbox render, so real photos are never served downscaled or cropped there.
    thumbnail_path: poster?.storagePath ?? uploaded.thumbnailPath,
    thumbnail_url: poster?.publicUrl ?? uploaded.thumbnailUrl,
    title: payload.title,
    alt_text: payload.altText,
    caption: payload.caption ?? null,
    description: payload.description ?? null,
    service_id: payload.serviceId ?? null,
    mime_type: uploaded.mimeType,
    file_size: uploaded.fileSize,
    width: uploaded.width,
    height: uploaded.height,
    status: payload.status ?? 'draft',
    is_featured: payload.isFeatured ?? false,
    display_order: payload.displayOrder ?? 0,
    created_by: user?.id ?? null,
  };

  const { data, error } = await supabase.from('media_images').insert(insert).select('*').single();

  if (error) {
    // Roll back the uploaded file(s) so we don't leave orphaned storage objects behind.
    await MediaRepository.deleteMedia(uploaded.bucket, uploaded.storagePath).catch(() => {});
    if (poster) await MediaRepository.deleteMedia('service-images', poster.storagePath).catch(() => {});
    if (uploaded.thumbnailPath) await MediaRepository.deleteMedia('service-images', uploaded.thumbnailPath).catch(() => {});
    throw new Error(`Media could not be saved: ${error.message}`);
  }

  return mapMediaImage(data, []);
}

export async function updateMediaImage(id: string, payload: UpdateMediaImagePayload): Promise<void> {
  const updates: Updates<'media_images'> = {};

  if (payload.title !== undefined) updates.title = payload.title;
  if (payload.altText !== undefined) updates.alt_text = payload.altText;
  if (payload.caption !== undefined) updates.caption = payload.caption;
  if (payload.description !== undefined) updates.description = payload.description;
  if (payload.serviceId !== undefined) updates.service_id = payload.serviceId;
  if (payload.status !== undefined) updates.status = payload.status;
  if (payload.isFeatured !== undefined) updates.is_featured = payload.isFeatured;
  if (payload.displayOrder !== undefined) updates.display_order = payload.displayOrder;

  if (Object.keys(updates).length === 0) return;

  const { error } = await supabase.from('media_images').update(updates).eq('id', id);
  throwSupabaseError(error, 'Image could not be updated');
}

/** Returns the assignments an image currently has, so the admin UI can warn before deletion. */
export async function fetchImageAssignments(mediaImageId: string): Promise<MediaImageAssignment[]> {
  const { data, error } = await supabase.from('media_image_assignments').select('*').eq('media_image_id', mediaImageId);
  throwSupabaseError(error, 'Assignments could not be loaded');
  return data.map(mapAssignment);
}

/** Deletes the database row (cascades to assignments) and then the storage object(s) — including a video's poster image, if it has one. */
export async function deleteMediaImage(image: Pick<MediaImage, 'id' | 'bucket' | 'storagePath' | 'thumbnailPath'>): Promise<void> {
  const { error } = await supabase.from('media_images').delete().eq('id', image.id);
  throwSupabaseError(error, 'Media could not be deleted');

  await MediaRepository.deleteMedia(image.bucket, image.storagePath);
  if (image.thumbnailPath) {
    await MediaRepository.deleteMedia('service-images', image.thumbnailPath).catch(() => {});
  }
}

export async function assignMediaImage(payload: AssignMediaImagePayload): Promise<void> {
  const insert: Inserts<'media_image_assignments'> = {
    media_image_id: payload.mediaImageId,
    placement: payload.placement,
    page_path: payload.pagePath ?? null,
    display_order: payload.displayOrder ?? 0,
  };

  const { error } = await supabase.from('media_image_assignments').insert(insert);
  throwSupabaseError(error, 'Image could not be assigned');
}

export async function unassignMediaImage(assignmentId: string): Promise<void> {
  const { error } = await supabase.from('media_image_assignments').delete().eq('id', assignmentId);
  throwSupabaseError(error, 'Assignment could not be removed');
}

/** Persists a new display order for a set of images (drag-and-drop reorder). */
export async function reorderMediaImages(orderedIds: string[]): Promise<void> {
  await Promise.all(
    orderedIds.map((id, index) => supabase.from('media_images').update({ display_order: index }).eq('id', id))
  );
}
