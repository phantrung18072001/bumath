import { AbuBase, type AbuArtProps } from "./AbuBase";

export function AbuEncourage(props: AbuArtProps) {
  return (
    <AbuBase expression="encourage" {...props}>
      <path d="M22 32 Q60 14 98 32" stroke="#3B2412" strokeWidth="2.5" fill="none" />
      <path d="M22 32 Q60 14 98 32 L98 38 Q60 20 22 38 Z" fill="#DC2626" stroke="#3B2412" strokeWidth="2" strokeLinejoin="round" />
      <path d="M38 38 L52 42 M82 38 L68 42" stroke="#3B2412" strokeWidth="2.5" strokeLinecap="round" />
    </AbuBase>
  );
}
