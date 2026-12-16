import { deriveExamBannerStatus } from "./useShellStatus";
import type { StudentExamSession } from "@/lib/api/exams";

function makeSession(overrides: Partial<StudentExamSession>): StudentExamSession {
  return {
    id: "s1",
    title: "Đợt 1",
    grade: "grade_9",
    session_type: "monthly",
    status: "open",
    duration_minutes: 90,
    starts_at: "2027-02-28T08:00:00",
    ends_at: "2027-02-28T22:00:00",
    score_10: null,
    ...overrides,
  };
}

describe("deriveExamBannerStatus", () => {
  it("returns open state with formatted HH:mm when an open session exists", () => {
    const res = deriveExamBannerStatus([
      makeSession({ title: "Đợt 2", ends_at: "2027-03-28T23:30:00" }),
      makeSession({ title: "Đợt 1", ends_at: "2027-02-28T22:05:00" }),
    ]);
    expect(res).toEqual({
      state: "open",
      text: "Đợt 1 đang mở đến 22:05",
    });
  });

  it("falls back to generic open text when ends_at is invalid", () => {
    const res = deriveExamBannerStatus([makeSession({ ends_at: "invalid-date" })]);
    expect(res).toEqual({ state: "open", text: "Đang mở thi thử" });
  });

  it("returns done with score when done session has score_10", () => {
    const res = deriveExamBannerStatus([makeSession({ status: "done", score_10: 7.5 })]);
    expect(res).toEqual({ state: "done", text: "Đã có điểm thi thử" });
  });

  it("returns done waiting when done session has null score_10", () => {
    const res = deriveExamBannerStatus([makeSession({ status: "done", score_10: null })]);
    expect(res).toEqual({ state: "done", text: "Đã nộp bài, chờ trả điểm" });
  });

  it("returns idle when no open or done sessions exist", () => {
    expect(deriveExamBannerStatus([])).toEqual({
      state: "idle",
      text: "Xem lịch các đợt thi thử",
    });
    expect(deriveExamBannerStatus([makeSession({ status: "closed" })])).toEqual({
      state: "idle",
      text: "Xem lịch các đợt thi thử",
    });
  });
});

