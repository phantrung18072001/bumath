import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, KeyRound, Loader2, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthShell } from "@/components/auth/AuthShell";
import { supabase } from "@/lib/supabase";
import { updatePassword } from "@/lib/api/auth";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [checkingSession, setCheckingSession] = useState(true);
  const [hasRecoverySession, setHasRecoverySession] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session) setHasRecoverySession(true);
      setCheckingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" || (event === "SIGNED_IN" && !!session)) {
        setHasRecoverySession(true);
        setCheckingSession(false);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    if (password.length < 8) {
      setFormError("Mật khẩu mới cần có ít nhất 8 ký tự.");
      return;
    }

    if (password !== confirmPassword) {
      setFormError("Mật khẩu xác nhận chưa khớp.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await updatePassword(password);
      if (error) {
        setFormError("Liên kết đã hết hạn hoặc không hợp lệ. Bạn yêu cầu gửi lại thư mới nhé.");
        return;
      }
      await supabase.auth.signOut();
      toast.success("Đổi mật khẩu thành công! Bạn đăng nhập bằng mật khẩu mới nhé.");
      navigate("/dang-nhap", { replace: true });
    } catch {
      setFormError("Lỗi kết nối mạng. Bạn kiểm tra mạng rồi thử lại nhé.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (checkingSession) {
    return (
      <AuthShell title="Đặt lại mật khẩu" subtitle="Đang xác thực liên kết của bạn...">
        <div className="flex flex-col items-center justify-center py-6 gap-3">
          <Loader2 className="h-6 w-6 animate-spin text-bm-orange-dark" aria-hidden="true" />
          <p className="text-sm text-bm-ink-muted">Đang kiểm tra phiên đặt lại mật khẩu</p>
        </div>
      </AuthShell>
    );
  }

  if (!hasRecoverySession) {
    return (
      <AuthShell
        title="Liên kết đã hết hạn"
        subtitle="Liên kết đặt lại mật khẩu không hợp lệ hoặc đã được sử dụng"
      >
        <div className="flex flex-col items-center text-center gap-4">
          <div className="h-14 w-14 rounded-full bg-bm-red-light border-2 border-bm-red-dark flex items-center justify-center">
            <ShieldAlert className="h-7 w-7 text-bm-red-dark" aria-hidden="true" />
          </div>
          <p className="text-sm text-bm-ink-muted leading-relaxed">
            Bạn hãy quay lại màn hình Quên mật khẩu để nhận một liên kết mới nhé.
          </p>
          <Button asChild className="w-full min-h-11 font-bold">
            <Link to="/quen-mat-khau">Gửi lại yêu cầu đặt lại mật khẩu</Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Đặt mật khẩu mới"
      subtitle="Chọn mật khẩu mới có ít nhất 8 ký tự để bảo vệ tài khoản"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-bm-ink block" htmlFor="new-password">
            Mật khẩu mới
          </label>
          <div className="relative">
            <Input
              id="new-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
              className="pr-12 min-h-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-lg text-bm-ink-muted hover:text-bm-ink"
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-bm-ink block" htmlFor="confirm-new-password">
            Nhập lại mật khẩu mới
          </label>
          <Input
            id="confirm-new-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isSubmitting}
            className="min-h-11"
          />
        </div>

        {formError && (
          <div
            role="alert"
            className="rounded-ctl border border-bm-red-dark bg-bm-red-light px-3 py-2.5 text-sm font-medium text-bm-red-dark"
          >
            {formError}
          </div>
        )}

        <Button type="submit" className="w-full min-h-11 font-bold" disabled={isSubmitting}>
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />
          ) : (
            <KeyRound className="h-4 w-4 mr-2" aria-hidden="true" />
          )}
          Lưu mật khẩu mới
        </Button>
      </form>
    </AuthShell>
  );
}
