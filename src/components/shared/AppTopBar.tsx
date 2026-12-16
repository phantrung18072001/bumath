import { Link, useNavigate } from "react-router-dom";
import { Menu, Star, X, UserCircle, Shield, ClipboardCheck, LogOut, Home } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Abu } from "@/components/shared/Abu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import BellNotification from "@/components/student/BellNotification";
import {
  BRAND_CONFIG,
  formatStudentCode,
  getInitials,
  getTuitionBadgeMeta,
} from "@/lib/config/brand";

export interface AppTopBarProps {
  mode?: "student" | "internal";
  newExamCount?: number;
  internalMenuOpen?: boolean;
  onToggleInternalMenu?: () => void;
}

export function AppTopBar({
  mode = "student",
  newExamCount = 0,
  internalMenuOpen = false,
  onToggleInternalMenu,
}: AppTopBarProps) {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  const brandDestination =
    mode === "internal"
      ? profile?.role === "teacher"
        ? "/quan-tri/cham-thi"
        : "/quan-tri/nguoi-dung"
      : "/trang-chu";

  const tuitionMeta = getTuitionBadgeMeta(profile?.tuition_status);
  const studentCode = formatStudentCode(profile?.id, profile?.student_code);
  const targetSchool = profile?.target_school_name?.trim() || "Chưa chọn trường mục tiêu";

  const handleLogout = async () => {
    await signOut();
    navigate("/dang-nhap");
  };

  return (
    <header className="h-[62px] bg-bm-orange border-b-2 border-bm-ink sticky top-0 z-30 flex items-center gap-2 tab:gap-3 px-3 tab:px-4 text-bm-ink shrink-0">
      <div className="flex items-center gap-2 tab:gap-3 min-w-0">
        {mode === "internal" && onToggleInternalMenu && (
          <button
            type="button"
            onClick={onToggleInternalMenu}
            aria-label={internalMenuOpen ? "Đóng menu quản trị" : "Mở menu quản trị"}
            aria-expanded={internalMenuOpen}
            className="lg:hidden min-h-[44px] min-w-[44px] rounded-ctl bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press flex items-center justify-center shrink-0"
          >
            {internalMenuOpen ? (
              <X className="h-5 w-5 text-bm-ink" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 text-bm-ink" aria-hidden="true" />
            )}
          </button>
        )}

        <Link
          to={brandDestination}
          aria-label={`Trang chủ ${BRAND_CONFIG.name}`}
          className="flex items-center gap-2 shrink-0 min-h-[44px] rounded-ctl"
        >
          <Abu expression="welcome" size={44} headOnly />
          <span className="hidden xs:inline font-display text-[22px] font-extrabold tracking-tight text-bm-ink whitespace-nowrap">
            {BRAND_CONFIG.name}
          </span>
        </Link>

        {mode === "student" ? (
          <Link
            to="/kho-de"
            className="min-h-[44px] inline-flex items-center gap-1.5 tab:gap-2 rounded-full bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press px-3 tab:px-4 shrink-0 max-w-full"
          >
            <Star className="h-4 w-4 text-bm-ink shrink-0" aria-hidden="true" />
            <span className="hidden tab:inline text-[14px] font-bold whitespace-nowrap">
              Các đề thi đặc sắc trên cả nước
            </span>
            <span className="tab:hidden text-[13px] font-bold whitespace-nowrap">
              Đề thi đặc sắc
            </span>
            {newExamCount > 0 && (
              <span
                data-testid="new-exam-badge"
                className="inline-flex items-center rounded-full bg-bm-red text-bm-white text-[12px] font-bold px-2 py-0.5 leading-none whitespace-nowrap bm-tabular"
              >
                <span className="hidden xs:inline">{newExamCount} đề mới</span>
                <span className="xs:hidden">{newExamCount}</span>
              </span>
            )}
          </Link>
        ) : (
          <Badge variant="ink" className="hidden sm:inline-flex shrink-0">
            {profile?.role === "admin" ? "Trang quản trị" : "Cổng tổ chấm"}
          </Badge>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2 shrink-0">
        {profile ? (
          <>
            <BellNotification />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Tài khoản"
                  className="min-h-[44px] min-w-[44px] rounded-full bg-bm-ink text-bm-white font-display font-bold text-sm border-2 border-bm-ink flex items-center justify-center shrink-0 hover:opacity-90"
                >
                  {getInitials(profile.full_name)}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-72 max-w-[calc(100vw-24px)] rounded-card border-2 border-bm-ink bg-bm-white shadow-hard-m p-0 overflow-hidden"
              >
                <div className="bg-bm-orange-light border-b border-bm-line px-4 py-3 space-y-1">
                  <p className="font-display font-bold text-base text-bm-ink truncate">
                    {profile.full_name || "Học viên"}
                  </p>
                  <p className="text-xs font-semibold text-bm-orange-dark bm-tabular">
                    Mã học sinh: {studentCode}
                  </p>
                  <p className="text-xs text-bm-ink-muted truncate">
                    Trường mục tiêu: {targetSchool}
                  </p>
                  <div className="pt-1">
                    <Badge variant={tuitionMeta.variant}>{tuitionMeta.label}</Badge>
                  </div>
                </div>

                <div className="p-1.5">
                  <DropdownMenuItem asChild>
                    <Link
                      to="/ho-so"
                      className="min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-bm-ink rounded-ctl cursor-pointer focus:bg-bm-orange-light"
                    >
                      <UserCircle className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                      Hồ sơ của tôi
                    </Link>
                  </DropdownMenuItem>

                  {mode === "student" && profile.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/quan-tri/nguoi-dung"
                        className="min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-bm-ink rounded-ctl cursor-pointer focus:bg-bm-orange-light"
                      >
                        <Shield className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                        Trang quản trị
                      </Link>
                    </DropdownMenuItem>
                  )}

                  {mode === "student" && profile.role === "teacher" && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/quan-tri/cham-thi"
                        className="min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-bm-ink rounded-ctl cursor-pointer focus:bg-bm-orange-light"
                      >
                        <ClipboardCheck className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                        Cổng tổ chấm
                      </Link>
                    </DropdownMenuItem>
                  )}

                  {mode === "internal" && (
                    <DropdownMenuItem asChild>
                      <Link
                        to="/trang-chu"
                        className="min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-bm-ink rounded-ctl cursor-pointer focus:bg-bm-orange-light"
                      >
                        <Home className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                        Khu học sinh
                      </Link>
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator className="bg-bm-line my-1" />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-sm font-semibold text-bm-red-dark rounded-ctl cursor-pointer focus:bg-bm-red-light focus:text-bm-red-dark"
                  >
                    <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Đăng xuất
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <Button asChild variant="outline" size="sm">
            <Link to="/dang-nhap">Đăng nhập</Link>
          </Button>
        )}
      </div>
    </header>
  );
}

