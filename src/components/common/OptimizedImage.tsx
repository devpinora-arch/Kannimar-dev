import React, { useState } from 'react';
import {
  getOptimizedImageUrl,
  generateSrcSet,
  FALLBACK_PRODUCT_IMAGE,
  type ImageOptimizationOptions,
} from '../../utils/imageUtils';

export interface OptimizedImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'loading'> {
  src: string | null | undefined;
  alt: string;
  width?: number;
  height?: number;
  aspectRatio?: string;
  priority?: boolean;
  transformOptions?: ImageOptimizationOptions;
  responsiveWidths?: number[];
  sizes?: string;
  fallbackSrc?: string;
  containerClassName?: string;
}

/**
 * Production-ready OptimizedImage component for KANNIMAR E-Commerce V2.
 * Adheres to Core Web Vitals best practices:
 * - Prevents Cumulative Layout Shift (CLS) with explicit aspect-ratio and dimensions.
 * - Prioritizes Above-the-fold / Hero LCP images (`loading="eager"`, `fetchPriority="high"`).
 * - Lazy-loads Below-the-fold images (`loading="lazy"`, `decoding="async"`).
 * - Delivers modern WebP/AVIF via Cloudinary automatic negotiation (`f_auto,q_auto`).
 * - Generates responsive srcset and sizes.
 * - Handles failed downloads gracefully with fallback images.
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  aspectRatio,
  priority = false,
  transformOptions = {},
  responsiveWidths = [320, 640, 960, 1200],
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  fallbackSrc = FALLBACK_PRODUCT_IMAGE,
  className = '',
  containerClassName = '',
  onError,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  const initialSrc = hasError ? fallbackSrc : (src || fallbackSrc);
  const optimizedSrc = getOptimizedImageUrl(initialSrc, {
    width,
    height,
    ...transformOptions,
  });

  const srcSet = !hasError ? generateSrcSet(initialSrc, responsiveWidths) : undefined;

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (!hasError) {
      setHasError(true);
    }
    if (onError) {
      onError(e);
    }
  };

  const imgElement = (
    <img
      src={optimizedSrc}
      srcSet={srcSet || undefined}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      // React 19 / modern browsers support fetchPriority
      {...({ fetchPriority: priority ? 'high' : 'auto' } as any)}
      onError={handleError}
      className={`w-full h-full object-cover ${className}`}
      {...rest}
    />
  );

  if (aspectRatio || containerClassName) {
    return (
      <div
        className={`relative overflow-hidden ${containerClassName}`}
        style={aspectRatio ? { aspectRatio } : undefined}
      >
        {imgElement}
      </div>
    );
  }

  return imgElement;
};

