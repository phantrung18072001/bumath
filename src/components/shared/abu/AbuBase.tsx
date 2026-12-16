import type { ReactNode } from "react";
import type { AbuExpression } from "./abuForRatio";

export type AbuArtProps = { headOnly?: boolean; className?: string };

type AbuBaseProps = AbuArtProps & { expression: AbuExpression; children?: ReactNode };

const INK = "#3B2412";

export function AbuBase({ headOnly, expression, className, children }: AbuBaseProps) {
  return (
    <svg
      data-abu={expression}
      focusable="false"
      className={className}
      width="100%"
      height="100%"
      viewBox={headOnly ? "14 6 92 74" : "0 0 120 120"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        {/* body */}
        <ellipse cx="60" cy="92" rx="26" ry="22" fill="#FFB066" />
        <ellipse cx="60" cy="98" rx="14" ry="14" fill="#FFFFFF" />
        {/* ears */}
        <path d="M24 34 L28 8 L48 24 Z" fill="#FFB066" />
        <path d="M96 34 L92 8 L72 24 Z" fill="#FFB066" />
        {/* head */}
        <ellipse cx="60" cy="48" rx="38" ry="31" fill="#FFB066" />
        <ellipse cx="60" cy="58" rx="18" ry="13" fill="#FFFFFF" />
        {/* nose + mouth */}
        <path d="M57 53 L63 53 L60 57 Z" fill="#FF9DB5" />
        <path d="M60 57 Q55 63 50 60 M60 57 Q65 63 70 60" fill="none" />
      </g>
      <circle cx="38" cy="56" r="5" fill="#FF9DB5" />
      <circle cx="82" cy="56" r="5" fill="#FF9DB5" />
      <circle cx="46" cy="44" r="3.5" fill={INK} />
      <circle cx="74" cy="44" r="3.5" fill={INK} />
      {children}
    </svg>
  );
}
