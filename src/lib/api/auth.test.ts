import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getPostAuthRoute,
  PHONE_ALREADY_REGISTERED_CODE,
  signInWithIdentifier,
  signUpStudent,
  requestPasswordReset,
  updatePassword,
} from "./auth";

const mockSignInWithPassword = vi.fn();
const mockSignUp = vi.fn();
const mockResetPasswordForEmail = vi.fn();
const mockUpdateUser = vi.fn();
const mockRpc = vi.fn();

vi.mock("@/lib/supabase", () => ({
  supabase: {
    rpc: (...args: unknown[]) => mockRpc(...args),
    auth: {
      signInWithPassword: (...args: unknown[]) => mockSignInWithPassword(...args),
      signUp: (...args: unknown[]) => mockSignUp(...args),
      resetPasswordForEmail: (...args: unknown[]) => mockResetPasswordForEmail(...args),
      updateUser: (...args: unknown[]) => mockUpdateUser(...args),
    },
  },
}));

describe("auth api", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSignInWithPassword.mockResolvedValue({ data: {}, error: null });
    mockSignUp.mockResolvedValue({ data: {}, error: null });
    mockResetPasswordForEmail.mockResolvedValue({ data: {}, error: null });
    mockUpdateUser.mockResolvedValue({ data: {}, error: null });
  });

  it("maps post-auth routes per role", () => {
    expect(getPostAuthRoute("admin")).toBe("/quan-tri/nguoi-dung");
    expect(getPostAuthRoute("teacher")).toBe("/quan-tri/de-thi");
    expect(getPostAuthRoute("student")).toBe("/khoa-hoc");
    expect(getPostAuthRoute(null)).toBe("/khoa-hoc");
  });

  it("signs in directly when identifier is an email", async () => {
    await signInWithIdentifier("  HocSinh@Gmail.com ", "secret123");
    expect(mockRpc).not.toHaveBeenCalled();
    expect(mockSignInWithPassword).toHaveBeenCalledWith({
      email: "hocsinh@gmail.com",
      password: "secret123",
    });
  });

  it("resolves phone via RPC before signInWithPassword", async () => {
    mockRpc.mockResolvedValue({ data: "resolved@gmail.com", error: null });
    await signInWithIdentifier("0912 345 678", "secret123");
    expect(mockRpc).toHaveBeenCalledWith("resolve_login_email", { p_phone: "+84912345678" });
    expect(mockSignInWithPassword).toHaveBeenCalledWith({
      email: "resolved@gmail.com",
      password: "secret123",
    });
  });

  it("falls back to legacy @bumath.local email when RPC returns null", async () => {
    mockRpc.mockResolvedValue({ data: null, error: null });
    await signInWithIdentifier("0912345678", "secret123");
    expect(mockSignInWithPassword).toHaveBeenCalledWith({
      email: "+84912345678@bumath.local",
      password: "secret123",
    });
  });

  it("signs up student with real email and normalized E.164 phone metadata", async () => {
    mockRpc.mockResolvedValue({ data: false, error: null });
    await signUpStudent({
      email: "Test@Gmail.com",
      phone: "0912 345 678",
      fullName: "Nguyen An",
      yearOfBirth: 2012,
      address: "Ha Noi",
      password: "password123",
    });

    expect(mockRpc).toHaveBeenCalledWith("is_phone_registered", { p_phone: "+84912345678" });
    expect(mockSignUp).toHaveBeenCalledWith({
      email: "test@gmail.com",
      password: "password123",
      options: {
        data: {
          phone: "+84912345678",
          full_name: "Nguyen An",
          year_of_birth: 2012,
          address: "Ha Noi",
        },
      },
    });
  });

  it("blocks signUpStudent without calling supabase.auth.signUp when phone is already registered", async () => {
    mockRpc.mockResolvedValue({ data: true, error: null });
    const res = await signUpStudent({
      email: "Test@Gmail.com",
      phone: "0912 345 678",
      fullName: "Nguyen An",
      yearOfBirth: 2012,
      address: "Ha Noi",
      password: "password123",
    });

    expect(res.error?.message).toBe(PHONE_ALREADY_REGISTERED_CODE);
    expect(mockSignUp).not.toHaveBeenCalled();
  });

  it("requests password reset pointing to /dat-lai-mat-khau and updates password", async () => {
    await requestPasswordReset("Test@Gmail.com");
    expect(mockResetPasswordForEmail).toHaveBeenCalledWith("test@gmail.com", {
      redirectTo: `${window.location.origin}/dat-lai-mat-khau`,
    });

    await updatePassword("newpass123");
    expect(mockUpdateUser).toHaveBeenCalledWith({ password: "newpass123" });
  });
});
