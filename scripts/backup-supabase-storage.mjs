/**
 * Supabase Storage backup script.
 * Downloads every object from the configured buckets, writes them to
 * BACKUP_OUTPUT_DIR, and produces a manifest.json with checksums.
 *
 * Environment variables (non-Vite, set in GitHub Actions / local .env):
 *   SUPABASE_URL              — Supabase project URL
 *   SUPABASE_SERVICE_ROLE_KEY — Service-role key (never VITE_*)
 *   BACKUP_OUTPUT_DIR         — Local directory to write backup files
 *   BACKUP_BUCKETS            — Comma-separated bucket names (optional)
 */

import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const DEFAULT_BUCKETS = "assignments,study-materials";

export function buildManifest({ buckets, objects, requiredDbFiles }) {
  return {
    createdAt: new Date().toISOString(),
    buckets,
    objects,
    objectCount: objects.length,
    requiredDbFiles,
  };
}

export function sha256Hex(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

export function validateEnv() {
  const missing = [];
  if (!process.env.SUPABASE_URL) missing.push("SUPABASE_URL");
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY)
    missing.push("SUPABASE_SERVICE_ROLE_KEY");
  if (missing.length) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")} — aborting. No secret values printed.`
    );
  }
}

async function backupBucket(supabase, bucketName, outputDir) {
  const objects = [];
  let offset = 0;
  const limit = 1000;

  while (true) {
    const { data: items, error } = await supabase.storage
      .from(bucketName)
      .list("", { limit, offset, sortBy: { column: "name", order: "asc" } });

    if (error) throw new Error(`list ${bucketName}: ${error.message}`);
    if (!items || items.length === 0) break;

    for (const item of items) {
      if (!item.name) continue;
      const { data: fileData, error: dlErr } = await supabase.storage
        .from(bucketName)
        .download(item.name);
      if (dlErr) {
        console.warn(`  WARN: cannot download ${bucketName}/${item.name}: ${dlErr.message}`);
        continue;
      }
      const buf = Buffer.from(await fileData.arrayBuffer());
      const checksum = sha256Hex(buf);
      const dest = join(outputDir, "storage", bucketName, item.name);
      await mkdir(dirname(dest), { recursive: true });
      await writeFile(dest, buf);
      objects.push({ bucket: bucketName, path: item.name, checksum, size: buf.length });
    }

    offset += items.length;
    if (items.length < limit) break;
  }

  return objects;
}

async function main() {
  validateEnv();

  const outputDir = process.env.BACKUP_OUTPUT_DIR || "backup";
  const bucketNames = (process.env.BACKUP_BUCKETS || DEFAULT_BUCKETS).split(",").map((b) => b.trim());
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  await mkdir(outputDir, { recursive: true });

  const allObjects = [];
  for (const bucket of bucketNames) {
    console.log(`Backing up bucket: ${bucket}`);
    const objects = await backupBucket(supabase, bucket, outputDir);
    allObjects.push(...objects);
    console.log(`  ${objects.length} objects backed up from ${bucket}`);
  }

  const manifest = buildManifest({
    buckets: bucketNames,
    objects: allObjects,
    requiredDbFiles: ["roles.sql", "schema.sql", "data.sql"],
  });

  await writeFile(join(outputDir, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`Manifest written: ${manifest.objectCount} objects from ${bucketNames.length} buckets`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error("Backup failed:", err.message);
    process.exit(1);
  });
}
