import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { vi } from "vitest";

const mockNavigate = vi.fn();
const mockGetSession = vi.fn();
const mockOnAuthStateChange = vi.fn();
const mockSignOut = vi.fn();
const mockUpdatePassword = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock("@/lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: () => mockGetSession(),
      onAuthStateChange: (cb: unknown) => mockOnAuthStateChange(cb),
      signOut: () => mockSignOut(),
    },
  },
}));

vi.mock("@/lib/api/auth", () => ({
  updatePassword: (...args: unknown[]) => mockUpdatePassword(...args),
}));

describe("ResetPassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockOnAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn() } },
    });
    mockSignOut.mockResolvedValue({ error: null });
    mockUpdatePassword.mockResolvedValue({ data: {}, error: null });
  });

  it("shows expired-link view when no recovery session exists", async () => {
    mockGetSession.mockResolvedValue({ data: { session: null } });
    const { default: ResetPassword } = await import("./ResetPassword");

    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>,
    );

    expect(await screen.findByText(/liên kết đã hết hạn/i)).toBeInTheDocument();
  });

  it("updates password and redirects to /dang-nhap when recovery session exists", async () => {
    mockGetSession.mockResolvedValue({ data: { session: { user: { id: "u1" } } } });
    const { default: ResetPassword } = await import("./ResetPassword");
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>,
    );

    await user.type(await screen.findByLabelText(/^mật khẩu mới$/i), "newpass123");
    await user.type(screen.getByLabelText(/nhập lại mật khẩu mới/i), "newpass123");
    await user.click(screen.getByRole("button", { name: /lưu mật khẩu mới/i }));

    await waitFor(() => {
      expect(mockUpdatePassword).toHaveBeenCalledWith("newpass123");
      expect(mockSignOut).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith("/dang-nhap", { replace: true });
    });
  });
});
