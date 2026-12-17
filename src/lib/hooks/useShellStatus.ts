import { useQuery } from "@tanstack/react-query";
import { fetchOpenExamSessionsForStudent, type StudentExamSession } from "@/lib/api/exams";
import { countNewExamBankPapers } from "@/lib/api/exam-bank";

export interface ExamBannerStatus {
  state: "open" | "done" | "idle";
  text: string;
}

function formatEndTime(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function deriveExamBannerStatus(
  sessions?: StudentExamSession[],
  _nowMs?: number,
): ExamBannerStatus {
  const list = sessions ?? [];
  const openSessions = list
    .filter((s) => s.status === "open")
    .sort((a, b) => new Date(a.ends_at).getTime() - new Date(b.ends_at).getTime());

  if (openSessions.length > 0) {
    const active = openSessions[0];
    const hhmm = formatEndTime(active.ends_at);
    return {
      state: "open",
      text: hhmm ? `${active.title} đang mở đến ${hhmm}` : "Đang mở thi thử",
    };
  }

  const doneSessions = list.filter((s) => s.status === "done");
  if (doneSessions.some((s) => s.score_10 != null)) {
    return { state: "done", text: "Đã có điểm thi thử" };
  }
  if (doneSessions.length > 0) {
    return { state: "done", text: "Đã nộp bài, chờ trả điểm" };
  }

  return { state: "idle", text: "Xem lịch các đợt thi thử" };
}

export function useShellStatus(options?: {
  enabled?: boolean;
  countEnabled?: boolean;
  newExamCountOverride?: number;
}) {
  const { data } = useQuery({
    queryKey: ["student-shell-exam-status"],
    queryFn: fetchOpenExamSessionsForStudent,
    staleTime: 60_000,
    retry: false,
    enabled: Boolean(options?.enabled),
  });

  const shouldFetchCount =
    (options?.countEnabled ?? Boolean(options?.enabled)) &&
    options?.newExamCountOverride === undefined;

  const { data: liveNewExamCount } = useQuery({
    queryKey: ["exam-bank-new-count"],
    queryFn: countNewExamBankPapers,
    staleTime: 60_000,
    retry: false,
    enabled: shouldFetchCount,
  });

  return {
    examBanner: deriveExamBannerStatus(data),
    newExamCount: options?.newExamCountOverride ?? liveNewExamCount ?? 0,
  };
}

