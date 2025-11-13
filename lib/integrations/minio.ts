import { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

/**
 * MinIO Integration
 * Handles file uploads and management in MinIO (S3-compatible storage)
 */

const MINIO_ENDPOINT = process.env.NEXT_PUBLIC_MINIO_ENDPOINT || '';
const MINIO_BUCKET = process.env.NEXT_PUBLIC_MINIO_BUCKET || 'bvado';
const MINIO_ACCESS_KEY = process.env.MINIO_ACCESS_KEY || '';
const MINIO_SECRET_KEY = process.env.MINIO_SECRET_KEY || '';
const MINIO_REGION = process.env.MINIO_REGION || 'us-east-1';

// Initialize S3 client for MinIO
const s3Client = new S3Client({
  endpoint: MINIO_ENDPOINT,
  region: MINIO_REGION,
  credentials: {
    accessKeyId: MINIO_ACCESS_KEY,
    secretAccessKey: MINIO_SECRET_KEY,
  },
  forcePathStyle: true, // Required for MinIO
});

/**
 * Upload a file to MinIO
 */
export async function uploadToMinIO(
  file: Buffer,
  path: string,
  contentType: string = 'image/jpeg'
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: MINIO_BUCKET,
    Key: path,
    Body: file,
    ContentType: contentType,
  });

  await s3Client.send(command);
  return path; // Return the path for storage in database
}

/**
 * Delete a file from MinIO
 */
export async function deleteFromMinIO(path: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: MINIO_BUCKET,
    Key: path,
  });

  await s3Client.send(command);
}

/**
 * Get a presigned URL for direct upload (client-side)
 */
export async function getPresignedUploadUrl(
  path: string,
  contentType: string = 'image/jpeg',
  expiresIn: number = 3600
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: MINIO_BUCKET,
    Key: path,
    ContentType: contentType,
  });

  return await getSignedUrl(s3Client, command, { expiresIn });
}

/**
 * Get a presigned URL for downloading/viewing
 */
export async function getPresignedDownloadUrl(
  path: string,
  expiresIn: number = 3600
): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: MINIO_BUCKET,
    Key: path,
  });

  return await getSignedUrl(s3Client, command, { expiresIn });
}

