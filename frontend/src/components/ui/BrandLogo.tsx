import type { ImgHTMLAttributes } from 'react';
import { clsx } from 'clsx';

/** PNG kept for favicon, og:image and schema (broadest crawler support); pages render the WebP. */
export const BRAND_LOGO_SRC = '/images/brand/kargar-logo.png';
const BRAND_LOGO_WEBP = '/images/brand/kargar-logo.webp';
const BRAND_LOGO_SRCSET = '/images/brand/kargar-logo-400w.webp 400w, /images/brand/kargar-logo.webp 793w';

type BrandLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  imageClassName?: string;
};

export function BrandLogo({
  alt = 'KARGAR - Window to a Cleaner World',
  className,
  imageClassName,
  loading = 'eager',
  decoding = 'async',
  ...props
}: BrandLogoProps) {
  return (
    <span className={clsx('inline-flex w-full shrink-0 items-center', className)}>
      <img
        src={BRAND_LOGO_WEBP}
        srcSet={BRAND_LOGO_SRCSET}
        sizes="(min-width: 1024px) 240px, 200px"
        alt={alt}
        width={793}
        height={274}
        loading={loading}
        decoding={decoding}
        className={clsx('block h-auto w-full object-contain', imageClassName)}
        {...props}
      />
    </span>
  );
}
