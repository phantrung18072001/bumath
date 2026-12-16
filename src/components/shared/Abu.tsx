import { cn } from "@/lib/utils";
import { ABU_ART, type AbuExpression } from "./abu";

export type AbuProps = {
  expression?: AbuExpression;
  size?: 44 | 104 | 138 | number;
  headOnly?: boolean;
  sticker?: boolean;
  title?: string;
  className?: string;
};

export function Abu({ expression = "welcome", size = 104, headOnly = false, sticker = false, title, className }: AbuProps) {
  const Art = ABU_ART[expression];
  const a11y = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };
  return (
    <span
      className={cn("inline-block shrink-0", sticker && "bm-abu-sticker", className)}
      style={{ width: size, height: size }}
      {...a11y}
    >
      <Art headOnly={headOnly} />
    </span>
  );
}
