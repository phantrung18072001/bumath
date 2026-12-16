import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const PRESS_OUTLINE =
  "border-2 border-bm-muc shadow-hard-s bm-press aria-pressed:bg-bm-cam-nhat disabled:bg-bm-xam disabled:text-bm-muc-nhat disabled:border-bm-vien disabled:shadow-none";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: `bg-primary text-primary-foreground ${PRESS_OUTLINE}`,
        destructive:
          "bg-destructive text-destructive-foreground border-2 border-bm-muc shadow-hard-s bm-press disabled:bg-bm-xam disabled:text-bm-muc-nhat disabled:shadow-none",
        outline: `bg-bm-trang text-bm-muc ${PRESS_OUTLINE}`,
        secondary: `bg-bm-trang text-bm-muc ${PRESS_OUTLINE}`,
        ghost: "text-bm-muc hover:bg-accent hover:text-accent-foreground disabled:text-bm-muc-nhat",
        link: "text-bm-cam-dam underline-offset-4 hover:underline disabled:text-bm-muc-nhat",
        text: "text-bm-cam-dam underline-offset-4 hover:underline disabled:text-bm-muc-nhat",
      },
      size: {
        default: "min-h-11 px-4 py-2",
        sm: "bm-touch-sm px-3",
        lg: "h-14 px-8",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/** Icon-only buttons (size="icon") must pass an `aria-label`. */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
