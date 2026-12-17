import { describe, expect, it } from "vitest";
import {
  VIETNAM_PROVINCES,
  getProvinceByCode,
  matchesAccentInsensitive,
  normalizeVietnamese,
} from "./provinces";

describe("provinces constants & Vietnamese normalization", () => {
  it("contains 34 current Vietnam provinces/municipalities with unique codes", () => {
    expect(VIETNAM_PROVINCES).toHaveLength(34);
    const codes = new Set(VIETNAM_PROVINCES.map((p) => p.code));
    expect(codes.size).toBe(34);
  });

  it("normalizes Vietnamese accents including đ/Đ", () => {
    expect(normalizeVietnamese("Đắk Lắk - Hà Nội")).toBe("dak lak - ha noi");
    expect(normalizeVietnamese("  THPT   chuyên   Đống Đa  ")).toBe("thpt chuyen dong da");
  });

  it("matches queries accent-insensitively", () => {
    expect(matchesAccentInsensitive("THPT chuyên Khoa học Tự nhiên", "khoa hoc tu nhien")).toBe(true);
    expect(matchesAccentInsensitive("Đề thi thử Đắk Lắk", "dak lak")).toBe(true);
    expect(matchesAccentInsensitive("Hà Nội", "")).toBe(true);
    expect(matchesAccentInsensitive("Hà Nội", "sai gon")).toBe(false);
  });

  it("looks up province by code", () => {
    expect(getProvinceByCode("ha-noi")?.name).toBe("Hà Nội");
    expect(getProvinceByCode("unknown")).toBeUndefined();
  });
});
