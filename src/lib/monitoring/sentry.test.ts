import { shouldInitMonitoring, sanitizeSentryEvent } from "./sentry";
import type { Event } from "@sentry/react";

describe("Sentry monitoring", () => {
  describe("shouldInitMonitoring", () => {
    it("returns false when DSN is empty string", () => {
      expect(shouldInitMonitoring({ dsn: "", prod: true })).toBe(false);
    });

    it("returns false when not in production even if DSN is set", () => {
      expect(
        shouldInitMonitoring({ dsn: "https://example@sentry.io/1", prod: false })
      ).toBe(false);
    });

    it("returns true when DSN is set and prod is true", () => {
      expect(
        shouldInitMonitoring({ dsn: "https://example@sentry.io/1", prod: true })
      ).toBe(true);
    });

    it("returns false when DSN is undefined", () => {
      expect(shouldInitMonitoring({ dsn: undefined, prod: true })).toBe(false);
    });
  });

  describe("sanitizeSentryEvent — VITE_SENTRY_DSN gated PII scrubbing", () => {
    it("removes user identity from event", () => {
      const event: Event = {
        user: { id: "123", email: "hoc.sinh@bumath.vn", username: "test" },
      };
      const result = sanitizeSentryEvent(event);
      expect(result?.user).toEqual({});
    });

    it("scrubs 'phone' field from extra", () => {
      const event: Event = { extra: { phone: "0901234567", other: "safe" } };
      const result = sanitizeSentryEvent(event);
      expect((result?.extra as Record<string, unknown>).phone).toBe("[Filtered]");
      expect((result?.extra as Record<string, unknown>).other).toBe("safe");
    });

    it("scrubs 'sdt' field from extra", () => {
      const event: Event = { extra: { sdt: "0901234567" } };
      const result = sanitizeSentryEvent(event);
      expect((result?.extra as Record<string, unknown>).sdt).toBe("[Filtered]");
    });

    it("scrubs 'full_name' field from extra", () => {
      const event: Event = { extra: { full_name: "Nguyen Van A" } };
      const result = sanitizeSentryEvent(event);
      expect((result?.extra as Record<string, unknown>).full_name).toBe("[Filtered]");
    });

    it("scrubs 'submission', 'answer', and 'file_url' from extra", () => {
      const event: Event = {
        extra: { submission: "content", answer: "42", file_url: "https://example.com/file.pdf" },
      };
      const result = sanitizeSentryEvent(event);
      expect((result?.extra as Record<string, unknown>).submission).toBe("[Filtered]");
      expect((result?.extra as Record<string, unknown>).answer).toBe("[Filtered]");
      expect((result?.extra as Record<string, unknown>).file_url).toBe("[Filtered]");
    });

    it("returns the event (not null) after scrubbing", () => {
      const event: Event = { message: "test error" };
      expect(sanitizeSentryEvent(event)).not.toBeNull();
    });
  });
});
