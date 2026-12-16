import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Abu } from "@/components/shared/Abu";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();
  const { profile } = useAuth();

  // Role-aware redirect: students go to /khoa-hoc, others go to /
  const homeLink = profile?.role === "student" ? "/khoa-hoc" : "/";

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bm-surface px-4 py-10">
      <div className="max-w-md w-full rounded-tile border-2 border-bm-ink bg-bm-white shadow-hard-l p-8 text-center flex flex-col items-center gap-4">
        <Abu expression="encourage" size={138} title="Mèo Abu động viên" />
        <p className="font-display text-5xl font-extrabold text-bm-orange-dark bm-tabular">404</p>
        <h1 className="font-display text-[26px] font-extrabold text-bm-ink">
          Trang không tìm thấy
        </h1>
        <p className="text-sm text-bm-ink-muted bm-prose">
          Đường dẫn bạn vừa mở không tồn tại hoặc đã được chuyển đi.
        </p>
        <Button asChild className="mt-1">
          <Link to={homeLink}>Về trang chủ</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
