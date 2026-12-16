import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ExternalLink, MessageCircle, X } from "lucide-react";
import { Abu } from "@/components/shared/Abu";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { isFocusedExamRoute, isStudentShellRoute } from "@/lib/config/navigation";
import { cn } from "@/lib/utils";

export function FloatingSupportButton() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (isFocusedExamRoute(pathname)) {
    return null;
  }

  const hasZalo = Boolean(BRAND_CONFIG.support.zaloUrl);
  const hasFacebook = Boolean(BRAND_CONFIG.support.facebookUrl);
  if (!hasZalo && !hasFacebook) {
    return null;
  }

  const positionClass = isStudentShellRoute(pathname)
    ? "bottom-[84px] right-4 lg:bottom-6 lg:right-6"
    : "bottom-5 right-4 lg:bottom-6 lg:right-6";

  return (
    <div ref={containerRef} className={cn("fixed z-40 flex flex-col items-end", positionClass)}>
      {open && (
        <div
          role="dialog"
          aria-label={`Hỗ trợ ${BRAND_CONFIG.name}`}
          className="mb-3 w-[280px] max-w-[calc(100vw-32px)] rounded-tile border-2 border-bm-ink bg-bm-white shadow-hard-m p-4 text-bm-ink"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Abu expression="welcome" size={44} headOnly />
              <p className="font-display text-lg font-extrabold text-bm-ink truncate">
                Hỗ trợ {BRAND_CONFIG.name}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng hộp thoại hỗ trợ"
              className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 rounded-full flex items-center justify-center text-bm-ink hover:bg-bm-orange-light transition-colors shrink-0"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs text-bm-ink-muted mt-1">{BRAND_CONFIG.support.hoursNote}</p>

          <div className="mt-3 space-y-2.5">
            {hasZalo && (
              <a
                href={BRAND_CONFIG.support.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-bm-orange text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press min-h-[44px] rounded-ctl px-3.5 py-2.5 flex items-center justify-between gap-2 font-bold text-sm"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    Chat Zalo
                    <span className="block text-xs font-semibold bm-tabular">
                      {BRAND_CONFIG.support.phoneDisplay}
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}

            {hasFacebook && (
              <a
                href={BRAND_CONFIG.support.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-bm-white text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press min-h-[44px] rounded-ctl px-3.5 py-2.5 flex items-center justify-between gap-2 font-bold text-sm"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <MessageCircle className="h-4 w-4 text-bm-orange-dark shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    Facebook trang chủ
                    <span className="block text-xs font-semibold text-bm-ink-muted">
                      Fanpage {BRAND_CONFIG.name}
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 text-bm-ink-muted shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((prev) => !prev)}
        className="min-h-[44px] rounded-full bg-bm-orange text-bm-ink border-2 border-bm-ink shadow-hard-s bm-press px-4 font-display font-bold text-[15px] inline-flex items-center gap-2"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Hỗ trợ</span>
      </button>
    </div>
  );
}
