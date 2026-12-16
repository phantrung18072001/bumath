import { readFileSync } from "node:fs";
import { render, screen, act } from "@testing-library/react";
import { Toaster, toast } from "./sonner";

describe("Sonner Toaster (light-only v2)", () => {
  it("source pins theme light and has no next-themes", () => {
    const src = readFileSync("src/components/ui/sonner.tsx", "utf8");
    expect(src).toMatch(/theme="light"/);
    expect(src).not.toMatch(/next-themes/);
  });

  it("shows success toast", async () => {
    render(<Toaster />);
    act(() => {
      toast.success("Đã lưu bài làm");
    });
    expect(await screen.findByText("Đã lưu bài làm")).toBeTruthy();
  });

  it("shows error toast", async () => {
    render(<Toaster />);
    const msg = "Không tải được bài làm. Kiểm tra kết nối mạng rồi bấm Thử lại.";
    act(() => {
      toast.error(msg);
    });
    expect(await screen.findByText(msg)).toBeTruthy();
  });
});
