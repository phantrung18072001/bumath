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
            "group toast group-[.toaster]:bg-bm-trang group-[.toaster]:text-bm-muc group-[.toaster]:border-2 group-[.toaster]:border-bm-muc group-[.toaster]:rounded-card group-[.toaster]:shadow-hard-m",
          description: "group-[.toast]:text-bm-muc-nhat",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground group-[.toast]:border-2 group-[.toast]:border-bm-muc",
          cancelButton: "group-[.toast]:bg-bm-xam group-[.toast]:text-bm-muc",
          success: "group-[.toast]:border-bm-la",
          error: "group-[.toast]:border-bm-do-dam",
        },
      }}
      {...props}
      theme="light"
    />
  );
};

export { Toaster, toast };
