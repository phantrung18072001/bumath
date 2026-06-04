import { Component, type ErrorInfo } from "react";
import type React from "react";
import { Button } from "@/components/ui/button";

type ErrorBoundaryProps = {
  children: React.ReactNode;
  fallback: React.ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

type ErrorBoundaryVariant = "app" | "route";

function ErrorFallback({ variant }: { variant: ErrorBoundaryVariant }) {
  if (variant === "route") {
    return (
      <div
        className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center"
        role="alert"
      >
        <h2 className="text-lg font-semibold text-rose-700">
          Không thể hiển thị nội dung này
        </h2>
        <p className="mt-2 text-sm text-rose-600">
          Vui lòng tải lại trang hoặc thử lại sau.
        </p>
        <Button className="mt-4" onClick={() => window.location.reload()}>
          Tải lại trang
        </Button>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center"
      role="alert"
    >
      <h1 className="text-2xl font-bold text-destructive">Đã có lỗi xảy ra</h1>
      <p className="text-muted-foreground">Vui lòng tải lại trang hoặc quay lại sau.</p>
      <Button onClick={() => window.location.reload()}>Tải lại trang</Button>
    </div>
  );
}

function captureBoundaryError(error: Error, errorInfo: ErrorInfo): void {
  if (!(import.meta.env.PROD && import.meta.env.VITE_SENTRY_DSN)) {
    return;
  }

  void import("@/lib/monitoring/sentry").then(({ captureReactBoundaryError }) => {
    captureReactBoundaryError(error, errorInfo.componentStack);
  });
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    captureBoundaryError(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

function ErrorBoundaryBase({
  children,
  variant,
}: {
  children: React.ReactNode;
  variant: ErrorBoundaryVariant;
}) {
  return (
    <ErrorBoundary fallback={<ErrorFallback variant={variant} />}>
      {children}
    </ErrorBoundary>
  );
}

export function AppErrorBoundary({ children }: { children: React.ReactNode }) {
  return <ErrorBoundaryBase variant="app">{children}</ErrorBoundaryBase>;
}

export function RouteErrorBoundary({ children }: { children: React.ReactNode }) {
  return <ErrorBoundaryBase variant="route">{children}</ErrorBoundaryBase>;
}
