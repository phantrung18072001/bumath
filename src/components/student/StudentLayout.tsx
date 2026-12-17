import { useLocation, Link, NavLink } from "react-router-dom";
import {
  Home,
  PlaySquare,
  Target,
  MessageSquare,
  CreditCard,
  Flag,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { AppTopBar } from "@/components/shared/AppTopBar";
import { BRAND_CONFIG } from "@/lib/config/brand";
import {
  STUDENT_BOTTOM_NAV,
  STUDENT_SIDEBAR_NAV,
  isFocusedExamRoute,
  type StudentNavIcon,
} from "@/lib/config/navigation";
import { useShellStatus } from "@/lib/hooks/useShellStatus";
import { cn } from "@/lib/utils";

interface StudentLayoutProps {
  children: React.ReactNode;
  plainBackground?: boolean;
  fullBleed?: boolean;
  focused?: boolean;
  newExamCount?: number;
}

const SIDEBAR_ICONS: Record<StudentNavIcon, typeof Home> = {
  home: Home,
  courses: PlaySquare,
  goal: Target,
  qa: MessageSquare,
  payment: CreditCard,
  exam: Flag,
};

export default function StudentLayout({
  children,
  fullBleed = false,
  focused,
  newExamCount,
}: StudentLayoutProps) {
  const { profile } = useAuth();
  const location = useLocation();
  const isFocused = focused ?? isFocusedExamRoute(location.pathname);

  const { examBanner, newExamCount: liveNewExamCount } = useShellStatus({
    enabled: !isFocused && profile?.role === "student",
    countEnabled: !isFocused && Boolean(profile),
    newExamCountOverride: newExamCount,
  });

  if (isFocused) {
    return (
      <div className="h-screen overflow-hidden flex flex-col bg-bm-surface text-bm-ink app-student">
        <main className="flex-1 min-h-0 overflow-y-auto">{children}</main>
      </div>
    );
  }

  const statusDotClass =
    examBanner.state === "open"
      ? "bg-bm-green"
      : examBanner.state === "done"
        ? "bg-bm-yellow"
        : "bg-bm-ink-muted";

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-bm-surface text-bm-ink app-student">
      <AppTopBar mode="student" newExamCount={liveNewExamCount} />

      <div className="flex flex-1 min-h-0 min-w-0">
        <aside className="hidden lg:flex lg:flex-col w-[264px] shrink-0 overflow-y-auto bg-bm-white border-r border-bm-line p-3 gap-3">
          <Link
            to="/de-thi"
            className="block rounded-card bg-bm-orange border-2 border-bm-ink shadow-hard-s bm-press p-3.5 text-bm-ink"
          >
            <div className="flex items-start gap-2">
              <Flag className="h-4 w-4 text-bm-ink mt-0.5 shrink-0" aria-hidden="true" />
              <span className="font-display text-[16px] font-extrabold leading-snug text-bm-ink">
                Thi thử định kỳ, mô phỏng thực chiến
              </span>
            </div>
            <div className="mt-2.5 rounded-ctl bg-bm-white border border-bm-ink px-2.5 py-2 flex items-start gap-2 text-xs font-semibold text-bm-ink">
              <span
                className={cn("h-2.5 w-2.5 rounded-full mt-0.5 shrink-0", statusDotClass)}
                aria-hidden="true"
              />
              <span className="leading-snug">{examBanner.text}</span>
            </div>
          </Link>

          <nav aria-label="Điều hướng học sinh" className="space-y-1">
            {STUDENT_SIDEBAR_NAV.map((item) => {
              const Icon = SIDEBAR_ICONS[item.icon];
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "min-h-[44px] flex items-center gap-3 rounded-ctl px-3.5 py-2.5 text-[15px] transition-colors",
                      isActive
                        ? "bg-bm-ink text-bm-white font-bold"
                        : "text-bm-ink hover:bg-bm-orange-light font-semibold",
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-auto pt-3 border-t border-bm-line px-2">
            <a
              href={BRAND_CONFIG.support.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-bm-ink-muted hover:text-bm-orange-dark leading-relaxed transition-colors"
            >
              {BRAND_CONFIG.support.sidebarHint}
            </a>
          </div>
        </aside>

        <main
          className={cn(
            "flex-1 min-h-0 min-w-0",
            fullBleed ? "overflow-hidden flex flex-col" : "overflow-y-auto",
          )}
        >
          {fullBleed ? (
            children
          ) : (
            <div className="mx-auto w-full max-w-[1120px] px-4 tab:px-6 py-5 tab:py-6 pb-24 lg:pb-8">
              {children}
            </div>
          )}
        </main>
      </div>

      <nav
        aria-label="Điều hướng nhanh"
        className="fixed inset-x-0 bottom-0 z-30 lg:hidden bg-bm-white border-t-2 border-bm-ink pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 items-center h-[68px] px-1.5">
          {STUDENT_BOTTOM_NAV.map((item) => {
            const Icon = SIDEBAR_ICONS[item.icon];
            if (item.featured) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="min-h-[44px] min-w-[44px] py-1.5 flex flex-col items-center justify-center gap-1 rounded-ctl px-1 text-[11px] font-bold text-bm-ink"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={cn(
                          "h-8 w-8 rounded-full border-2 border-bm-ink shadow-hard-s flex items-center justify-center transition-colors",
                          isActive ? "bg-bm-ink text-bm-white" : "bg-bm-orange text-bm-ink",
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="leading-[1.3]">{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "min-h-[44px] min-w-[44px] py-1.5 flex flex-col items-center justify-center gap-1 rounded-ctl px-1 text-[11px] transition-colors",
                    isActive
                      ? "bg-bm-orange-light text-bm-orange-dark font-bold"
                      : "text-bm-ink-muted hover:text-bm-ink font-semibold",
                  )
                }
              >
                <span className="h-8 flex items-center justify-center">
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                </span>
                <span className="truncate max-w-full leading-[1.3]">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
