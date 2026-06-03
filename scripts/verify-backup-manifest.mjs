/**
 * Verifies a Supabase backup directory contains all required files
 * and that manifest object checksums match downloaded files.
 *
 * Usage:  node scripts/verify-backup-manifest.mjs <backup-dir>
 */

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const REQUIRED_DB_FILES = ["roles.sql", "schema.sql", "data.sql"];

export async function verifyManifest(backupDir) {
  const errors = [];

  // Check required DB dump files
  for (const file of REQUIRED_DB_FILES) {
    const p = join(backupDir, file);
    try {
      await readFile(p);
    } catch {
      errors.push(`Missing required DB file: ${file}`);
    }
  }

  // Check manifest.json exists
  const manifestPath = join(backupDir, "manifest.json");
  let manifest;
  try {
    manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  } catch {
    errors.push("Missing or unreadable manifest.json");
    return { ok: false, errors };
  }

  // Validate every manifest object exists and checksum matches
  for (const obj of manifest.objects || []) {
    const filePath = join(backupDir, "storage", obj.bucket, obj.path);
    let buf;
    try {
      buf = await readFile(filePath);
    } catch {
      errors.push(`Manifest object not found on disk: ${obj.bucket}/${obj.path}`);
      continue;
    }
    const actual = createHash("sha256").update(buf).digest("hex");
    if (actual !== obj.checksum) {
      errors.push(`Checksum mismatch: ${obj.bucket}/${obj.path} expected=${obj.checksum} got=${actual}`);
    }
  }

  if (errors.length === 0) {
    return { ok: true, errors: [] };
  }
  return { ok: false, errors };
}

async function main() {
  const backupDir = process.argv[2];
  if (!backupDir) {
    console.error("Usage: node scripts/verify-backup-manifest.mjs <backup-dir>");
    process.exit(1);
  }

  const { ok, errors } = await verifyManifest(backupDir);
  if (!ok) {
    console.error("Backup verification FAILED:");
    for (const e of errors) console.error("  -", e);
    process.exit(1);
  }

  console.log("Backup manifest verified successfully.");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error("Verification error:", err.message);
    process.exit(1);
  });
}
