/**
 * KANNIMAR E-Commerce V2 - Image Optimization Utilities
 * Handles:
 * - Cloudinary URL transformations (f_auto, q_auto, responsive widths, thumbnail cropping)
 * - Unsplash responsive URL parameters
 * - Responsive srcset generation
 * - Fallback image handling
 */

export const FALLBACK_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80';

export interface ImageOptimizationOptions {
  width?: number;
  height?: number;
  crop?: 'limit' | 'fill' | 'thumb' | 'fit' | 'scale';
  quality?: 'auto' | number;
  format?: 'auto' | 'webp' | 'avif';
  gravity?: 'auto' | 'center';
}

/**
 * Optimizes a Cloudinary or Unsplash image URL with modern format and size constraints.
 * Leaves non-optimizable URLs untouched.
 */
export function getOptimizedImageUrl(
  url: string | null | undefined,
  options: ImageOptimizationOptions = {}
): string {
  if (!url || typeof url !== 'string') {
    return FALLBACK_PRODUCT_IMAGE;
  }

  const {
    width,
    height,
    crop = width && height ? 'fill' : 'limit',
    quality = 'auto',
    format = 'auto',
    gravity = 'auto',
  } = options;

  // 1. Cloudinary URL Transformation
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    const parts = url.split('/upload/');
    if (parts.length === 2) {
      const transformSegments: string[] = [];

      // Modern auto-format (WebP/AVIF based on client Accept header)
      if (format) transformSegments.push(`f_${format}`);
      // Perceptual quality optimization
      if (quality) transformSegments.push(`q_${quality}`);
      // Dimensions and crop mode
      if (width) transformSegments.push(`w_${Math.round(width)}`);
      if (height) transformSegments.push(`h_${Math.round(height)}`);
      if (crop) transformSegments.push(`c_${crop}`);
      if (crop === 'fill' || crop === 'thumb') transformSegments.push(`g_${gravity}`);

      const transformStr = transformSegments.join(',');

      // If already transformed, don't duplicate upload path
      const rest = parts[1];
      if (rest.startsWith('f_auto') || rest.startsWith('w_') || rest.startsWith('q_')) {
        // Replace existing first transformation segment
        const subParts = rest.split('/');
        subParts[0] = transformStr;
        return `${parts[0]}/upload/${subParts.join('/')}`;
      }

      return `${parts[0]}/upload/${transformStr}/${rest}`;
    }
  }

  // 2. Unsplash URL Transformation
  if (url.includes('images.unsplash.com')) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('auto', 'format');
      if (quality && typeof quality === 'number') {
        parsed.searchParams.set('q', quality.toString());
      } else {
        parsed.searchParams.set('q', '75');
      }

      if (width) parsed.searchParams.set('w', Math.round(width).toString());
      if (height) parsed.searchParams.set('h', Math.round(height).toString());
      if (width && height) {
        parsed.searchParams.set('fit', 'crop');
      }

      return parsed.toString();
    } catch {
      return url;
    }
  }

  return url;
}

/**
 * Generates responsive srcset string for high-DPI displays and multiple viewport breakpoints.
 */
export function generateSrcSet(
  url: string | null | undefined,
  widths: number[] = [320, 640, 960, 1200]
): string {
  if (!url || typeof url !== 'string') {
    return '';
  }

  // Only generate srcset for CDN-hosted images that support dynamic sizing
  const isCdn = url.includes('res.cloudinary.com') || url.includes('images.unsplash.com');
  if (!isCdn) {
    return '';
  }

  return widths
    .map((w) => `${getOptimizedImageUrl(url, { width: w })} ${w}w`)
    .join(', ');
}

/**
 * Returns a lightweight thumbnail URL suitable for 40-100px avatars or table previews.
 */
export function getThumbnailUrl(url: string | null | undefined, size = 120): string {
  return getOptimizedImageUrl(url, {
    width: size,
    height: size,
    crop: 'fill',
    quality: 'auto',
    format: 'auto',
  });
}

