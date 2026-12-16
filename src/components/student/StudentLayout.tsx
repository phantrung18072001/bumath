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
    newExamCountOverride: newExamCount,
  });

  if (isFocused) {
    return (
      <div className="h-screen overflow-hidden flex flex-col bg-bm-nen text-bm-muc app-student">
        <main className="flex-1 min-h-0 overflow-y-auto">{children}</main>
      </div>
    );
  }

  const statusDotClass =
    examBanner.state === "open"
      ? "bg-bm-la"
      : examBanner.state === "done"
        ? "bg-bm-vang"
        : "bg-bm-muc-nhat";

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-bm-nen text-bm-muc app-student">
      <AppTopBar mode="student" newExamCount={liveNewExamCount} />

      <div className="flex flex-1 min-h-0 min-w-0">
        <aside className="hidden lg:flex lg:flex-col w-[264px] shrink-0 overflow-y-auto bg-bm-trang border-r border-bm-vien p-3 gap-3">
          <Link
            to="/de-thi"
            className="block rounded-card bg-bm-cam border-2 border-bm-muc shadow-hard-s bm-press p-3.5 text-bm-muc"
          >
            <div className="flex items-start gap-2">
              <Flag className="h-4 w-4 text-bm-muc mt-0.5 shrink-0" aria-hidden="true" />
              <span className="font-display text-[16px] font-extrabold leading-snug text-bm-muc">
                Thi thử định kỳ, mô phỏng thực chiến
              </span>
            </div>
            <div className="mt-2.5 rounded-ctl bg-bm-trang border border-bm-muc px-2.5 py-2 flex items-start gap-2 text-xs font-semibold text-bm-muc">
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
                        ? "bg-bm-muc text-bm-trang font-bold"
                        : "text-bm-muc hover:bg-bm-cam-nhat font-semibold",
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-auto pt-3 border-t border-bm-vien px-2">
            <a
              href={BRAND_CONFIG.support.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-bm-muc-nhat hover:text-bm-cam-dam leading-relaxed transition-colors"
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
        className="fixed inset-x-0 bottom-0 z-30 lg:hidden bg-bm-trang border-t-2 border-bm-muc pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 items-end h-[64px] px-1">
          {STUDENT_BOTTOM_NAV.map((item) => {
            const Icon = SIDEBAR_ICONS[item.icon];
            if (item.featured) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-end pb-1 gap-0.5 text-[11px] font-bold text-bm-muc"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={cn(
                          "-mt-4 h-11 w-11 rounded-full border-2 border-bm-muc shadow-hard-s flex items-center justify-center transition-colors",
                          isActive ? "bg-bm-muc text-bm-trang" : "bg-bm-cam text-bm-muc",
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="leading-none">{item.label}</span>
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
                    "min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 rounded-ctl px-1 py-1 text-[11px] transition-colors",
                    isActive
                      ? "bg-bm-cam-nhat text-bm-cam-dam font-bold"
                      : "text-bm-muc-nhat hover:text-bm-muc font-semibold",
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full leading-none">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
