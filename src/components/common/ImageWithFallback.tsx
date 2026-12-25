import { useState, type ImgHTMLAttributes } from 'react';
import { Award, ImageOff } from 'lucide-react';

export type FallbackVariant = 'certificate' | 'media' | 'logo' | 'icon';

export interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackVariant?: FallbackVariant;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fallbackClassName?: string;
}

/**
 * Renders an <img> with a consistent placeholder fallback when `src` is missing or fails to load.
 */
export default function ImageWithFallback({
  src,
  alt = '',
  className = '',
  fallbackVariant = 'media',
  fallbackTitle,
  fallbackSubtitle,
  fallbackClassName = '',
  onError,
  ...rest
}: ImageWithFallbackProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const currentSrc = typeof src === 'string' ? src : '';
  const showFallback = !currentSrc || failedSrc === currentSrc;

  if (showFallback) {
    if (fallbackVariant === 'icon') {
      return (
        <span
          role="img"
          aria-label={alt || 'Image unavailable'}
          className={`inline-flex items-center justify-center text-[#cbd5e1] shrink-0 ${className} ${fallbackClassName}`.trim()}
        >
          <ImageOff className="w-full h-full" strokeWidth={1.75} />
        </span>
      );
    }

    if (fallbackVariant === 'logo') {
      return (
        <div
          role="img"
          aria-label={alt || 'Image unavailable'}
          className={`w-full h-full flex flex-col items-center justify-center gap-1 bg-[#f8fafc] rounded-xl text-[#cbd5e1] p-2 ${fallbackClassName}`.trim()}
        >
          <ImageOff className="w-1/2 h-1/2 max-w-8 max-h-8 min-w-4 min-h-4" strokeWidth={1.75} />
          {fallbackTitle && (
            <span className="text-[9px] font-bold uppercase tracking-widest text-[#94a3b8] text-center leading-tight">
              {fallbackTitle}
            </span>
          )}
        </div>
      );
    }

    if (fallbackVariant === 'certificate') {
      return (
        <div
          role="img"
          aria-label={alt || fallbackTitle || 'Certificate unavailable'}
          className={`w-full min-h-[240px] md:min-h-[320px] bg-[#fafafa] border border-dashed border-[#e2e8f0] rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-3 ${fallbackClassName}`.trim()}
        >
          <div className="w-14 h-14 rounded-2xl bg-white border border-[#eaeaea] shadow-sm flex items-center justify-center text-[#94a3b8]">
            <Award className="w-7 h-7" strokeWidth={1.75} />
          </div>
          <p className="text-sm md:text-base font-black uppercase tracking-widest text-[#64748b]">
            {fallbackTitle ?? 'Certificate Unavailable'}
          </p>
          <p className="text-xs md:text-sm font-medium text-[#94a3b8] max-w-sm">
            {fallbackSubtitle ?? 'This certificate image is not available at the moment.'}
          </p>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Image unavailable'}
        className={`w-full h-full min-h-[140px] bg-[#fafafa] border border-dashed border-[#e2e8f0] rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2.5 text-[#94a3b8] ${fallbackClassName}`.trim()}
      >
        <ImageOff className="w-7 h-7 opacity-80" strokeWidth={1.75} />
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#94a3b8]">
          {fallbackTitle ?? 'Image Unavailable'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={(e) => {
        setFailedSrc(currentSrc);
        onError?.(e);
      }}
      {...rest}
    />
  );
}
