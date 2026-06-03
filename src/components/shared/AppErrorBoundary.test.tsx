import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppErrorBoundary } from "./AppErrorBoundary";

// Component that throws on render
function BrokenChild() {
  throw new Error("Test render crash");
}

// Suppress React error boundary console.error noise in tests
const originalError = console.error;
beforeAll(() => {
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("Error boundary")) return;
    if (typeof args[0] === "string" && args[0].includes("The above error")) return;
    originalError(...args);
  };
});
afterAll(() => {
  console.error = originalError;
});

describe("AppErrorBoundary", () => {
  it("displays fallback text 'Đã có lỗi xảy ra' when child throws", () => {
    render(
      <AppErrorBoundary>
        <BrokenChild />
      </AppErrorBoundary>
    );
    expect(screen.getByText("Đã có lỗi xảy ra")).toBeInTheDocument();
  });

  it("displays a button with text 'Tải lại trang'", () => {
    render(
      <AppErrorBoundary>
        <BrokenChild />
      </AppErrorBoundary>
    );
    expect(screen.getByRole("button", { name: "Tải lại trang" })).toBeInTheDocument();
  });

  it("renders children when no error is thrown", () => {
    render(
      <AppErrorBoundary>
        <p>Nội dung bình thường</p>
      </AppErrorBoundary>
    );
    expect(screen.getByText("Nội dung bình thường")).toBeInTheDocument();
  });
});
