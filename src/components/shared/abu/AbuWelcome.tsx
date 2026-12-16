import { AbuBase, type AbuArtProps } from "./AbuBase";

export function AbuWelcome(props: AbuArtProps) {
  return (
    <AbuBase expression="welcome" {...props}>
      <path d="M96 78 L104 62" stroke="#3B2412" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="105" cy="58" r="6" fill="#FFB066" stroke="#3B2412" strokeWidth="2.5" />
      <path d="M52 63 Q60 70 68 63" stroke="#3B2412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </AbuBase>
  );
}
