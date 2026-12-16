/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { RatioBar, Progress } from "./progress";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./dialog";
import { AlertDialog, AlertDialogContent, AlertDialogTitle, AlertDialogDescription } from "./alert-dialog";

beforeAll(() => {
  (globalThis as any).ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  (window.HTMLElement.prototype as any).hasPointerCapture ??= () => false;
  (window.HTMLElement.prototype as any).scrollIntoView ??= () => {};
});

describe("RatioBar", () => {
  it("renders meter semantics and text", () => {
    const { container } = render(<RatioBar value={62.8} />);
    const meter = screen.getByRole("meter");
    expect(meter).toHaveAttribute("aria-valuenow", "62.8");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "100");
    const desc = document.getElementById(meter.getAttribute("aria-describedby")!);
    expect(desc?.textContent).toContain("62,8%");
    expect(desc?.textContent).toContain("Đang tiến bộ");
    for (const k of ["red", "orange", "yellow", "green"]) {
      expect(container.querySelector(`[data-segment="${k}"]`)).not.toBeNull();
    }
    expect((container.querySelector("[data-needle]") as HTMLElement).style.left).toBe("62.8%");
  });
  it("clamps needle", () => {
    const a = render(<RatioBar value={120} />);
    expect((a.container.querySelector("[data-needle]") as HTMLElement).style.left).toBe("100%");
    const b = render(<RatioBar value={-5} />);
    expect((b.container.querySelector("[data-needle]") as HTMLElement).style.left).toBe("0%");
  });
  it("Progress track is v2", () => {
    const { container } = render(<Progress value={30} />);
    const root = container.firstChild as HTMLElement;
    expect(root.className).toContain("bg-bm-gray");
    expect(root.className).toContain("rounded-full");
  });
});

const D = ({ size }: { size?: "md" | "wide" }) => {
  const [open, setOpen] = useState(true);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent size={size}>
        <DialogTitle>T</DialogTitle>
        <DialogDescription>d</DialogDescription>
      </DialogContent>
    </Dialog>
  );
};

describe("Dialog", () => {
  it("has v2 classes and close label", () => {
    render(<D />);
    const c = screen.getByRole("dialog");
    for (const k of ["rounded-tile", "border-2", "border-bm-ink", "shadow-hard-l", "bg-bm-white", "max-w-md"]) {
      expect(c.className).toContain(k);
    }
    expect(screen.getByLabelText("Đóng").className).toContain("h-11");
  });
  it("wide size", () => {
    render(<D size="wide" />);
    expect(screen.getByRole("dialog").className).toContain("max-w-2xl");
  });
  it("closes on Escape", () => {
    render(<D />);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

const A = ({ locked }: { locked?: boolean }) => {
  const [open, setOpen] = useState(true);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent locked={locked}>
        <AlertDialogTitle>T</AlertDialogTitle>
        <AlertDialogDescription>d</AlertDialogDescription>
      </AlertDialogContent>
    </AlertDialog>
  );
};

describe("AlertDialog", () => {
  it("locked ignores Escape and outside click, no X", () => {
    render(<A locked />);
    const d = screen.getByRole("alertdialog");
    fireEvent.keyDown(d, { key: "Escape" });
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    const overlay = document.querySelector("[data-state=open].fixed.inset-0") as HTMLElement;
    fireEvent.pointerDown(overlay);
    fireEvent.click(overlay);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(screen.queryByLabelText("Đóng")).toBeNull();
  });
  it("unlocked closes on Escape", () => {
    render(<A />);
    fireEvent.keyDown(screen.getByRole("alertdialog"), { key: "Escape" });
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });
});
