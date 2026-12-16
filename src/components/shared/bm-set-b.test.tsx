import { act, render, screen } from "@testing-library/react";
import { BmExamRoundCard } from "./BmExamRoundCard";
import { BmExamClock } from "./BmExamClock";
import { BmQuestionCell } from "./BmQuestionCell";
import { BmScoreSlip } from "./BmScoreSlip";
import { BmDayBar } from "./BmDayBar";

describe("BmExamRoundCard", () => {
  it.each([
    ["upcoming", "Sắp mở", true],
    ["open", "Đang mở", false],
    ["inProgress", "Đang làm bài", false],
    ["submitted", "Đã nộp", false],
    ["scored", "Đã có điểm", false],
    ["lockedByTuition", "Tạm khoá", true],
  ] as const)("%s shows %s", (state, text, disabled) => {
    render(<BmExamRoundCard title="Vòng 1" state={state} actionLabel="Vào thi" />);
    expect(screen.getByText(text)).toBeTruthy();
    expect((screen.getByRole("button", { name: "Vào thi" }) as HTMLButtonElement).disabled).toBe(disabled);
  });
  it("locked shows hint", () => {
    render(<BmExamRoundCard title="V" state="lockedByTuition" />);
    expect(screen.getByText("Hoàn thành học phí đợt này để mở đề.")).toBeTruthy();
  });
});

describe("BmExamClock", () => {
  it("formats time", () => {
    const { rerender } = render(<BmExamClock remainingSeconds={3725} />);
    expect(screen.getByText("1:02:05")).toBeTruthy();
    rerender(<BmExamClock remainingSeconds={725} />);
    expect(screen.getByText("12:05")).toBeTruthy();
  });
  it("phases", () => {
    const { container, rerender } = render(<BmExamClock remainingSeconds={301} />);
    expect(container.firstElementChild?.getAttribute("data-phase")).toBe("normal");
    rerender(<BmExamClock remainingSeconds={300} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("data-phase")).toBe("last5");
    expect(root.className).toContain("bg-bm-red-light");
    expect(root.className).toContain("text-bm-red-dark");
    expect(screen.getByText("5 phút cuối")).toBeTruthy();
    rerender(<BmExamClock remainingSeconds={60} uploadWindow />);
    expect(screen.getByText("Tải bài lên")).toBeTruthy();
    expect(root.className).toContain("bg-bm-yellow-light");
  });
  it("announces once via single live region", () => {
    const { container, rerender } = render(<BmExamClock remainingSeconds={400} />);
    expect(container.querySelectorAll("[aria-live]").length).toBe(1);
    expect(container.querySelector("[aria-live]")?.textContent).toBe("");
    rerender(<BmExamClock remainingSeconds={299} />);
    rerender(<BmExamClock remainingSeconds={298} />);
    expect(container.querySelector("[aria-live]")?.textContent).toBe("Còn 5 phút");
    expect(container.querySelector(".bm-tabular")?.getAttribute("aria-live")).toBeNull();
    rerender(<BmExamClock remainingSeconds={598} uploadWindow />);
    expect(container.querySelector("[aria-live]")?.textContent).toBe("Còn 10 phút để tải bài lên");
  });
});

describe("BmQuestionCell", () => {
  it("aria labels and icons", () => {
    const { container, rerender } = render(<BmQuestionCell number={3} hasFile flagged />);
    expect(screen.getByLabelText("Câu 3, đã tải bài, đã đánh dấu")).toBeTruthy();
    expect(container.querySelector("[data-icon=check]")).toBeTruthy();
    expect(container.querySelector("[data-icon=flag]")).toBeTruthy();
    rerender(<BmQuestionCell number={3} />);
    expect(screen.getByLabelText("Câu 3, chưa tải bài")).toBeTruthy();
    rerender(<BmQuestionCell number={3} hasFile selected />);
    const b = screen.getByLabelText("Câu 3, đã tải bài");
    expect(b.className).toContain("h-11 w-11");
    expect(b.getAttribute("aria-pressed")).toBe("true");
  });
});

describe("BmScoreSlip", () => {
  it("mid tier", () => {
    const { container } = render(<BmScoreSlip ratio={62.8} scoreLabel="6,3" />);
    expect(screen.getByText("6,3")).toBeTruthy();
    expect(screen.getByText(/62,8%/)).toBeTruthy();
    expect(screen.getByText(/Đang tiến bộ/)).toBeTruthy();
    expect(container.querySelector("[data-abu=focus]")).toBeTruthy();
    expect(container.querySelector("[role=meter]")?.getAttribute("aria-valuenow")).toBe("62.8");
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("data-tier")).toBe("orange");
    expect(root.className).toContain("bg-bm-orange-light");
    expect(container.querySelector("p.font-hand")).toBeNull();
  });
  it.each([
    [30, "red", "bg-bm-red-light", "encourage"],
    [50, "orange", "bg-bm-orange-light", "focus"],
    [65, "yellow", "bg-bm-yellow-light", "excited"],
    [70, "yellow", "bg-bm-yellow-light", "excited"],
    [80, "green", "bg-bm-green-light", "celebrate"],
    [85, "green", "bg-bm-green-light", "celebrate"],
  ])("ratio %s", (ratio, tier, tint, abu) => {
    const { container } = render(<BmScoreSlip ratio={ratio} scoreLabel="x" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("data-tier")).toBe(tier);
    expect(root.className).toContain(tint);
    expect(container.querySelector(`[data-abu=${abu}]`)).toBeTruthy();
  });
  it("caps at 100 and renders comment", () => {
    const { container } = render(<BmScoreSlip ratio={130} scoreLabel="10" comment="Em làm tốt, chú ý trình bày" />);
    expect(screen.getByText(/100%/)).toBeTruthy();
    expect(container.querySelector("[role=meter]")?.getAttribute("aria-valuenow")).toBe("100");
    const c = screen.getByText("Em làm tốt, chú ý trình bày");
    expect(c.className).toContain("font-hand");
    expect(c.className).toContain("text-[20px]");
    expect(c.className).toContain("text-bm-grade-red");
    expect(screen.getByText("10").className).toContain("text-[28px]");
  });
});

describe("BmDayBar", () => {
  it("ok", () => {
    render(<BmDayBar daysUsed={12} />);
    expect(screen.getByText("Còn 8 ngày")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("60");
  });
  it("overdue", () => {
    render(<BmDayBar daysUsed={23} />);
    expect(screen.getByText("Quá hạn 3 ngày")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });
  it("complete", () => {
    render(<BmDayBar daysUsed={5} complete />);
    expect(screen.getByText("Đã đủ")).toBeTruthy();
  });
});
