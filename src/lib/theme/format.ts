export function formatPercent(value: number, digits = 1): string {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  const fixed = clamped.toFixed(digits);
  const trimmed = fixed.includes(".") ? fixed.replace(/\.?0+$/, "") : fixed;
  return `${trimmed.replace(".", ",")}%`;
}

export function ratioLabel(value: number): string {
  if (value < 50) return "Cần cố gắng thêm";
  if (value < 65) return "Đang tiến bộ";
  if (value < 80) return "Khá tốt";
  return "Rất tốt";
}
