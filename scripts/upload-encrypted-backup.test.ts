import { validateUploadEnv, encryptBuffer, buildObjectKey } from "./upload-encrypted-backup.mjs";

describe("encrypted backup upload", () => {
  const VALID_KEY = "0".repeat(64); // 32 bytes as 64 hex chars

  it("validateUploadEnv throws when BACKUP_S3_ENDPOINT is missing", () => {
    const saved = { ...process.env };
    delete process.env.BACKUP_S3_ENDPOINT;
    expect(() => validateUploadEnv()).toThrow("BACKUP_S3_ENDPOINT");
    Object.assign(process.env, saved);
  });

  it("validateUploadEnv throws when BACKUP_ENCRYPTION_KEY is missing", () => {
    const saved = { ...process.env };
    [
      "BACKUP_S3_ENDPOINT",
      "BACKUP_S3_BUCKET",
      "BACKUP_S3_ACCESS_KEY_ID",
      "BACKUP_S3_SECRET_ACCESS_KEY",
    ].forEach((k) => (process.env[k] = "test"));
    delete process.env.BACKUP_ENCRYPTION_KEY;
    expect(() => validateUploadEnv()).toThrow("BACKUP_ENCRYPTION_KEY");
    Object.assign(process.env, saved);
  });

  it("validateUploadEnv passes when all vars are set", () => {
    const saved = { ...process.env };
    process.env.BACKUP_S3_ENDPOINT = "https://endpoint.example.com";
    process.env.BACKUP_S3_BUCKET = "test-bucket";
    process.env.BACKUP_S3_ACCESS_KEY_ID = "AKID";
    process.env.BACKUP_S3_SECRET_ACCESS_KEY = "secret";
    process.env.BACKUP_ENCRYPTION_KEY = VALID_KEY;
    expect(() => validateUploadEnv()).not.toThrow();
    Object.assign(process.env, saved);
  });

  it("encryptBuffer produces output longer than plaintext (aes-256-gcm overhead)", () => {
    const plaintext = Buffer.from("Hello, BuMath backup!");
    const encrypted = encryptBuffer(plaintext, VALID_KEY);
    // IV (12) + authTag (16) + ciphertext (same length as plaintext)
    expect(encrypted.length).toBe(12 + 16 + plaintext.length);
  });

  it("encryptBuffer output differs from plaintext (data is encrypted)", () => {
    const plaintext = Buffer.from("sensitive backup data");
    const encrypted = encryptBuffer(plaintext, VALID_KEY);
    const ciphertext = encrypted.slice(12 + 16);
    expect(ciphertext.equals(plaintext)).toBe(false);
  });

  it("encryptBuffer throws when key is wrong length", () => {
    expect(() => encryptBuffer(Buffer.from("test"), "tooshort")).toThrow();
  });

  it("buildObjectKey includes UTC date and run id", () => {
    const saved = process.env.GITHUB_RUN_ID;
    process.env.GITHUB_RUN_ID = "42";
    const key = buildObjectKey("backup/supabase-backup.tar.gz");
    expect(key).toMatch(/^supabase\/\d{4}-\d{2}-\d{2}\/42-/);
    expect(key).toMatch(/\.enc$/);
    process.env.GITHUB_RUN_ID = saved;
  });

  it("buildObjectKey uses 'local' when GITHUB_RUN_ID is absent", () => {
    const saved = process.env.GITHUB_RUN_ID;
    delete process.env.GITHUB_RUN_ID;
    const key = buildObjectKey("backup/supabase-backup.tar.gz");
    expect(key).toContain("/local-");
    process.env.GITHUB_RUN_ID = saved;
  });
});
