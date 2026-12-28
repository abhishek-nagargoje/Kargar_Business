/**
 * `srcset` strings for static images that have smaller pre-generated variants in /public
 * (`<name>-480w.webp` and so on, generated with Pillow from the original, WebP quality 78).
 * The original file stays the largest candidate and remains the URL used for og:image and schema.
 * Add an entry only after creating the variant files.
 */
const VARIANTS: Record<string, { width: number; widths: number[] }> = {
  '/images/page/hero-building.webp': { width: 1672, widths: [640, 768, 1024, 1280] },
  '/images/page/services-hero.webp': { width: 1672, widths: [640, 768, 1024, 1280] },
  '/images/page/contact-building.webp': { width: 1448, widths: [640, 768, 1024, 1280] },
  '/images/services/housekeeping-services.webp': { width: 1024, widths: [480, 640] },
  '/images/services/soft-services.webp': { width: 1024, widths: [480, 640] },
  '/images/services/hard-services.webp': { width: 1024, widths: [480, 640] },
  '/images/services/security-services.webp': { width: 1024, widths: [480, 640] },
  '/images/services/facility-support.webp': { width: 1024, widths: [480, 640] },
};

/** Returns a srcset for a known static image, or undefined (e.g. Media Library uploads). */
export function staticSrcSet(src: string): string | undefined {
  const entry = VARIANTS[src];
  if (!entry) return undefined;
  const base = src.replace(/\.webp$/, '');
  return [...entry.widths.map((w) => `${base}-${w}w.webp ${w}w`), `${src} ${entry.width}w`].join(', ');
}
