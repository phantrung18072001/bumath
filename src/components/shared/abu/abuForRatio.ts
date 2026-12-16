export type AbuExpression = "welcome" | "encourage" | "focus" | "excited" | "celebrate";

export const abuForRatio = (r: number): AbuExpression =>
  r < 50 ? "encourage" : r < 65 ? "focus" : r < 80 ? "excited" : "celebrate";
