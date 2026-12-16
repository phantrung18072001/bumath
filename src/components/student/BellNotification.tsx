import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bell, Flag, MessageSquare } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getGradedUnviewed } from "@/lib/api/submissions";
import { getTeacherUnreadChatCount } from "@/lib/api/lesson-chat";
import { useAuth } from "@/contexts/AuthContext";

export default function BellNotification() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { data: items = [] } = useQuery({
    queryKey: ["graded-unviewed"],
    queryFn: getGradedUnviewed,
    refetchInterval: 60_000,
  });

  const { profile } = useAuth();
  const isTeacherOrAdmin = profile?.role === "teacher" || profile?.role === "admin";

  const { data: chatUnread = 0 } = useQuery({
    queryKey: ["teacher-chat-unread"],
    queryFn: getTeacherUnreadChatCount,
    refetchInterval: 60_000,
    enabled: isTeacherOrAdmin,
  });

  const totalCount = items.length + (isTeacherOrAdmin ? chatUnread : 0);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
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
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        className="relative min-h-[44px] min-w-[44px] rounded-full bg-bm-trang text-bm-muc border-2 border-bm-muc shadow-hard-s bm-press flex items-center justify-center"
        aria-label="Thông báo"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((prev) => !prev)}
      >
        <Bell className="h-5 w-5 text-bm-muc" aria-hidden="true" />
        {totalCount > 0 && (
          <span
            className="absolute -top-1 -right-1 bg-bm-do text-bm-trang border-2 border-bm-muc text-[11px] font-bold rounded-full min-w-[20px] h-5 px-1 flex items-center justify-center leading-none bm-tabular"
            aria-live="polite"
            data-testid="bell-badge"
          >
            {totalCount > 9 ? "9+" : totalCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Danh sách thông báo"
          className="absolute right-0 top-full mt-2 w-80 max-w-[calc(100vw-24px)] rounded-card border-2 border-bm-muc bg-bm-trang shadow-hard-m z-50 overflow-hidden text-bm-muc"
        >
          <div className="px-4 py-3 border-b border-bm-vien flex items-center justify-between">
            <p className="font-display text-lg font-bold text-bm-muc">Thông báo</p>
            {totalCount > 0 && (
              <span className="text-xs font-semibold text-bm-cam-dam bm-tabular">
                {totalCount > 9 ? "9+" : totalCount} mới
              </span>
            )}
          </div>

          {isTeacherOrAdmin && chatUnread > 0 && (
            <div className="px-4 py-3 border-b border-bm-vien bg-bm-cam-nhat flex items-start gap-2.5">
              <MessageSquare className="h-4 w-4 text-bm-cam-dam mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-bm-muc">Câu hỏi chưa trả lời</p>
                <p className="text-xs text-bm-muc-nhat mt-0.5">
                  {chatUnread > 9 ? "9+" : chatUnread} tin nhắn chờ trả lời. Mở bài học để xem chi tiết.
                </p>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-bm-do mt-1.5 shrink-0" aria-hidden="true" />
            </div>
          )}

          {items.length === 0 ? (
            <p className="px-4 py-6 text-sm text-bm-muc-nhat text-center leading-relaxed">
              Không có thông báo mới.
            </p>
          ) : (
            <ul className="max-h-80 overflow-y-auto divide-y divide-bm-vien">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/khoa-hoc/${item.lesson.chapter.course.slug}?lesson=${item.lesson.id}`}
                    className="flex items-start gap-2.5 px-4 py-3 hover:bg-bm-cam-nhat transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <Flag className="h-4 w-4 text-bm-cam-dam mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-bm-muc leading-snug truncate">
                        {item.lesson.chapter.course.title}
                      </p>
                      <p className="text-xs text-bm-muc-nhat leading-relaxed truncate">
                        {item.lesson.title} — Điểm: {item.score}/10
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-bm-do mt-1.5 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
