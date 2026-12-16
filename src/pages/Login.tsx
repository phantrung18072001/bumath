import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthShell } from "@/components/auth/AuthShell";
import { isValidEmail, isValidVnPhone } from "@/lib/validators";
import { getPostAuthRoute, signInWithIdentifier } from "@/lib/api/auth";
import { useAuth } from "@/contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { user, loading, profile } = useAuth();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [identifierError, setIdentifierError] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user && profile) {
      navigate(getPostAuthRoute(profile.role));
    }
  }, [user, loading, profile, navigate]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIdentifierError("");
    setFormError("");

    const trimmed = identifier.trim();
    if (!isValidEmail(trimmed) && !isValidVnPhone(trimmed)) {
      setIdentifierError(
        "Nhập email (VD: ten@gmail.com) hoặc số điện thoại Việt Nam hợp lệ (VD: 0912345678).",
      );
      return;
    }

    if (!password) {
      setFormError("Bạn chưa nhập mật khẩu.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await signInWithIdentifier(trimmed, password);

      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes("network") || msg.includes("fetch")) {
          setFormError("Lỗi kết nối mạng. Bạn kiểm tra mạng rồi thử lại nhé.");
        } else {
          setFormError("Email/số điện thoại hoặc mật khẩu chưa đúng. Bạn kiểm tra lại nhé.");
        }
      }
    } catch {
      setFormError("Lỗi kết nối mạng. Bạn kiểm tra mạng rồi thử lại nhé.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Đăng nhập BuMath-X"
      subtitle="Tiếp tục lộ trình ôn thi vào lớp 10 cùng mèo Abu"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-bm-ink block" htmlFor="identifier">
            Email hoặc số điện thoại
          </label>
          <Input
            id="identifier"
            type="text"
            autoComplete="username"
            placeholder="ten@gmail.com hoặc 0912 345 678"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            disabled={isSubmitting}
            aria-invalid={!!identifierError}
            className="min-h-11"
          />
          {identifierError && (
            <p className="text-sm font-medium text-bm-red-dark">{identifierError}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label className="text-sm font-semibold text-bm-ink" htmlFor="password">
              Mật khẩu
            </label>
            <Link
              to="/quen-mat-khau"
              className="text-sm font-semibold text-bm-orange-dark hover:underline min-h-11 inline-flex items-center"
            >
              Quên mật khẩu?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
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

        {formError && (
          <div
            role="alert"
            className="rounded-ctl border border-bm-red-dark bg-bm-red-light px-3 py-2.5 text-sm font-medium text-bm-red-dark"
          >
            {formError}
          </div>
        )}

        <Button type="submit" className="w-full min-h-11 font-bold" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />}
          Đăng nhập
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-bm-ink-muted">
        Chưa có tài khoản?{" "}
        <Link to="/dang-ky" className="font-bold text-bm-orange-dark hover:underline">
          Đăng ký miễn phí
        </Link>
      </p>
    </AuthShell>
  );
}
