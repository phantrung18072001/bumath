import { useEffect, useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import {
  ClipboardCheck,
  MessageSquareText,
  CalendarClock,
  Users,
  School,
  BookMarked,
  Palette,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { AppTopBar } from "@/components/shared/AppTopBar";
import { INTERNAL_NAV_GROUPS, type InternalNavIcon } from "@/lib/config/navigation";

const INTERNAL_ICONS: Record<InternalNavIcon, typeof Users> = {
  grading: ClipboardCheck,
  qa: MessageSquareText,
  exams: CalendarClock,
  users: Users,
  courses: School,
  examBank: BookMarked,
  thresholds: Palette,
};

export default function AdminLayout({
  children,
  fullBleed = false,
}: {
  children: ReactNode;
  fullBleed?: boolean;
}) {
  const { profile } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const role = profile?.role === "admin" || profile?.role === "teacher" ? profile.role : null;
  const visibleGroups = role
    ? INTERNAL_NAV_GROUPS.filter((group) => group.roles.includes(role))
    : [];

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileNavOpen]);

  const renderGroups = (onItemClick?: () => void) => (
    <nav aria-label="Điều hướng nội bộ" className="space-y-5">
      {visibleGroups.map((group) => (
        <div key={group.title}>
          <p className="px-3 mb-1.5 text-[12px] font-bold uppercase tracking-wider text-bm-ink-muted">
            {group.title}
          </p>
          <div className="space-y-1">
            {group.items.map((item) => {
              const Icon = INTERNAL_ICONS[item.icon];
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onItemClick}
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
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-bm-surface text-bm-ink app-admin">
      <AppTopBar
        mode="internal"
        internalMenuOpen={mobileNavOpen}
        onToggleInternalMenu={!fullBleed ? () => setMobileNavOpen((v) => !v) : undefined}
      />

      <div className="flex flex-1 min-h-0 min-w-0">
        {!fullBleed && (
          <aside className="hidden lg:flex lg:flex-col w-[264px] shrink-0 overflow-y-auto bg-bm-white border-r border-bm-line p-3">
            {renderGroups()}
          </aside>
        )}

        {!fullBleed && mobileNavOpen && (
          <div
            className="lg:hidden fixed inset-x-0 top-[62px] bottom-0 z-20 bg-bm-ink/30"
            onClick={() => setMobileNavOpen(false)}
          >
            <aside
              className="bg-bm-white w-[264px] max-w-[85vw] h-full border-r-2 border-bm-ink p-3 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {renderGroups(() => setMobileNavOpen(false))}
            </aside>
          </div>
        )}

        <main
          className={cn(
            "flex-1 min-h-0 min-w-0",
            fullBleed ? "overflow-hidden flex flex-col" : "overflow-y-auto",
          )}
        >
          {fullBleed ? (
            children
          ) : (
            <div className="mx-auto w-full max-w-[1120px] px-4 tab:px-6 py-6">
              {children}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
