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
  const title =
    variant === "route" ? "Không thể hiển thị nội dung này" : "Đã có lỗi xảy ra";
  const message =
    variant === "route"
      ? "Vui lòng tải lại trang hoặc thử lại sau."
      : "Vui lòng tải lại trang hoặc quay lại sau.";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-2xl font-bold text-destructive">{title}</h1>
      <p className="text-muted-foreground">{message}</p>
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
