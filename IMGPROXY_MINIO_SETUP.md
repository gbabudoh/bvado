# imgproxy + MinIO Setup Guide

## Overview

Bvado uses **imgproxy** for image processing and **MinIO** for object storage instead of Cloudinary. This provides:
- Self-hosted image storage (no vendor lock-in)
- Fast on-the-fly image transformations
- S3-compatible API (can migrate to AWS S3 easily)
- Full control over your image assets

## Architecture

```
Product Image Flow:
1. Upload → MinIO (S3-compatible storage)
2. Store path in MongoDB (e.g., "products/image.jpg")
3. Display → imgproxy processes on-the-fly
4. URL: http://imgproxy/w:500:h:500/s3://bucket/products/image.jpg
```

## Quick Start

### 1. Start MinIO

```bash
docker run -d \
  -p 9000:9000 \
  -p 9001:9001 \
  --name minio \
  -e "MINIO_ROOT_USER=minioadmin" \
  -e "MINIO_ROOT_PASSWORD=minioadmin" \
  -v minio_data:/data \
  minio/minio server /data --console-address ":9001"
```

Access MinIO Console: http://localhost:9001
- Login: `minioadmin` / `minioadmin`
- Create bucket: `bvado`
- Create access key in Access Keys section

### 2. Start imgproxy

```bash
docker run -d \
  -p 8080:8080 \
  --name imgproxy \
  -e IMGPROXY_BIND=:8080 \
  -e IMGPROXY_USE_S3=true \
  -e IMGPROXY_S3_ENDPOINT=http://host.docker.internal:9000 \
  -e AWS_ACCESS_KEY_ID=your-minio-access-key \
  -e AWS_SECRET_ACCESS_KEY=your-minio-secret-key \
  -e IMGPROXY_S3_REGION=us-east-1 \
  -e IMGPROXY_S3_BUCKET=bvado \
  -e IMGPROXY_USE_S3_FORCE_PATH_STYLE=true \
  darthsim/imgproxy
```

**Note**: Replace `host.docker.internal` with your MinIO endpoint if running on different hosts.

### 3. Configure Environment Variables

Add to `.env.local`:

```env
# imgproxy + MinIO
NEXT_PUBLIC_IMGPROXY_URL=http://localhost:8080
NEXT_PUBLIC_MINIO_ENDPOINT=http://localhost:9000
NEXT_PUBLIC_MINIO_BUCKET=bvado
MINIO_ACCESS_KEY=your-access-key
MINIO_SECRET_KEY=your-secret-key
MINIO_REGION=us-east-1
```

## Image Path Format

Images are stored in MinIO with paths like:
- `products/product-123.jpg`
- `products/product-456.png`
- `categories/electronics.jpg`

Store these paths in MongoDB `Product.images` array.

## URL Generation

The `getProductImageUrl()` function generates imgproxy URLs:

```typescript
import { getProductImageUrl } from '@/lib/utils/imgproxy';

// Medium size (500x500)
const url = getProductImageUrl('products/image.jpg', 'medium');

// Large size (1000x1000)
const url = getProductImageUrl('products/image.jpg', 'large');

// Custom size
const url = getImgproxyUrl('products/image.jpg', {
  width: 800,
  height: 600,
  format: 'webp',
  quality: 90
});
```

## Production Setup

### Security (Recommended)

For production, use signed imgproxy URLs:

1. Generate key/salt:
   ```bash
   openssl rand -hex 32  # For IMGPROXY_KEY
   openssl rand -hex 32  # For IMGPROXY_SALT
   ```

2. Update imgproxy with:
   ```env
   IMGPROXY_KEY=your-key
   IMGPROXY_SALT=your-salt
   ```

3. Update `lib/utils/imgproxy.ts` to use signed URLs instead of `/unsafe/`

### MinIO Production

- Use proper credentials (not default `minioadmin`)
- Enable SSL/TLS
- Set up backup strategy
- Configure CORS if needed
- Use environment variables for all credentials

## Uploading Images

### Server-Side Upload

```typescript
import { uploadToMinIO } from '@/lib/integrations/minio';

const fileBuffer = Buffer.from(fileData);
const path = `products/${productId}-${Date.now()}.jpg`;
const uploadedPath = await uploadToMinIO(fileBuffer, path, 'image/jpeg');
```

### Client-Side Upload (Presigned URL)

```typescript
import { getPresignedUploadUrl } from '@/lib/integrations/minio';

const uploadUrl = await getPresignedUploadUrl(
  `products/${productId}.jpg`,
  'image/jpeg',
  3600 // expires in 1 hour
);

// Use fetch to upload
await fetch(uploadUrl, {
  method: 'PUT',
  body: file,
  headers: { 'Content-Type': 'image/jpeg' }
});
```

## Troubleshooting

### Images not loading
- Verify imgproxy is running: `curl http://localhost:8080/health`
- Check MinIO is accessible from imgproxy
- Verify environment variables are set correctly
- Check image path format in database matches MinIO object keys

### imgproxy can't access MinIO
- Ensure `IMGPROXY_S3_ENDPOINT` is correct
- Check network connectivity between containers
- Verify MinIO credentials are correct
- Use `host.docker.internal` for Docker Desktop

### URL encoding issues
- imgproxy uses base64url encoding
- Ensure image paths don't have special characters
- Use forward slashes `/` for paths, not backslashes

## Migration from Cloudinary

If migrating existing Cloudinary images:

1. Download images from Cloudinary
2. Upload to MinIO maintaining folder structure
3. Update MongoDB: Replace Cloudinary public IDs with MinIO paths
4. Example: `cloudinary-id-123` → `products/product-123.jpg`

## Resources

- **MinIO Docs**: https://min.io/docs/
- **imgproxy Docs**: https://docs.imgproxy.net/
- **S3 SDK**: https://docs.aws.amazon.com/sdk-for-javascript/v3/

