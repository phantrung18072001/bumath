import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Abu } from "@/components/shared/Abu";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  title: string;
  subtitle: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  maxWidthClass = "max-w-[440px]",
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-bm-surface bm-grid-paper text-bm-ink flex flex-col">
      <header className="h-[62px] bg-bm-orange border-b-2 border-bm-ink px-4 flex items-center justify-between text-bm-ink shrink-0">
        <Link
          to="/"
          aria-label={`Về trang chủ ${BRAND_CONFIG.name}`}
          className="inline-flex items-center gap-2 min-h-11 rounded-ctl"
        >
          <Abu expression="welcome" size={44} headOnly />
          <span className="font-display text-[22px] font-extrabold tracking-tight text-bm-ink">
            {BRAND_CONFIG.name}
          </span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-ctl bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Trang chủ</span>
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12 pb-24">
        <div className="mb-4 flex flex-col items-center text-center">
          <Abu expression="welcome" size={88} className="mb-2" />
          <h1 className="font-display text-[28px] sm:text-[32px] font-extrabold leading-tight text-bm-ink">
            {title}
          </h1>
          <p className="mt-1 text-sm sm:text-base text-bm-ink-muted max-w-md">{subtitle}</p>
        </div>

        <section
          aria-label={title}
          className={cn(
            "w-full rounded-tile border-2 border-bm-ink bg-bm-white shadow-hard-l p-6 sm:p-8",
            maxWidthClass,
          )}
        >
          {children}
        </section>
      </main>
    </div>
  );
}
