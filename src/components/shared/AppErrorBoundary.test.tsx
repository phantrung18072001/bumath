import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppErrorBoundary, RouteErrorBoundary } from "./AppErrorBoundary";

function BrokenChild() {
  throw new Error("Test render crash");
}

const originalError = console.error;

beforeAll(() => {
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("Uncaught")) return;
    if (typeof args[0] === "string" && args[0].includes("The above error")) return;
    originalError(...args);
  };
});

afterAll(() => {
  console.error = originalError;
});

describe("AppErrorBoundary", () => {
  it("renders the app fallback when a child throws", () => {
    render(
      <AppErrorBoundary>
        <BrokenChild />
      </AppErrorBoundary>
    );

    expect(screen.getByText("Đã có lỗi xảy ra")).toBeInTheDocument();
    expect(
      screen.getByText("Vui lòng tải lại trang hoặc quay lại sau.")
    ).toBeInTheDocument();
  });

  it("reloads the page from the fallback button", async () => {
    const user = userEvent.setup();
    const reload = vi.fn();
    const originalLocationDescriptor = Object.getOwnPropertyDescriptor(window, "location");

    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...window.location, reload },
    });

    try {
      render(
        <AppErrorBoundary>
          <BrokenChild />
        </AppErrorBoundary>
      );

      await user.click(screen.getByRole("button", { name: "Tải lại trang" }));

      expect(reload).toHaveBeenCalledTimes(1);
    } finally {
      if (originalLocationDescriptor) {
        Object.defineProperty(window, "location", originalLocationDescriptor);
      }
    }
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

describe("RouteErrorBoundary", () => {
  it("renders the route fallback when a child throws", () => {
    render(
      <RouteErrorBoundary>
        <BrokenChild />
      </RouteErrorBoundary>
    );

    expect(screen.getByText("Không thể hiển thị nội dung này")).toBeInTheDocument();
    expect(screen.queryByText("Đã có lỗi xảy ra")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tải lại trang" })).toBeInTheDocument();
  });

  it("resets error state when key changes", () => {
    const { rerender } = render(
      <RouteErrorBoundary key="a">
        <BrokenChild />
      </RouteErrorBoundary>
    );
    expect(screen.getByText("Không thể hiển thị nội dung này")).toBeInTheDocument();

    rerender(
      <RouteErrorBoundary key="b">
        <div>Recovered</div>
      </RouteErrorBoundary>
    );
    expect(screen.getByText("Recovered")).toBeInTheDocument();
  });
});
