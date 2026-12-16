import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import AdminLayout from "./components/admin/AdminLayout";
import StudentLayout from "./components/student/StudentLayout";
import ScrollToTop from "./components/shared/ScrollToTop";
import { Seo } from "./components/shared/Seo";
import { HelmetProvider } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { getSeoRoute } from "./lib/seo/routes";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "./lib/seo/structured-data";
import { AppErrorBoundary, RouteErrorBoundary } from "./components/shared/AppErrorBoundary";
import { RouteLoadingFallback } from "./components/shared/RouteLoadingFallback";
import { FloatingSupportButton } from "./components/shared/FloatingSupportButton";
import ComingSoonPage from "./pages/ComingSoonPage";

// Lazy-loaded pages — only bundled when navigated to
const UsersPage = lazy(() => import("./pages/admin/UsersPage"));
const CoursesPage = lazy(() => import("./pages/admin/CoursesPage"));
const SubmissionsPage = lazy(() => import("./pages/admin/SubmissionsPage"));
const GradingPage = lazy(() => import("./pages/admin/GradingPage"));
const PackagesPage = lazy(() => import("./pages/admin/PackagesPage"));
const ExamSessionsPage = lazy(() => import("./pages/admin/ExamSessionsPage"));
const ExamSessionDetailPage = lazy(() => import("./pages/admin/ExamSessionDetailPage"));
const TaiLieuAdminPage = lazy(() => import("./pages/admin/TaiLieuAdminPage"));
const StudentCoursesPage = lazy(() => import("./pages/student/CoursesPage"));
const StudentCourseDetailPage = lazy(() => import("./pages/student/CourseDetailPage"));
const StudentCataloguePage = lazy(() => import("./pages/student/CataloguePage"));
const ProfilePage = lazy(() => import("./pages/student/ProfilePage"));
const MockExamsPage = lazy(() => import("./pages/student/MockExamsPage"));
const MockExamAttemptPage = lazy(() => import("./pages/student/MockExamAttemptPage"));
const GioiThieu = lazy(() => import("./pages/GioiThieu"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const ThanhToan = lazy(() => import("./pages/ThanhToan"));
const HuongDan = lazy(() => import("./pages/HuongDan"));
const TaiLieuPage = lazy(() => import("./pages/TaiLieuPage"));
const UiShowcasePage = import.meta.env.DEV ? lazy(() => import("./pages/dev/UiShowcasePage")) : null;

function RouteSeo() {
  const location = useLocation();
  const route = getSeoRoute(location.pathname);
  if (!route) return null;
  const jsonLd =
    location.pathname === "/" ? [buildOrganizationJsonLd(), buildWebsiteJsonLd()] : undefined;
  return <Seo route={route} jsonLd={jsonLd} />;
}

const queryClient = new QueryClient();

function BoundedRoute({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return <RouteErrorBoundary key={location.pathname}>{children}</RouteErrorBoundary>;
}

const App = () => (
  <HelmetProvider>
  <AppErrorBoundary>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <RouteSeo />
        <ScrollToTop />
        <AuthProvider>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/dang-nhap" element={<Login />} />
            <Route path="/dang-ky" element={<Register />} />
            <Route path="/quen-mat-khau" element={<ForgotPassword />} />
            <Route path="/dat-lai-mat-khau" element={<ResetPassword />} />
            <Route path="/gioi-thieu" element={<GioiThieu />} />
            <Route path="/thanh-toan" element={<ThanhToan />} />
            <Route path="/huong-dan" element={<HuongDan />} />
            <Route path="/tai-lieu" element={<TaiLieuPage />} />
            {UiShowcasePage && <Route path="/__ui" element={<UiShowcasePage />} />}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="/quan-tri/nguoi-dung" element={<ProtectedRoute requiredRole="admin"><AdminLayout><UsersPage /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/khoa-hoc" element={<ProtectedRoute requiredRole="admin"><AdminLayout><CoursesPage /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/khoa-hoc/:courseSlug" element={<ProtectedRoute requiredRole="admin"><AdminLayout fullBleed><BoundedRoute><StudentCourseDetailPage isAdmin /></BoundedRoute></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/goi-hoc" element={<ProtectedRoute requiredRole="admin"><AdminLayout><PackagesPage /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/bai-nop" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AdminLayout><SubmissionsPage /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/bai-nop/:submissionId" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AdminLayout><GradingPage /></AdminLayout></ProtectedRoute>} />

            <Route path="/quan-tri/tai-lieu" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AdminLayout><TaiLieuAdminPage /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/de-thi" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AdminLayout><ExamSessionsPage /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/de-thi/:sessionId" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AdminLayout><BoundedRoute><ExamSessionDetailPage /></BoundedRoute></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/cham-thi" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AdminLayout><ComingSoonPage title="Chấm thi thử" description="Cổng chấm bài thi thử tự luận sẽ được mở ở giai đoạn tiếp theo." backTo="/quan-tri/de-thi" backLabel="Xem đợt thi" /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/hoi-dap" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AdminLayout><ComingSoonPage title="Hỏi đáp chờ trả lời" description="Hàng chờ giải đáp câu hỏi học sinh sẽ được mở ở giai đoạn tiếp theo." backTo="/quan-tri/de-thi" backLabel="Xem đợt thi" /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/kho-de" element={<ProtectedRoute requiredRole="admin"><AdminLayout><ComingSoonPage title="Quản lý kho đề" description="Công cụ đăng đề thi đặc sắc nhanh đang được hoàn thiện." backTo="/quan-tri/khoa-hoc" backLabel="Về khoá học" /></AdminLayout></ProtectedRoute>} />
            <Route path="/quan-tri/nguong-mau" element={<ProtectedRoute requiredRole="admin"><AdminLayout><ComingSoonPage title="Ngưỡng màu và mẫu câu" description="Cấu hình 4 mức ngưỡng tỉ lệ đỗ và lời nhắn đang được hoàn thiện." backTo="/quan-tri/nguoi-dung" backLabel="Về học viên" /></AdminLayout></ProtectedRoute>} />

            <Route path="/trang-chu" element={<ProtectedRoute><StudentLayout><ComingSoonPage title="Trang chủ BuMath-X" description="Trang chủ 4 ô và chọn trường mục tiêu sẽ ra mắt ở giai đoạn tiếp theo." backTo="/khoa-hoc" backLabel="Vào khoá học của tôi" /></StudentLayout></ProtectedRoute>} />
            <Route path="/kho-de" element={<StudentLayout><ComingSoonPage title="Các đề thi đặc sắc trên cả nước" description="Kho đề thi vào 10 chọn lọc đang được cập nhật." backTo="/khoa-hoc" backLabel="Về khoá học" /></StudentLayout>} />
            <Route path="/muc-tieu" element={<ProtectedRoute><StudentLayout><ComingSoonPage title="Mục tiêu và kết quả" description="Theo dõi tiến độ học và tỉ lệ đỗ mục tiêu sẽ sớm mở." backTo="/khoa-hoc" backLabel="Về khoá học" /></StudentLayout></ProtectedRoute>} />
            <Route path="/cau-hoi" element={<ProtectedRoute><StudentLayout><ComingSoonPage title="Câu hỏi của tôi" description="Danh sách mọi câu hỏi bạn gửi dưới video bài giảng sẽ hiển thị tại đây." backTo="/khoa-hoc" backLabel="Về khoá học" /></StudentLayout></ProtectedRoute>} />
            <Route path="/de-thi" element={<ProtectedRoute><MockExamsPage /></ProtectedRoute>} />
            <Route path="/de-thi/:sessionId" element={<ProtectedRoute><BoundedRoute><MockExamAttemptPage /></BoundedRoute></ProtectedRoute>} />
            <Route path="/khoa-hoc" element={<ProtectedRoute><StudentCoursesPage /></ProtectedRoute>} />
            <Route path="/khoa-hoc/:courseSlug" element={<BoundedRoute><StudentCourseDetailPage /></BoundedRoute>} />
            <Route path="/danh-muc" element={<StudentCataloguePage />} />
            <Route path="/ho-so" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <FloatingSupportButton />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </AppErrorBoundary>
  </HelmetProvider>
);

export default App;
