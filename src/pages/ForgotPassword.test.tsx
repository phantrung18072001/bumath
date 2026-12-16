import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { vi } from "vitest";

const mockRequestPasswordReset = vi.fn();

vi.mock("@/lib/api/auth", () => ({
  requestPasswordReset: (...args: unknown[]) => mockRequestPasswordReset(...args),
}));

describe("ForgotPassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockRequestPasswordReset.mockResolvedValue({ data: {}, error: null });
  });

  it("validates email and shows confirmation view on submit", async () => {
    const { default: ForgotPassword } = await import("./ForgotPassword");
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <ForgotPassword />
      </BrowserRouter>,
    );

    await user.type(screen.getByLabelText(/email tài khoản/i), "bad-email");
    await user.click(screen.getByRole("button", { name: /gửi liên kết/i }));
    expect(await screen.findByText(/email chưa đúng định dạng/i)).toBeInTheDocument();
    expect(mockRequestPasswordReset).not.toHaveBeenCalled();

    await user.clear(screen.getByLabelText(/email tài khoản/i));
    await user.type(screen.getByLabelText(/email tài khoản/i), "student@gmail.com");
    await user.click(screen.getByRole("button", { name: /gửi liên kết/i }));

    await waitFor(() => {
      expect(mockRequestPasswordReset).toHaveBeenCalledWith("student@gmail.com");
    });
    expect(await screen.findByText(/đã gửi thư đặt lại mật khẩu/i)).toBeInTheDocument();
  });
});
