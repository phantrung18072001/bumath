import { supabase } from "@/lib/supabase";
import type { AbuExpression } from "@/components/shared/abu";
import { formatPercent } from "@/lib/theme/format";

export type ScoreThresholdTier = "red" | "orange" | "yellow" | "green";

export interface ScoreThreshold {
  tier: ScoreThresholdTier;
  sort_order: number;
  min_ratio: number;
  max_ratio: number | null;
  bg_hex: string;
  text_hex: string;
  label: string;
  abu_expression: AbuExpression;
  advice: string;
  headline_specialized: string;
  headline_regular: string;
  updated_at?: string;
}

export interface ScoreThresholdUpdateInput {
  tier: ScoreThresholdTier;
  label: string;
  abu_expression: AbuExpression;
  advice: string;
  headline_specialized: string;
  headline_regular: string;
}

export const DEFAULT_SCORE_THRESHOLDS: readonly ScoreThreshold[] = [
  {
    tier: "red",
    sort_order: 1,
    min_ratio: 0,
    max_ratio: 50,
    bg_hex: "#DC2626",
    text_hex: "#FFFFFF",
    label: "Cần tăng tốc",
    abu_expression: "encourage",
    advice: "Abu tin bạn làm được. Ôn lại ngay các chuyên đề nền tảng, mỗi ngày một ít.",
    headline_specialized: "Bạn đang có {ratio}% đỗ chuyên. Cố lên nhé!",
    headline_regular: "Bạn đang có {ratio}% đạt mục tiêu vào lớp 10. Cố lên nhé!",
  },
  {
    tier: "orange",
    sort_order: 2,
    min_ratio: 50,
    max_ratio: 65,
    bg_hex: "#FF7A1A",
    text_hex: "#2A1A0E",
    label: "Đang tiến bộ",
    abu_expression: "focus",
    advice: "Nền tảng đã khá. Luyện thêm các dạng bài phân loại để bứt lên vùng vàng.",
    headline_specialized: "Bạn đang có {ratio}% đỗ chuyên rồi!",
    headline_regular: "Bạn đang có {ratio}% đạt mục tiêu vào lớp 10 rồi!",
  },
  {
    tier: "yellow",
    sort_order: 3,
    min_ratio: 65,
    max_ratio: 80,
    bg_hex: "#FACC15",
    text_hex: "#2A1A0E",
    label: "Khả quan",
    abu_expression: "excited",
    advice: "Cơ hội đang sáng. Rà kỹ lỗi trình bày để không mất điểm đáng tiếc.",
    headline_specialized: "Bạn đang có {ratio}% đỗ chuyên rồi!",
    headline_regular: "Bạn đang có {ratio}% đạt mục tiêu vào lớp 10 rồi!",
  },
  {
    tier: "green",
    sort_order: 4,
    min_ratio: 80,
    max_ratio: null,
    bg_hex: "#15803D",
    text_hex: "#FFFFFF",
    label: "Rất cao",
    abu_expression: "celebrate",
    advice: "Phong độ rất tốt. Giữ nhịp ôn này đến ngày thi chính thức.",
    headline_specialized: "Bạn đang có {ratio}% đỗ chuyên rồi!",
    headline_regular: "Bạn đang có {ratio}% đạt mục tiêu vào lớp 10 rồi!",
  },
] as const;

const SCORE_THRESHOLD_COLUMNS =
  "tier, sort_order, min_ratio, max_ratio, bg_hex, text_hex, label, abu_expression, advice, headline_specialized, headline_regular, updated_at";

export function resolveThresholdForRatio(
  ratio: number,
  thresholds: readonly ScoreThreshold[] = DEFAULT_SCORE_THRESHOLDS,
): ScoreThreshold {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(ratio) ? ratio : 0));
  const list = thresholds.length > 0 ? thresholds : DEFAULT_SCORE_THRESHOLDS;
  const sorted = [...list].sort((a, b) => a.sort_order - b.sort_order);

  const tier: ScoreThresholdTier =
    clamped < 50 ? "red" : clamped < 65 ? "orange" : clamped < 80 ? "yellow" : "green";

  return (
    sorted.find((item) => item.tier === tier) ??
    DEFAULT_SCORE_THRESHOLDS.find((item) => item.tier === tier)!
  );
}

export function formatThresholdHeadline(template: string, ratio: number): string {
  const formattedRatio = formatPercent(ratio).replace(/%$/, "");
  return template.replace(/\{ratio\}/g, formattedRatio);
}

export async function fetchScoreThresholds(): Promise<ScoreThreshold[]> {
  const { data, error } = await supabase
    .from("score_thresholds")
    .select(SCORE_THRESHOLD_COLUMNS)
    .order("sort_order", { ascending: true })
    .limit(4);

  if (error) throw error;
  const rows = (data ?? []) as ScoreThreshold[];
  if (rows.length === 0) return [...DEFAULT_SCORE_THRESHOLDS];
  return rows.map((row) => ({
    ...row,
    min_ratio: Number(row.min_ratio),
    max_ratio: row.max_ratio == null ? null : Number(row.max_ratio),
  }));
}

export async function updateScoreThresholds(
  items: ScoreThresholdUpdateInput[],
  updatedBy?: string | null,
): Promise<ScoreThreshold[]> {
  const nowIso = new Date().toISOString();
  await Promise.all(
    items.map(async (item) => {
      const { error } = await supabase
        .from("score_thresholds")
        .update({
          label: item.label.trim(),
          abu_expression: item.abu_expression,
          advice: item.advice.trim(),
          headline_specialized: item.headline_specialized.trim(),
          headline_regular: item.headline_regular.trim(),
          updated_at: nowIso,
          updated_by: updatedBy ?? null,
        })
        .eq("tier", item.tier);
      if (error) throw error;
    }),
  );

  return fetchScoreThresholds();
}

export async function resetScoreThresholdsToDefault(
  updatedBy?: string | null,
): Promise<ScoreThreshold[]> {
  return updateScoreThresholds(
    DEFAULT_SCORE_THRESHOLDS.map((item) => ({
      tier: item.tier,
      label: item.label,
      abu_expression: item.abu_expression,
      advice: item.advice,
      headline_specialized: item.headline_specialized,
      headline_regular: item.headline_regular,
    })),
    updatedBy,
  );
}
