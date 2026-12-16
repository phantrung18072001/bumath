import { render, screen } from "@testing-library/react";
import { Button, buttonVariants } from "./button";
import { badgeVariants } from "./badge";
import { Card, CardTitle, cardVariants } from "./card";
import { Input } from "./input";

describe("Button v2", () => {
  it("default variant is cam with ink text, border, hard shadow", () => {
    const c = buttonVariants({ variant: "default" });
    for (const k of ["bg-primary", "text-primary-foreground", "border-2", "border-bm-muc", "shadow-hard-s", "bm-press"]) {
      expect(c).toContain(k);
    }
    expect(c).not.toContain("text-white");
  });
  it("sizes", () => {
    expect(buttonVariants({})).toContain("min-h-11");
    expect(buttonVariants({ size: "sm" })).toContain("bm-touch-sm");
    expect(buttonVariants({ size: "lg" })).toContain("h-14");
    expect(buttonVariants({ size: "icon" })).toContain("h-11 w-11");
  });
  it("secondary and text variants", () => {
    expect(buttonVariants({ variant: "secondary" })).toContain("bg-bm-trang");
    expect(buttonVariants({ variant: "secondary" })).toContain("border-bm-muc");
    expect(buttonVariants({ variant: "text" })).toContain("text-bm-cam-dam");
    expect(buttonVariants({ variant: "text" })).toContain("hover:underline");
  });
  it("has focus, disabled and pressed states", () => {
    const c = buttonVariants({});
    for (const k of [
      "focus-visible:ring-[3px]",
      "focus-visible:ring-ring",
      "disabled:bg-bm-xam",
      "disabled:text-bm-muc-nhat",
      "disabled:shadow-none",
      "disabled:cursor-not-allowed",
      "aria-pressed:bg-bm-cam-nhat",
    ]) {
      expect(c).toContain(k);
    }
  });
  it("renders disabled and pressed", () => {
    render(
      <>
        <Button disabled>Nộp bài</Button>
        <Button aria-pressed="true">Chọn</Button>
      </>,
    );
    const d = screen.getByText("Nộp bài");
    expect(d).toBeDisabled();
    expect(d).toHaveClass("disabled:cursor-not-allowed");
    expect(screen.getByText("Chọn")).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Badge v2", () => {
  it("has 6 v2 variants", () => {
    expect(badgeVariants({ variant: "cam" })).toContain("text-bm-cam-dam");
    expect(badgeVariants({ variant: "xanh" })).toContain("text-bm-la-dam");
    expect(badgeVariants({ variant: "do" })).toContain("text-bm-do-dam");
    expect(badgeVariants({ variant: "vang" })).toContain("text-bm-vang-dam");
    expect(badgeVariants({ variant: "muc" })).toContain("bg-bm-muc");
  });
  it("xam uses ink text", () => {
    const c = badgeVariants({ variant: "xam" });
    expect(c).toContain("text-bm-muc");
    expect(c).not.toContain("cam-dam");
  });
});

describe("Card v2", () => {
  it("normal by default", () => {
    render(<Card data-testid="c" />);
    const el = screen.getByTestId("c");
    expect(el).toHaveClass("rounded-card", "border", "border-bm-vien", "bg-card");
    expect(el.className).not.toMatch(/(^|\s)shadow-(hard|sm|md)/);
  });
  it("emphasis", () => {
    render(<Card data-testid="c" variant="emphasis" />);
    expect(screen.getByTestId("c")).toHaveClass("border-2", "border-bm-muc", "shadow-hard-m");
  });
  it("interactive", () => {
    render(<Card data-testid="c" interactive />);
    expect(screen.getByTestId("c")).toHaveClass("bm-press", "cursor-pointer");
    expect(cardVariants()).toContain("rounded-card");
  });
  it("title typography", () => {
    render(<CardTitle>T</CardTitle>);
    expect(screen.getByText("T")).toHaveClass("font-display", "text-lg", "font-bold");
  });
});

describe("Input v2", () => {
  it("md default", () => {
    render(<Input data-testid="i" />);
    expect(screen.getByTestId("i")).toHaveClass(
      "min-h-11",
      "rounded-lg",
      "border-2",
      "border-input",
      "focus-visible:border-bm-muc",
      "focus-visible:ring-[3px]",
      "focus-visible:ring-ring",
      "placeholder:text-bm-muc-nhat",
    );
  });
  it("lg", () => {
    render(<Input data-testid="i" size="lg" />);
    expect(screen.getByTestId("i")).toHaveClass("h-14");
  });
});
