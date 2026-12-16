import { AbuBase, type AbuArtProps } from "./AbuBase";

export function AbuCelebrate(props: AbuArtProps) {
  return (
    <AbuBase expression="celebrate" {...props}>
      <path d="M42 22 L46 6 L53 16 L60 4 L67 16 L74 6 L78 22 Z" fill="#FACC15" stroke="#3B2412" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="12" cy="20" r="3" fill="#FF7A1A" />
      <circle cx="108" cy="24" r="3" fill="#15803D" />
      <circle cx="18" cy="70" r="3" fill="#DC2626" />
      <circle cx="104" cy="72" r="3" fill="#FF7A1A" />
      <circle cx="30" cy="8" r="2.5" fill="#15803D" />
      <circle cx="92" cy="6" r="2.5" fill="#DC2626" />
    </AbuBase>
  );
}
