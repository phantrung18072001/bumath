import { cn } from "@/lib/utils";

export interface BmTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  variant?: "orange" | "white";
  href?: string;
  onClick?: () => void;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function BmTile({ variant = "white", href, onClick, title, description, icon, children, className, ...rest }: BmTileProps) {
  const cls = cn(
    "group flex min-h-11 w-full flex-col gap-2 rounded-tile border-2 border-bm-ink p-6 text-left text-bm-ink shadow-hard-l bm-press cursor-pointer focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2",
    variant === "orange" ? "bg-bm-orange bm-grid-paper" : "bg-bm-white",
    className,
  );
  const content = (
    <>
      {icon}
      <span className="font-display text-[22px] font-bold">{title}</span>
      {description && <span className="text-sm">{description}</span>}
      {children}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} {...rest}>
      {content}
    </button>
  );
}
