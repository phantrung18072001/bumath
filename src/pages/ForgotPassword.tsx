import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthShell } from "@/components/auth/AuthShell";
import { isValidEmail } from "@/lib/validators";
import { requestPasswordReset } from "@/lib/api/auth";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmailError("");
    setFormError("");

    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setEmailError("Email chưa đúng định dạng (VD: ten@gmail.com).");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await requestPasswordReset(trimmed);
      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes("rate") || msg.includes("too many")) {
          setFormError("Bạn vừa gửi yêu cầu xong. Chờ khoảng 1 phút rồi thử lại nhé.");
        } else if (msg.includes("network") || msg.includes("fetch")) {
          setFormError("Lỗi kết nối mạng. Bạn kiểm tra mạng rồi thử lại nhé.");
        } else {
          setFormError("Không thể gửi thư lúc này. Bạn thử lại sau ít phút hoặc nhắn Hỗ trợ.");
        }
        return;
      }
      setSentTo(trimmed.toLowerCase());
    } catch {
      setFormError("Lỗi kết nối mạng. Bạn kiểm tra mạng rồi thử lại nhé.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (sentTo) {
    return (
      <AuthShell
        title="Đã gửi thư đặt lại mật khẩu"
        subtitle="Bạn kiểm tra hộp thư để đặt mật khẩu mới nhé"
      >
        <div className="flex flex-col items-center text-center gap-4">
          <div className="h-14 w-14 rounded-full bg-bm-green-light border-2 border-bm-green-dark flex items-center justify-center">
            <MailCheck className="h-7 w-7 text-bm-green-dark" aria-hidden="true" />
          </div>
          <p className="text-sm text-bm-ink-muted leading-relaxed">
            Nếu <strong className="text-bm-ink">{sentTo}</strong> đã đăng ký trên BuMath-X, bạn sẽ
            nhận được liên kết đặt lại mật khẩu trong vài phút (nhớ xem thêm mục Thư rác / Spam).
          </p>
          <div className="w-full space-y-2">
            <Button asChild className="w-full min-h-11 font-bold">
              <Link to="/dang-nhap">Quay lại đăng nhập</Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full min-h-11"
              onClick={() => setSentTo(null)}
            >
              Gửi lại bằng email khác
            </Button>
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Quên mật khẩu"
      subtitle="Nhập email bạn đã dùng khi đăng ký để nhận liên kết đặt lại mật khẩu"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-bm-ink block" htmlFor="reset-email">
            Email tài khoản
          </label>
          <Input
            id="reset-email"
            type="email"
            autoComplete="email"
            placeholder="ten@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            aria-invalid={!!emailError}
            className="min-h-11"
          />
          {emailError && <p className="text-sm font-medium text-bm-red-dark">{emailError}</p>}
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
          Gửi liên kết đặt lại mật khẩu
        </Button>
      </form>

      <p className="mt-4 text-xs text-bm-ink-muted leading-relaxed">
        Tài khoản cũ chỉ đăng ký bằng số điện thoại chưa gắn email? Bấm nút <strong>Hỗ trợ</strong>{" "}
        góc dưới phải để thầy hỗ trợ cấp lại mật khẩu nhé.
      </p>

      <p className="mt-4 text-center text-sm text-bm-ink-muted">
        Nhớ mật khẩu rồi?{" "}
        <Link to="/dang-nhap" className="font-bold text-bm-orange-dark hover:underline">
          Đăng nhập
        </Link>
      </p>
    </AuthShell>
  );
}
