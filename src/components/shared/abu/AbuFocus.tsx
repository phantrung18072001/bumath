import { AbuBase, type AbuArtProps } from "./AbuBase";

export function AbuFocus(props: AbuArtProps) {
  return (
    <AbuBase expression="focus" {...props}>
      <circle cx="46" cy="44" r="10" fill="none" stroke="#3B2412" strokeWidth="2.5" />
      <circle cx="74" cy="44" r="10" fill="none" stroke="#3B2412" strokeWidth="2.5" />
      <path d="M56 44 L64 44" stroke="#3B2412" strokeWidth="2.5" />
      <path d="M92 84 L108 66" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
      <path d="M92 84 L108 66" stroke="#3B2412" strokeWidth="1.5" strokeLinecap="round" />
    </AbuBase>
  );
}
