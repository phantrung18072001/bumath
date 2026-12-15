import * as Sentry from "@sentry/react";

export function shouldInitMonitoring({ dsn, prod }: { dsn?: string; prod: boolean }): boolean {
  return !!(dsn && prod);
}

const PII_FIELDS = ["phone", "sdt", "full_name", "submission", "answer", "file_url"];
let monitoringInitialized = false;

export function sanitizeSentryEvent(event: Sentry.Event): Sentry.Event | null {
  // Remove user identity
  if (event.user) {
    event.user = {};
  }

  // Scrub PII fields from all extra/context data
  const scrubObject = (obj: Record<string, unknown>): void => {
    for (const key of Object.keys(obj)) {
      if (PII_FIELDS.includes(key)) {
        obj[key] = "[Filtered]";
      } else if (obj[key] && typeof obj[key] === "object") {
        scrubObject(obj[key] as Record<string, unknown>);
      }
    }
  };

  if (event.extra) scrubObject(event.extra as Record<string, unknown>);
  if (event.contexts) scrubObject(event.contexts as Record<string, unknown>);

  return event;
}

export function captureReactBoundaryError(error: unknown, componentStack?: string | null): void {
  if (!shouldInitMonitoring({ dsn: import.meta.env.VITE_SENTRY_DSN, prod: import.meta.env.PROD })) {
    return;
  }

  initMonitoring();

  Sentry.withScope((scope) => {
    if (componentStack) {
      scope.setContext("react", { componentStack });
    }
    Sentry.captureException(error);
  });
}

export function initMonitoring(): void {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!shouldInitMonitoring({ dsn, prod: import.meta.env.PROD }) || monitoringInitialized) {
    return;
  }

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    tracesSampleRate: 0.1,
    beforeSend: sanitizeSentryEvent,
  });
  monitoringInitialized = true;
}
