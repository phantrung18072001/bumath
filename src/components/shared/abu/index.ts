import type { ComponentType } from "react";
import type { AbuArtProps } from "./AbuBase";
import type { AbuExpression } from "./abuForRatio";
import { AbuWelcome } from "./AbuWelcome";
import { AbuEncourage } from "./AbuEncourage";
import { AbuFocus } from "./AbuFocus";
import { AbuExcited } from "./AbuExcited";
import { AbuCelebrate } from "./AbuCelebrate";

export { abuForRatio } from "./abuForRatio";
export type { AbuExpression } from "./abuForRatio";
export type { AbuArtProps } from "./AbuBase";

// Swap real art by replacing entries of this map (e.g. () => <img src=... />). Consumers use <Abu/> only.
export const ABU_ART: Record<AbuExpression, ComponentType<AbuArtProps>> = {
  welcome: AbuWelcome,
  encourage: AbuEncourage,
  focus: AbuFocus,
  excited: AbuExcited,
  celebrate: AbuCelebrate,
};
