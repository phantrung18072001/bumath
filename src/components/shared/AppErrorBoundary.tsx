import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

type ErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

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

export function AppErrorBoundary({ children }: { children: ReactNode }) {
  return <ErrorBoundary fallback={<ErrorFallback />}>{children}</ErrorBoundary>;
}

export function RouteErrorBoundary() {
  return <ErrorFallback />;
}
