import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends Omit<React.ComponentProps<"input">, "size"> {
  /** md = 44px, lg = 56px (school select). */
  size?: "md" | "lg";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, size = "md", ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex w-full rounded-lg border-2 border-input bg-bm-white px-3 py-2 text-base text-bm-ink placeholder:text-bm-ink-muted file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:border-bm-ink focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-bm-gray disabled:text-bm-ink-muted aria-[invalid=true]:border-bm-red-dark",
        size === "lg" ? "h-14" : "min-h-11",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
