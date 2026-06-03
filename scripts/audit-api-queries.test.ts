import { describe, expect, it } from "vitest";
import { scanFile } from "./audit-api-queries.mjs";

describe("api query audit", () => {
  it("reports a finding for code containing .select('*')", () => {
    const code = `
export async function fetchAll() {
  const { data } = await supabase.from('items').select('*')
  return data
}
`;
    const findings = scanFile("/fake/src/lib/api/items.ts", code);
    expect(findings.some((f) => f.pattern === "select('*')")).toBe(true);
  });

  it("reports a finding for a fetch*Paginated function missing .range(", () => {
    const code = `
export async function fetchItemsPaginated(page: number) {
  const { data } = await supabase.from('items').select('*')
  return data
}
`;
    const findings = scanFile("/fake/src/lib/api/items.ts", code);
    expect(findings.some((f) => f.pattern === "fetch*Paginated")).toBe(true);
  });

  it("does NOT report fetch*Paginated when .range( is present", () => {
    const code = `
export async function fetchItemsPaginated(page: number, pageSize: number) {
  const from = page * pageSize
  const { data } = await supabase.from('items').select('*').range(from, from + pageSize - 1)
  return data
}
`;
    const findings = scanFile("/fake/src/lib/api/items.ts", code);
    expect(findings.filter((f) => f.pattern === "fetch*Paginated")).toHaveLength(0);
  });

  it("reports a finding for createSignedUrl inside .map(", () => {
    const code = `
export async function getUrls(paths: string[]) {
  const urls = await Promise.all(
    paths.map(async (path) => {
      const { data } = await supabase.storage.from('bucket').createSignedUrl(path, 3600)
      return data.signedUrl
    })
  )
  return urls
}
`;
    const findings = scanFile("/fake/src/lib/api/storage.ts", code);
    expect(findings.some((f) => f.pattern === "createSignedUrl")).toBe(true);
  });

  it("reports a finding for fetchAllItems missing .range( or .limit(", () => {
    const code = `
export async function fetchAllItems() {
  const { data } = await supabase.from('items').select('id, name')
  return data
}
`;
    const findings = scanFile("/fake/src/lib/api/items.ts", code);
    expect(findings.some((f) => f.pattern === "unbounded-admin-fetch")).toBe(true);
  });

  it("does NOT report fetchAllItems when .limit( is present", () => {
    const code = `
export async function fetchAllItems() {
  const { data } = await supabase.from('items').select('id, name').limit(500)
  return data
}
`;
    const findings = scanFile("/fake/src/lib/api/items.ts", code);
    expect(findings.filter((f) => f.pattern === "unbounded-admin-fetch")).toHaveLength(0);
  });

  it("exits code 0 when scanner returns zero findings for clean code", () => {
    const code = `
export async function fetchItemsPaginated(page: number, size: number) {
  const { data } = await supabase.from('items').select('id, name').range(0, size)
  return data
}
export async function fetchItemById(id: string) {
  const { data } = await supabase.from('items').select('id, name').eq('id', id).single()
  return data
}
`;
    const findings = scanFile("/fake/src/lib/api/items.ts", code);
    expect(findings).toHaveLength(0);
  });
});
