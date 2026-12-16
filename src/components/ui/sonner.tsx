import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

// Light-only product: theme is pinned and cannot be overridden via props.
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-bm-white group-[.toaster]:text-bm-ink group-[.toaster]:border-2 group-[.toaster]:border-bm-ink group-[.toaster]:rounded-card group-[.toaster]:shadow-hard-m",
          description: "group-[.toast]:text-bm-ink-muted",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:border-2 group-[.toast]:border-bm-ink",
          cancelButton: "group-[.toast]:bg-bm-gray group-[.toast]:text-bm-ink",
          success: "group-[.toast]:border-bm-green",
          error: "group-[.toast]:border-bm-red-dark",
        },
      }}
      {...props}
      theme="light"
    />
  );
};

export { Toaster, toast };
