import * as Sentry from "@sentry/react";
import { Button } from "@/components/ui/button";

function ErrorFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-bold text-destructive">Đã có lỗi xảy ra</h1>
      <p className="text-muted-foreground">
        Vui lòng tải lại trang hoặc quay lại sau.
      </p>
      <Button onClick={() => window.location.reload()}>Tải lại trang</Button>
    </div>
  );
}

export function AppErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <Sentry.ErrorBoundary fallback={<ErrorFallback />}>
      {children}
    </Sentry.ErrorBoundary>
  );
}
