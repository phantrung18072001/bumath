import { fireEvent, render, screen } from "@testing-library/react";
import { BmEmptyState, EMPTY_COPY } from "./BmEmptyState";
import { BmSearchInput } from "./BmSearchInput";
import { BmTile } from "./BmTile";
import { BmLessonRow } from "./BmLessonRow";
import { BmVideoFrame } from "./BmVideoFrame";
import { BmQaItem } from "./BmQaItem";

describe("BmEmptyState", () => {
  it("renders copy, Abu and action", () => {
    const onAction = vi.fn();
    const { container } = render(<BmEmptyState {...EMPTY_COPY.noScore} expression="welcome" onAction={onAction} />);
    expect(screen.getByText("Bạn chưa có điểm nào")).toBeInTheDocument();
    expect(screen.getByText("Làm bài thi thử đầu tiên, điểm của bạn sẽ hiện ở đây.")).toBeInTheDocument();
    expect(container.querySelector("[aria-hidden='true'] svg, svg[aria-hidden='true']")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Xem đề thi" }));
    expect(onAction).toHaveBeenCalled();
  });
  it("has all four presets", () => {
    expect(Object.keys(EMPTY_COPY)).toEqual(["noScore", "noQuestion", "schoolNotFound", "noExamMatch"]);
  });
});

describe("BmSearchInput", () => {
  it("shows clear only with value", () => {
    const onClear = vi.fn();
    const { rerender } = render(<BmSearchInput value="" onChange={() => {}} onClear={onClear} />);
    expect(screen.queryByLabelText("Xoá nội dung tìm kiếm")).toBeNull();
    rerender(<BmSearchInput value="ams" onChange={() => {}} onClear={onClear} />);
    fireEvent.click(screen.getByLabelText("Xoá nội dung tìm kiếm"));
    expect(onClear).toHaveBeenCalled();
  });
  it("sizes and no results", () => {
    const { rerender } = render(<BmSearchInput value="" onChange={() => {}} size="lg" />);
    const input = screen.getByRole("searchbox");
    expect(input.className).toContain("h-14");
    expect(input.className).toContain("[&::-webkit-search-cancel-button]:hidden");
    expect(input).toHaveClass("border", "focus-visible:border-primary", "focus-visible:ring-1", "focus-visible:ring-primary");
    expect(input).not.toHaveClass("focus-visible:border-bm-ink");
    expect(input).not.toHaveClass("focus-visible:ring-ring");
    rerender(<BmSearchInput value="x" onChange={() => {}} noResults />);
    expect(screen.getByRole("searchbox").className).toContain("min-h-11");
    expect(screen.getByText("Không tìm thấy trường")).toBeInTheDocument();
  });
});

describe("BmTile", () => {
  it("renders anchor with variant classes", () => {
    render(<BmTile variant="orange" href="/x" title="Khoá học của tôi" />);
    const a = screen.getByRole("link");
    for (const c of ["border-2", "border-bm-ink", "shadow-hard-l", "rounded-tile", "bm-press", "bg-bm-orange", "bm-grid-paper", "min-h-11"]) expect(a.className).toContain(c);
  });
  it("white + button", () => {
    render(<BmTile title="T" />);
    const b = screen.getByRole("button");
    expect(b).toHaveAttribute("type", "button");
    expect(b.className).toContain("bg-bm-white");
  });
});

describe("BmLessonRow", () => {
  it.each([
    ["learned", "Đã học"],
    ["watching", "Đang xem"],
    ["unwatched", "Chưa học"],
    ["locked", "Đã khoá"],
  ] as const)("state %s", (state, label) => {
    render(<BmLessonRow title="Bài 1" kind="long" state={state} />);
    expect(screen.getByText(label)).toBeInTheDocument();
    expect(screen.getByText("Video dài")).toBeInTheDocument();
    const row = screen.getByRole("button");
    expect(row.className).toContain("min-h-11");
    if (state === "watching") expect(row.className).toContain("bg-bm-orange-light");
    if (state === "locked") expect(row).toHaveAttribute("aria-disabled", "true");
  });
  it("locked ignores click, short badge", () => {
    const onClick = vi.fn();
    render(<BmLessonRow title="B" kind="short" state="locked" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByText("Video ngắn")).toBeInTheDocument();
  });
});

describe("BmVideoFrame", () => {
  it("locked", () => {
    render(<BmVideoFrame state="locked" />);
    expect(screen.getByText("Mở khoá để xem")).toBeInTheDocument();
  });
  it("error retry", () => {
    const onRetry = vi.fn();
    render(<BmVideoFrame state="error" onRetry={onRetry} />);
    expect(screen.getByText("Không tải được video. Kiểm tra kết nối mạng rồi bấm Thử lại.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Thử lại" }));
    expect(onRetry).toHaveBeenCalled();
  });
  it("idle play", () => {
    const onPlay = vi.fn();
    render(<BmVideoFrame state="idle" onPlay={onPlay} />);
    fireEvent.click(screen.getByLabelText("Phát video"));
    expect(onPlay).toHaveBeenCalled();
  });
  it("playing renders children", () => {
    const { container } = render(<BmVideoFrame state="playing"><i>player</i></BmVideoFrame>);
    expect(screen.getByText("player")).toBeInTheDocument();
    expect(container.innerHTML).toContain("bg-bm-chalkboard");
    expect(container.innerHTML).toContain("bm-on-dark");
  });
});

describe("BmQaItem", () => {
  it("own pending with attachment", () => {
    const { container } = render(<BmQaItem author="Nguyễn An" own body="Câu 3?" status="pending" attachmentName="de-bai.pdf" />);
    expect(container.innerHTML).toContain("bg-bm-orange-light");
    expect(screen.getByText("Chờ giải đáp")).toBeInTheDocument();
    expect(screen.getByText("de-bai.pdf")).toBeInTheDocument();
    expect(screen.getByText("NA")).toBeInTheDocument();
  });
  it("other answered", () => {
    const { container } = render(<BmQaItem author="Bình" body="x" status="answered" />);
    expect(container.innerHTML).toContain("bg-bm-white");
    expect(screen.getByText("Đã giải đáp")).toBeInTheDocument();
  });
});
