export type VietnamRegion = "north" | "central" | "south";

export interface VietnamProvince {
  code: string;
  name: string;
  region: VietnamRegion;
}

/**
 * 34 current provinces and centrally-governed cities of Vietnam
 * (aligned with SCHOOL-05 for Phase 27 DB synchronization).
 */
export const VIETNAM_PROVINCES: readonly VietnamProvince[] = [
  { code: "ha-noi", name: "Hà Nội", region: "north" },
  { code: "tp-ho-chi-minh", name: "TP. Hồ Chí Minh", region: "south" },
  { code: "hai-phong", name: "Hải Phòng", region: "north" },
  { code: "da-nang", name: "Đà Nẵng", region: "central" },
  { code: "can-tho", name: "Cần Thơ", region: "south" },
  { code: "hue", name: "Huế", region: "central" },
  { code: "cao-bang", name: "Cao Bằng", region: "north" },
  { code: "dien-bien", name: "Điện Biên", region: "north" },
  { code: "lai-chau", name: "Lai Châu", region: "north" },
  { code: "lang-son", name: "Lạng Sơn", region: "north" },
  { code: "nghe-an", name: "Nghệ An", region: "central" },
  { code: "quang-ninh", name: "Quảng Ninh", region: "north" },
  { code: "son-la", name: "Sơn La", region: "north" },
  { code: "thanh-hoa", name: "Thanh Hóa", region: "central" },
  { code: "ha-tinh", name: "Hà Tĩnh", region: "central" },
  { code: "tuyen-quang", name: "Tuyên Quang", region: "north" },
  { code: "lao-cai", name: "Lào Cai", region: "north" },
  { code: "thai-nguyen", name: "Thái Nguyên", region: "north" },
  { code: "phu-tho", name: "Phú Thọ", region: "north" },
  { code: "bac-ninh", name: "Bắc Ninh", region: "north" },
  { code: "hung-yen", name: "Hưng Yên", region: "north" },
  { code: "ninh-binh", name: "Ninh Bình", region: "north" },
  { code: "quang-tri", name: "Quảng Trị", region: "central" },
  { code: "quang-ngai", name: "Quảng Ngãi", region: "central" },
  { code: "gia-lai", name: "Gia Lai", region: "central" },
  { code: "khanh-hoa", name: "Khánh Hòa", region: "central" },
  { code: "lam-dong", name: "Lâm Đồng", region: "central" },
  { code: "dak-lak", name: "Đắk Lắk", region: "central" },
  { code: "dong-nai", name: "Đồng Nai", region: "south" },
  { code: "tay-ninh", name: "Tây Ninh", region: "south" },
  { code: "vinh-long", name: "Vĩnh Long", region: "south" },
  { code: "dong-thap", name: "Đồng Tháp", region: "south" },
  { code: "ca-mau", name: "Cà Mau", region: "south" },
  { code: "an-giang", name: "An Giang", region: "south" },
] as const;

export function normalizeVietnamese(text: string): string {
  return text
    .replace(/[đĐ]/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function matchesAccentInsensitive(haystack: string, query: string): boolean {
  const normalizedQuery = normalizeVietnamese(query);
  if (!normalizedQuery) return true;
  return normalizeVietnamese(haystack).includes(normalizedQuery);
}

export function getProvinceByCode(code: string): VietnamProvince | undefined {
  return VIETNAM_PROVINCES.find((p) => p.code === code);
}
