import { AbuBase, type AbuArtProps } from "./AbuBase";

export function AbuExcited(props: AbuArtProps) {
  return (
    <AbuBase expression="excited" {...props}>
      <circle cx="46" cy="44" r="6" fill="#FFFFFF" stroke="#3B2412" strokeWidth="2" />
      <circle cx="74" cy="44" r="6" fill="#FFFFFF" stroke="#3B2412" strokeWidth="2" />
      <circle cx="46" cy="44" r="3.5" fill="#3B2412" />
      <circle cx="74" cy="44" r="3.5" fill="#3B2412" />
      <path d="M12 16 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" fill="#FACC15" stroke="#3B2412" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M104 12 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" fill="#FACC15" stroke="#3B2412" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M60 2 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#FACC15" stroke="#3B2412" strokeWidth="1.5" strokeLinejoin="round" />
    </AbuBase>
  );
}
