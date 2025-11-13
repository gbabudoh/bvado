/**
 * imgproxy + MinIO Image URL Generator
 * Generates imgproxy URLs for image transformations from MinIO storage
 */

const IMGPROXY_BASE_URL = process.env.NEXT_PUBLIC_IMGPROXY_URL || '';
const MINIO_BUCKET = process.env.NEXT_PUBLIC_MINIO_BUCKET || 'bvado';

/**
 * Generate imgproxy URL for an image stored in MinIO
 * @param imagePath - Path to image in MinIO bucket (e.g., "products/image.jpg")
 * @param options - Transformation options
 */
export function getImgproxyUrl(
  imagePath: string,
  options: {
    width?: number;
    height?: number;
    fit?: 'fill' | 'fit' | 'crop';
    quality?: number;
    format?: 'webp' | 'jpg' | 'png';
  } = {}
): string {
  if (!imagePath || !IMGPROXY_BASE_URL) {
    return '';
  }

  const {
    width,
    height,
    fit = 'fill',
    quality = 85,
    format = 'webp',
  } = options;

  // Construct S3-style source URL for MinIO
  // Format: s3://bucket-name/path/to/image.jpg
  const s3Source = `s3://${MINIO_BUCKET}/${imagePath}`;
  
  // Base64 encode the source URL (imgproxy expects base64url encoding)
  // Using base64url encoding (URL-safe base64)
  // Browser-compatible: use btoa or Buffer depending on environment
  let encodedSource: string;
  if (typeof window !== 'undefined') {
    // Browser environment
    encodedSource = btoa(s3Source)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  } else {
    // Node.js environment
    encodedSource = Buffer.from(s3Source)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }
  
  // Build transformation string
  const transformations: string[] = [];
  
  if (width) transformations.push(`w:${width}`);
  if (height) transformations.push(`h:${height}`);
  transformations.push(`fit:${fit}`);
  transformations.push(`q:${quality}`);
  transformations.push(`f:${format}`);
  
  const transformationString = transformations.join('/');
  
  // Construct imgproxy URL
  // Format: /{transformations}/{base64url_encoded_source}
  // Using /unsafe/ prefix for unsigned URLs (for development)
  // In production, use signed URLs with IMGPROXY_KEY and IMGPROXY_SALT
  const imgproxyUrl = `${IMGPROXY_BASE_URL}/unsafe/${transformationString}/${encodedSource}`;
  
  return imgproxyUrl;
}

/**
 * Get product image URL with standard sizing
 */
export function getProductImageUrl(
  imagePath: string,
  size: 'thumbnail' | 'medium' | 'large' | 'full' = 'medium'
): string {
  const sizes = {
    thumbnail: { width: 200, height: 200 },
    medium: { width: 500, height: 500 },
    large: { width: 1000, height: 1000 },
    full: {},
  };

  return getImgproxyUrl(imagePath, {
    ...sizes[size],
    fit: size === 'full' ? 'fit' : 'fill',
  });
}

/**
 * Get optimized image URL for Next.js Image component
 */
export function getOptimizedImageUrl(imagePath: string, width: number, height: number): string {
  return getImgproxyUrl(imagePath, {
    width,
    height,
    fit: 'fill',
    quality: 85,
    format: 'webp',
  });
}

