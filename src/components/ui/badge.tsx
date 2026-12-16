import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/** Always render text (+ optional 14px Lucide icon); never convey state by color alone. */
const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[13px] font-semibold leading-[1.4] transition-colors focus:outline-none focus:ring-[3px] focus:ring-ring focus:ring-offset-2 [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "border-bm-muc bg-bm-cam text-bm-muc",
        secondary: "border-transparent bg-bm-xam text-bm-muc",
        destructive: "border-bm-do-dam bg-bm-do-nhat text-bm-do-dam",
        outline: "border-bm-vien text-bm-muc",
        cam: "border-bm-cam-dam bg-bm-cam-nhat text-bm-cam-dam",
        xanh: "border-bm-la-dam bg-bm-la-nhat text-bm-la-dam",
        do: "border-bm-do-dam bg-bm-do-nhat text-bm-do-dam",
        vang: "border-bm-vang-dam bg-bm-vang-nhat text-bm-vang-dam",
        xam: "border-bm-vien bg-bm-xam text-bm-muc",
        muc: "border-bm-muc bg-bm-muc text-bm-trang",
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
