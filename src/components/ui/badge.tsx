import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/** Always render text (+ optional 14px Lucide icon); never convey state by color alone. */
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[13px] font-semibold leading-[1.4] transition-colors focus:outline-none focus:ring-[3px] focus:ring-ring focus:ring-offset-2 [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "border-bm-ink bg-bm-orange text-bm-ink",
        secondary: "border-transparent bg-bm-gray text-bm-ink",
        destructive: "border-bm-red-dark bg-bm-red-light text-bm-red-dark",
        outline: "border-bm-line text-bm-ink",
        orange: "border-bm-orange-dark bg-bm-orange-light text-bm-orange-dark",
        green: "border-bm-green-dark bg-bm-green-light text-bm-green-dark",
        red: "border-bm-red-dark bg-bm-red-light text-bm-red-dark",
        yellow: "border-bm-yellow-dark bg-bm-yellow-light text-bm-yellow-dark",
        gray: "border-bm-line bg-bm-gray text-bm-ink",
        ink: "border-bm-ink bg-bm-ink text-bm-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
