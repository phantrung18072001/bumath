import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { vi } from "vitest";
import { useAuth } from "@/contexts/AuthContext";

if (!globalThis.ResizeObserver) {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

const mockSignUpStudent = vi.fn();

vi.mock("@/contexts/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("@/lib/api/auth", async () => {
  const actual = await vi.importActual<typeof import("@/lib/api/auth")>("@/lib/api/auth");
  return {
    ...actual,
    signUpStudent: (...args: unknown[]) => mockSignUpStudent(...args),
  };
});

describe("Register", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      session: null,
      profile: null,
      loading: false,
      signOut: vi.fn(),
    });
  });

  it("requires parent consent checkbox and uses single shared phone input", async () => {
    const { default: Register } = await import("./Register");
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>,
    );

    expect(screen.getAllByLabelText(/số điện thoại/i)).toHaveLength(1);
    expect(screen.queryByText(/chờ duyệt/i)).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/^email$/i), "an@gmail.com");
    await user.type(screen.getByLabelText(/số điện thoại/i), "0912345678");
    await user.type(screen.getByLabelText(/họ tên học sinh/i), "Nguyễn An");
    await user.type(screen.getByLabelText(/tỉnh \/ thành phố/i), "Hà Nội");
    await user.type(screen.getByLabelText(/^mật khẩu$/i), "password123");
    await user.type(screen.getByLabelText(/xác nhận mật khẩu/i), "password123");

    // Submit without parent consent
    await user.click(screen.getByRole("button", { name: /tạo tài khoản/i }));
    expect(await screen.findByText(/phụ huynh đã đồng ý/i)).toBeInTheDocument();
    expect(mockSignUpStudent).not.toHaveBeenCalled();
  });

  it("shows confirmation state when email confirmation is enabled and session is null", async () => {
    const { default: Register } = await import("./Register");
    mockSignUpStudent.mockResolvedValue({ data: { session: null }, error: null });
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>,
    );

    await user.type(screen.getByLabelText(/^email$/i), "an@gmail.com");
    await user.type(screen.getByLabelText(/số điện thoại/i), "0912345678");
    await user.type(screen.getByLabelText(/họ tên học sinh/i), "Nguyễn An");
    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: "2012" }));
    await user.type(screen.getByLabelText(/tỉnh \/ thành phố/i), "Hà Nội");
    await user.type(screen.getByLabelText(/^mật khẩu$/i), "password123");
    await user.type(screen.getByLabelText(/xác nhận mật khẩu/i), "password123");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /tạo tài khoản/i }));

    await waitFor(() => {
      expect(mockSignUpStudent).toHaveBeenCalledWith({
        email: "an@gmail.com",
        phone: "0912345678",
        fullName: "Nguyễn An",
        yearOfBirth: 2012,
        address: "Hà Nội",
        password: "password123",
      });
    });

    expect(await screen.findByText(/kiểm tra hộp thư của bạn/i)).toBeInTheDocument();
  });

  it("shows inline phone error when phone is already registered", async () => {
    const { default: Register } = await import("./Register");
    const { PHONE_ALREADY_REGISTERED_CODE } = await import("@/lib/api/auth");
    mockSignUpStudent.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: PHONE_ALREADY_REGISTERED_CODE },
    });
    const user = userEvent.setup();

    render(
      <BrowserRouter>
        <Register />
      </BrowserRouter>,
    );

    await user.type(screen.getByLabelText(/^email$/i), "new@gmail.com");
    await user.type(screen.getByLabelText(/số điện thoại/i), "0912345678");
    await user.type(screen.getByLabelText(/họ tên học sinh/i), "Nguyễn An");
    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: "2012" }));
    await user.type(screen.getByLabelText(/tỉnh \/ thành phố/i), "Hà Nội");
    await user.type(screen.getByLabelText(/^mật khẩu$/i), "password123");
    await user.type(screen.getByLabelText(/xác nhận mật khẩu/i), "password123");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /tạo tài khoản/i }));

    expect(
      await screen.findByText(/số điện thoại này đã được đăng ký\. bạn hãy đăng nhập hoặc dùng số khác\./i),
    ).toBeInTheDocument();
  });
});
