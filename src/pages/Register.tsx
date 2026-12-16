import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, MailCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { AuthShell } from "@/components/auth/AuthShell";
import { isValidEmail, isValidVnPhone } from "@/lib/validators";
import {
  getPostAuthRoute,
  PHONE_ALREADY_REGISTERED_CODE,
  signUpStudent,
} from "@/lib/api/auth";
import { useAuth } from "@/contexts/AuthContext";

const registerSchema = z
  .object({
    email: z
      .string()
      .trim()
      .refine(isValidEmail, { message: "Email chưa đúng định dạng (VD: ten@gmail.com)." }),
    phone: z
      .string()
      .refine(isValidVnPhone, { message: "Số điện thoại chưa hợp lệ (VD: 0912345678)." }),
    fullName: z.string().trim().min(1, "Bạn vui lòng nhập họ tên học sinh."),
    yearOfBirth: z.coerce
      .number({ invalid_type_error: "Bạn vui lòng chọn năm sinh." })
      .min(1990, "Năm sinh không hợp lệ.")
      .max(2020, "Năm sinh không hợp lệ."),
    address: z.string().trim().min(1, "Bạn vui lòng nhập tỉnh/thành hoặc địa chỉ."),
    password: z.string().min(8, "Mật khẩu cần có ít nhất 8 ký tự."),
    confirmPassword: z.string(),
    parentConsent: z.boolean().refine((v) => v === true, {
      message: "Bạn cần xác nhận phụ huynh đã đồng ý trước khi tạo tài khoản.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận chưa khớp.",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
  const navigate = useNavigate();
  const { user, loading, profile } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [awaitingEmailConfirm, setAwaitingEmailConfirm] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      phone: "",
      fullName: "",
      yearOfBirth: undefined,
      address: "",
      password: "",
      confirmPassword: "",
      parentConsent: false,
    },
  });

  const {
    formState: { isSubmitting },
  } = form;

  useEffect(() => {
    if (!loading && user && profile) {
      navigate(getPostAuthRoute(profile.role));
    }
  }, [user, loading, profile, navigate]);

  const onSubmit = async (values: RegisterFormValues) => {
    const { data, error } = await signUpStudent({
      email: values.email,
      phone: values.phone,
      fullName: values.fullName,
      yearOfBirth: values.yearOfBirth,
      address: values.address,
      password: values.password,
    });

    if (error) {
      if (error.message === PHONE_ALREADY_REGISTERED_CODE) {
        form.setError("phone", {
          message: "Số điện thoại này đã được đăng ký. Bạn hãy đăng nhập hoặc dùng số khác.",
        });
        toast.error("Số điện thoại này đã được đăng ký.");
        return;
      }
      const msg = error.message.toLowerCase();
      if (msg.includes("network") || msg.includes("fetch")) {
        toast.error("Lỗi kết nối mạng. Bạn kiểm tra mạng rồi thử lại nhé.");
      } else if (msg.includes("already registered") || msg.includes("already exists")) {
        form.setError("email", {
          message: "Email này đã có tài khoản. Bạn thử đăng nhập hoặc bấm Quên mật khẩu nhé.",
        });
        toast.error("Email này đã có tài khoản. Bạn thử đăng nhập hoặc bấm Quên mật khẩu nhé.");
      } else {
        toast.error(error.message);
      }
      return;
    }

    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      form.setError("email", {
        message: "Email này đã có tài khoản. Bạn thử đăng nhập hoặc bấm Quên mật khẩu nhé.",
      });
      toast.error("Email này đã có tài khoản. Bạn thử đăng nhập hoặc bấm Quên mật khẩu nhé.");
      return;
    }

    if (data?.session) {
      toast.success("Tạo tài khoản thành công! Bạn có thể học thử và xem đề ngay.");
    } else {
      setAwaitingEmailConfirm(true);
    }
  };

  if (awaitingEmailConfirm) {
    return (
      <AuthShell
        title="Kiểm tra hộp thư của bạn"
        subtitle="Tài khoản BuMath-X đã được tạo"
      >
        <div className="flex flex-col items-center text-center gap-4">
          <div className="h-14 w-14 rounded-full bg-bm-green-light border-2 border-bm-green-dark flex items-center justify-center">
            <MailCheck className="h-7 w-7 text-bm-green-dark" aria-hidden="true" />
          </div>
          <p className="text-sm text-bm-ink-muted leading-relaxed">
            Hệ thống đã gửi thư xác nhận tới{" "}
            <strong className="text-bm-ink">{form.getValues("email")}</strong>. Bạn mở thư bấm liên
            kết để kích hoạt rồi đăng nhập nhé.
          </p>
          <Button asChild className="w-full min-h-11 font-bold">
            <Link to="/dang-nhap">Đến trang đăng nhập</Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Tạo tài khoản BuMath-X"
      subtitle="Vào học ngay ở mức miễn phí — ôn thi vào lớp 10"
      maxWidthClass="max-w-[540px]"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-bm-ink">Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="email"
                      placeholder="ten@gmail.com"
                      disabled={isSubmitting}
                      className="min-h-11"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-bm-ink">
                    Số điện thoại
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      autoComplete="tel"
                      placeholder="0912 345 678"
                      disabled={isSubmitting}
                      className="min-h-11"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-semibold text-bm-ink">Họ tên học sinh</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    autoComplete="name"
                    placeholder="Nguyễn Minh An"
                    disabled={isSubmitting}
                    className="min-h-11"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="yearOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-bm-ink">Năm sinh</FormLabel>
                  <Select
                    disabled={isSubmitting}
                    onValueChange={(val) => field.onChange(Number(val))}
                    value={field.value ? String(field.value) : ""}
                  >
                    <FormControl>
                      <SelectTrigger className="min-h-11 border-2 border-input bg-bm-white">
                        <SelectValue placeholder="Chọn năm sinh" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Array.from({ length: 31 }, (_, i) => 2020 - i).map((year) => (
                        <SelectItem key={year} value={String(year)}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-bm-ink">
                    Tỉnh / Thành phố
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="Hà Nội"
                      disabled={isSubmitting}
                      className="min-h-11"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-bm-ink">Mật khẩu</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        disabled={isSubmitting}
                        className="pr-12 min-h-11"
                        {...field}
                      />
                    </FormControl>
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-lg text-bm-ink-muted hover:text-bm-ink"
                      aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold text-bm-ink">
                    Xác nhận mật khẩu
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        disabled={isSubmitting}
                        className="pr-12 min-h-11"
                        {...field}
                      />
                    </FormControl>
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-lg text-bm-ink-muted hover:text-bm-ink"
                      aria-label={showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="parentConsent"
            render={({ field }) => (
              <FormItem className="rounded-ctl border border-bm-line bg-bm-surface px-3.5 py-3">
                <div className="flex items-start gap-3">
                  <FormControl>
                    <Checkbox
                      id="parent-consent"
                      checked={field.value}
                      onCheckedChange={(checked) => field.onChange(checked === true)}
                      disabled={isSubmitting}
                      className="mt-1 h-5 w-5 border-2 border-bm-ink data-[state=checked]:bg-bm-orange data-[state=checked]:text-bm-ink"
                    />
                  </FormControl>
                  <label
                    htmlFor="parent-consent"
                    className="text-sm text-bm-ink leading-snug cursor-pointer select-none min-h-11 flex items-center"
                  >
                    Phụ huynh đã biết và đồng ý cho mình tạo tài khoản học tập trên BuMath-X.
                  </label>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full min-h-11 font-bold" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />}
            Tạo tài khoản
          </Button>
        </form>
      </Form>

      <p className="mt-5 text-center text-sm text-bm-ink-muted">
        Đã có tài khoản?{" "}
        <Link to="/dang-nhap" className="font-bold text-bm-orange-dark hover:underline">
          Đăng nhập
        </Link>
      </p>
    </AuthShell>
  );
}
