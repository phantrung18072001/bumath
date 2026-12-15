# Supabase Backup & Restore

Daily automated backup of the BuMath Supabase database (Postgres) and Storage objects, with AES-256-GCM encrypted upload to S3/R2-compatible durable storage.

## Required GitHub Secrets

Add these secrets to the GitHub **`production` environment** (Settings → Environments → production):

| Secret | Source |
|---|---|
| `SUPABASE_DB_URL` | Supabase Dashboard → Project Settings → Database → Connection string (URI format) |
| `SUPABASE_URL` | Supabase Dashboard → Project Settings → API → Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Project Settings → API → service_role key |
| `BACKUP_S3_ENDPOINT` | Your S3/R2 provider endpoint URL |
| `BACKUP_S3_BUCKET` | Backup bucket name |
| `BACKUP_S3_ACCESS_KEY_ID` | S3/R2 access key ID |
| `BACKUP_S3_SECRET_ACCESS_KEY` | S3/R2 secret access key |
| `BACKUP_ENCRYPTION_KEY` | 64 hex chars (32 random bytes). Generate: `openssl rand -hex 32` |

> **Important**: Never commit these secrets. `SUPABASE_SERVICE_ROLE_KEY` is a privileged server-side key — it must never appear in `VITE_*` env vars or the client bundle.

## Encrypted off-repo backup storage

All backup archives are:
1. Encrypted with AES-256-GCM using `BACKUP_ENCRYPTION_KEY` before upload
2. Uploaded to `${BACKUP_S3_BUCKET}/supabase/YYYY-MM-DD/${GITHUB_RUN_ID}-supabase-backup.tar.gz.enc`

The plaintext archive is **never** written to S3/R2. GitHub artifact uploads are used only as a debug fallback when the encrypted upload fails, with a 3-day retention.

## Daily Backup Workflow

- **Schedule**: Daily at 02:00 Asia/Ho_Chi_Minh (19:00 UTC previous day)
- **Trigger**: Also dispatchable via `workflow_dispatch` for manual backups
- **Location**: `.github/workflows/supabase-backup.yml`

### Workflow steps

1. Dump `roles.sql` (Postgres roles/grants)
2. Dump `schema.sql` (schema structure)
3. Dump `data.sql` (all table data, with `--use-copy --data-only`)
4. Download all Storage objects from `assignments` and `study-materials` buckets
5. Write `manifest.json` with SHA-256 checksums
6. Verify manifest integrity
7. Create compressed archive
8. Encrypt and upload to S3/R2-compatible storage

## Storage Buckets

| Bucket | Purpose |
|---|---|
| `assignments` | Student assignment submission files |
| `study-materials` | Lesson PDF and resource files |

## Restore drill

Run through this checklist after every major release or at least quarterly:

### Database Restore

1. Obtain the encrypted backup archive from S3/R2:
   ```
   s3://${BACKUP_S3_BUCKET}/supabase/YYYY-MM-DD/${RUN_ID}-supabase-backup.tar.gz.enc
   ```
2. Decrypt the archive locally (requires `BACKUP_ENCRYPTION_KEY`):
   ```bash
   # The encrypted format is: [IV 12 bytes][authTag 16 bytes][ciphertext]
   # Use scripts/decrypt-backup.mjs (if present) or openssl equivalents
   ```
3. Extract: `tar -xzf supabase-backup.tar.gz`
4. Restore roles: `psql $SUPABASE_DB_URL < roles.sql`
5. Restore schema: `psql $SUPABASE_DB_URL < schema.sql`
6. Restore data: `psql $SUPABASE_DB_URL < data.sql`
7. Verify row counts match expected values in production

### Storage Restore

1. Confirm `manifest.json` lists all expected objects
2. Re-upload files from `storage/assignments/` to `assignments` bucket
3. Re-upload files from `storage/study-materials/` to `study-materials` bucket
4. Verify checksums using `node scripts/verify-backup-manifest.mjs <backup-dir>`

### Verification

- [ ] Login to app works (profiles table intact)
- [ ] Courses and lessons visible (courses, chapters, lessons tables)
- [ ] Student can view their submissions (submissions table)
- [ ] File downloads work from Storage buckets
- [ ] Run `node scripts/verify-backup-manifest.mjs <restored-backup-dir>` — exits 0

## Failure Response

If the daily backup fails:

1. Check the GitHub Actions run log for which step failed
2. For Supabase CLI step failures: verify `SUPABASE_DB_URL` is correct and the DB is reachable
3. For Storage backup failures: verify `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set in the `production` environment
4. For S3/R2 upload failures: verify all `BACKUP_S3_*` secrets and `BACKUP_ENCRYPTION_KEY` are set in the `production` environment
5. A debug artifact is uploaded to GitHub Actions for 3 days if the encrypted upload fails — use this only as a temporary emergency fallback
