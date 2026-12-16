import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, LayoutDashboard, LogOut, Menu, UserCircle, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Abu } from "@/components/shared/Abu";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { getPostAuthRoute } from "@/lib/api/auth";
import { useFreePreviewLink } from "@/hooks/useFreePreviewLink";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, profile, loading, signOut } = useAuth();
  const { href: trialHref } = useFreePreviewLink();
  const isAuthenticated = !loading && !!user;
  const dashboardRoute = getPostAuthRoute(profile?.role);

  const navItems = [
    { label: "Giới thiệu", to: "/gioi-thieu" },
    { label: "Học thử", to: trialHref },
    { label: "Kho đề đặc sắc", to: "/kho-de" },
    { label: "Học phí", to: "/#hoc-phi" },
  ];

  return (
    <header className="sticky top-0 z-40 h-[62px] bg-bm-orange border-b-2 border-bm-ink text-bm-ink">
      <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-3 px-4">
        <Link
          to="/"
          aria-label={`Trang chủ ${BRAND_CONFIG.name}`}
          className="inline-flex items-center gap-2 min-h-11 rounded-ctl shrink-0"
        >
          <Abu expression="welcome" size={44} headOnly />
          <span className="hidden xs:inline font-display text-[22px] font-extrabold tracking-tight text-bm-ink whitespace-nowrap">
            {BRAND_CONFIG.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Điều hướng công khai" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="inline-flex items-center min-h-11 rounded-ctl px-3 text-sm font-bold text-bm-ink transition-colors hover:bg-bm-white/70 whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop right actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {loading ? (
            <div className="h-11 w-32 rounded-ctl bg-bm-white/60 animate-pulse" />
          ) : isAuthenticated ? (
            <>
              <Button asChild size="sm" variant="secondary" className="min-h-11 px-4 font-bold">
                <Link to={dashboardRoute}>Vào học</Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-ctl bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press text-sm font-semibold"
                  >
                    <UserCircle className="h-4 w-4" aria-hidden="true" />
                    <span className="max-w-[120px] truncate">{profile?.full_name || "Tài khoản"}</span>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {profile?.role === "student" && (
                    <DropdownMenuItem asChild>
                      <Link to="/ho-so" className="cursor-pointer flex items-center gap-2 min-h-11">
                        <UserCircle className="h-4 w-4" aria-hidden="true" /> Hồ sơ
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {(profile?.role === "admin" || profile?.role === "teacher") && (
                    <DropdownMenuItem asChild>
                      <Link to={dashboardRoute} className="cursor-pointer flex items-center gap-2 min-h-11">
                        <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Cổng nội bộ
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => signOut()}
                    className="cursor-pointer flex items-center gap-2 min-h-11 text-bm-red-dark"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" /> Đăng xuất
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button asChild size="sm" variant="outline" className="min-h-11 px-4 font-bold">
                <Link to="/dang-nhap">Đăng nhập</Link>
              </Button>
              <Link
                to="/dang-ky"
                className="inline-flex items-center justify-center min-h-11 px-4 rounded-ctl bg-bm-ink text-bm-white border-2 border-bm-ink shadow-hard-s bm-press text-sm font-bold whitespace-nowrap"
              >
                Đăng ký
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center min-h-11 min-w-11 rounded-ctl bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press"
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile drawer panel */}
      {mobileOpen && (
        <div className="lg:hidden border-b-2 border-bm-ink bg-bm-white px-4 py-4 shadow-hard-m">
          <nav aria-label="Menu di động" className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="flex items-center min-h-11 rounded-ctl px-3 text-base font-bold text-bm-ink hover:bg-bm-orange-light"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-3 pt-3 border-t border-bm-line flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Button asChild className="w-full min-h-11 font-bold">
                  <Link to={dashboardRoute} onClick={() => setMobileOpen(false)}>
                    Vào học
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full min-h-11 text-bm-red-dark"
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
                  Đăng xuất
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Button asChild variant="outline" className="w-full min-h-11 font-bold">
                  <Link to="/dang-nhap" onClick={() => setMobileOpen(false)}>
                    Đăng nhập
                  </Link>
                </Button>
                <Button asChild className="w-full min-h-11 font-bold">
                  <Link to="/dang-ky" onClick={() => setMobileOpen(false)}>
                    Đăng ký
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
