import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutBucketCorsCommand,
  PutObjectCommand,
  S3Client,
  type HeadObjectCommandOutput,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

let cachedClient: S3Client | null = null;

function getR2Client(): S3Client | null {
  const endpoint = process.env.R2_ENDPOINT;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    console.error(
      "[R2 Error] Missing R2_ENDPOINT, R2_ACCESS_KEY_ID, or R2_SECRET_ACCESS_KEY."
    );
    return null;
  }

  if (!cachedClient) {
    cachedClient = new S3Client({
      region: "auto",
      endpoint,
      // By default the SDK signs a checksum of an empty body into upload URLs, which the
      // browser's real file then fails to match.
      requestChecksumCalculation: "WHEN_REQUIRED",
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  return cachedClient;
}

function getBucketName(): string | null {
  const bucket = process.env.R2_BUCKET_NAME;
  if (!bucket) {
    console.error("[R2 Error] R2_BUCKET_NAME is not set.");
    return null;
  }
  return bucket;
}

function normalizeKey(key: string): string {
  return key.replace(/^\//, "");
}

function sanitizeDispositionFileName(fileName: string): string {
  return fileName.replace(/["\\\r\n]/g, "_");
}

/**
 * Generates a short-lived presigned URL for direct client-side PUT uploads.
 */
export async function getUploadUrl(
  key: string,
  mimeType: string,
  expiresInSeconds = 120
): Promise<string | null> {
  const client = getR2Client();
  const bucket = getBucketName();
  if (!client || !bucket) return null;

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: normalizeKey(key),
    ContentType: mimeType,
  });

  try {
    return await getSignedUrl(client, command, { expiresIn: expiresInSeconds });
  } catch (err) {
    console.error("[R2 Error] Failed to generate upload URL:", err);
    return null;
  }
}

/**
 * Checks object existence, byte size (ContentLength), and metadata in R2.
 */
export async function headObjectInR2(
  key: string
): Promise<HeadObjectCommandOutput | null> {
  const client = getR2Client();
  const bucket = getBucketName();
  if (!client || !bucket) return null;

  try {
    return await client.send(
      new HeadObjectCommand({
        Bucket: bucket,
        Key: normalizeKey(key),
      })
    );
  } catch {
    return null;
  }
}

/**
 * Generates a short-lived presigned GET URL for viewing or downloading a private object.
 */
export async function getDownloadUrl(
  key: string,
  expiresInSeconds = 300,
  fileName?: string,
  forceDownload = false
): Promise<string | null> {
  const client = getR2Client();
  const bucket = getBucketName();
  if (!client || !bucket) return null;

  const dispositionType = forceDownload ? "attachment" : "inline";
  const safeName = fileName ? sanitizeDispositionFileName(fileName) : null;

  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: normalizeKey(key),
    ResponseContentDisposition: safeName
      ? `${dispositionType}; filename="${safeName}"`
      : dispositionType,
  });

  try {
    return await getSignedUrl(client, command, { expiresIn: expiresInSeconds });
  } catch (err) {
    console.error("[R2 Error] Failed to generate download URL:", err);
    return null;
  }
}

/**
 * Server-side upload helper for small/internal files (e.g., logos or server-generated assets).
 * Only requires R2_PUBLIC_URL when returning a public URL.
 */
export async function putObjectToR2(
  key: string,
  body: Buffer | Uint8Array,
  mimeType: string,
  options?: { requirePublicUrl?: boolean }
): Promise<{ key: string; url: string | null } | null> {
  const client = getR2Client();
  const bucket = getBucketName();
  if (!client || !bucket) return null;

  const cleanKey = normalizeKey(key);
  const publicBase =
    process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? process.env.R2_PUBLIC_URL;

  if (options?.requirePublicUrl && !publicBase) {
    console.error(
      "[R2 Error] Missing R2_PUBLIC_URL (or NEXT_PUBLIC_R2_PUBLIC_URL) for public object."
    );
    return null;
  }

  try {
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: cleanKey,
        Body: Buffer.from(body),
        ContentType: mimeType,
      })
    );

    const url = publicBase
      ? `${publicBase.replace(/\/$/, "")}/${cleanKey}`
      : null;

    return { key: cleanKey, url };
  } catch (err) {
    console.error("[R2 Error] Failed to put object to R2:", err);
    return null;
  }
}

/**
 * Deletes an object from R2 only. Callers own database record cleanup.
 */
export async function deleteObjectFromR2(storageKey: string): Promise<boolean> {
  const client = getR2Client();
  const bucket = getBucketName();
  if (!client || !bucket) return false;

  try {
    await client.send(
      new DeleteObjectCommand({
        Bucket: bucket,
        Key: normalizeKey(storageKey),
      })
    );
    return true;
  } catch (err) {
    console.error("[R2 Error] Failed to delete object from R2:", err);
    return false;
  }
}

/**
 * Configures CORS on the R2 bucket for browser PUT uploads.
 * Pass allowed origins explicitly rather than hardcoding old portal URLs.
 */
export async function setR2Cors(allowedOrigins: string[]): Promise<boolean> {
  const client = getR2Client();
  const bucket = getBucketName();
  if (!client || !bucket) return false;

  try {
    await client.send(
      new PutBucketCorsCommand({
        Bucket: bucket,
        CORSConfiguration: {
          CORSRules: [
            {
              AllowedOrigins: allowedOrigins,
              AllowedMethods: ["GET", "PUT", "HEAD"],
              AllowedHeaders: ["*"],
              ExposeHeaders: ["ETag"],
              MaxAgeSeconds: 3600,
            },
          ],
        },
      })
    );
    return true;
  } catch (err) {
    console.error("[R2 Error] Failed to set R2 CORS policy:", err);
    return false;
  }
}