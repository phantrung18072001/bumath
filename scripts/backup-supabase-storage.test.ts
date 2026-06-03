import { buildManifest, sha256Hex, validateEnv } from "./backup-supabase-storage.mjs";

describe("backup manifest", () => {
  it("buildManifest includes required fields", () => {
    const manifest = buildManifest({
      buckets: ["assignments"],
      objects: [{ bucket: "assignments", path: "a.pdf", checksum: "abc", size: 100 }],
      requiredDbFiles: ["roles.sql", "schema.sql", "data.sql"],
    });
    expect(manifest.buckets).toEqual(["assignments"]);
    expect(manifest.objectCount).toBe(1);
    expect(manifest.requiredDbFiles).toContain("roles.sql");
    expect(manifest.requiredDbFiles).toContain("schema.sql");
    expect(manifest.requiredDbFiles).toContain("data.sql");
    expect(manifest.createdAt).toBeTruthy();
  });

  it("sha256Hex returns deterministic hex string", () => {
    const buf = Buffer.from("hello world");
    const hash = sha256Hex(buf);
    expect(typeof hash).toBe("string");
    expect(hash).toHaveLength(64);
    expect(hash).toBe(sha256Hex(buf));
  });

  it("validateEnv throws when SUPABASE_URL is missing", () => {
    const orig = { ...process.env };
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    expect(() => validateEnv()).toThrow("SUPABASE_URL");
    Object.assign(process.env, orig);
  });

  it("validateEnv throws when SUPABASE_SERVICE_ROLE_KEY is missing", () => {
    const orig = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const origUrl = process.env.SUPABASE_URL;
    process.env.SUPABASE_URL = "https://example.supabase.co";
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    expect(() => validateEnv()).toThrow("SUPABASE_SERVICE_ROLE_KEY");
    process.env.SUPABASE_URL = origUrl;
    if (orig !== undefined) process.env.SUPABASE_SERVICE_ROLE_KEY = orig;
    Object.assign(process.env, { SUPABASE_URL: origUrl });
  });

  it("validateEnv passes when both env vars are present", () => {
    const saved = {
      SUPABASE_URL: process.env.SUPABASE_URL,
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    };
    process.env.SUPABASE_URL = "https://test.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
    expect(() => validateEnv()).not.toThrow();
    process.env.SUPABASE_URL = saved.SUPABASE_URL;
    process.env.SUPABASE_SERVICE_ROLE_KEY = saved.SUPABASE_SERVICE_ROLE_KEY;
  });
});
