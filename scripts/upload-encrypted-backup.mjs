/**
 * Encrypts a local backup archive with AES-256-GCM and uploads it
 * to an S3/R2-compatible bucket.
 *
 * Usage:  node scripts/upload-encrypted-backup.mjs <archive-path>
 *
 * Required environment variables (GitHub production environment secrets):
 *   BACKUP_S3_ENDPOINT           — e.g. https://ACCOUNT_ID.r2.cloudflarestorage.com
 *   BACKUP_S3_BUCKET             — bucket name
 *   BACKUP_S3_ACCESS_KEY_ID      — access key id
 *   BACKUP_S3_SECRET_ACCESS_KEY  — secret access key
 *   BACKUP_ENCRYPTION_KEY        — hex-encoded 32-byte AES-256 key
 */

import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { createCipheriv, randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { pathToFileURL } from "node:url";

const REQUIRED_ENV = [
  "BACKUP_S3_ENDPOINT",
  "BACKUP_S3_BUCKET",
  "BACKUP_S3_ACCESS_KEY_ID",
  "BACKUP_S3_SECRET_ACCESS_KEY",
  "BACKUP_ENCRYPTION_KEY",
];

export function validateUploadEnv() {
  const missing = REQUIRED_ENV.filter((k) => !process.env[k]);
  if (missing.length) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")} — aborting. No secret values printed.`
    );
  }
}

export function encryptBuffer(plaintext, hexKey) {
  const key = Buffer.from(hexKey, "hex");
  if (key.length !== 32) throw new Error("BACKUP_ENCRYPTION_KEY must be 32 bytes (64 hex chars)");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  // Format: [iv (12 bytes)][authTag (16 bytes)][ciphertext]
  return Buffer.concat([iv, authTag, encrypted]);
}

export function buildObjectKey(filename) {
  const date = new Date().toISOString().slice(0, 10);
  const runId = process.env.GITHUB_RUN_ID || "local";
  return `supabase/${date}/${runId}-${basename(filename)}.enc`;
}

async function main() {
  const archivePath = process.argv[2];
  if (!archivePath) {
    console.error("Usage: node scripts/upload-encrypted-backup.mjs <archive-path>");
    process.exit(1);
  }

  validateUploadEnv();

  console.log("Reading archive...");
  const plaintext = await readFile(archivePath);

  console.log("Encrypting archive (aes-256-gcm)...");
  const encrypted = encryptBuffer(plaintext, process.env.BACKUP_ENCRYPTION_KEY);

  const objectKey = buildObjectKey(archivePath);
  console.log(`Uploading encrypted backup to: ${process.env.BACKUP_S3_BUCKET}/${objectKey}`);

  const client = new S3Client({
    region: "auto",
    endpoint: process.env.BACKUP_S3_ENDPOINT,
    credentials: {
      accessKeyId: process.env.BACKUP_S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.BACKUP_S3_SECRET_ACCESS_KEY,
    },
  });

  await client.send(
    new PutObjectCommand({
      Bucket: process.env.BACKUP_S3_BUCKET,
      Key: objectKey,
      Body: encrypted,
      ContentType: "application/octet-stream",
      Metadata: {
        "backup-date": new Date().toISOString().slice(0, 10),
        "encrypted": "aes-256-gcm",
      },
    })
  );

  console.log("Encrypted backup uploaded successfully.");
  console.log(`Object key: ${objectKey}`);
  console.log(`Encrypted size: ${encrypted.length} bytes (raw never written to S3/R2)`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error("Upload failed:", err.message);
    process.exit(1);
  });
}
