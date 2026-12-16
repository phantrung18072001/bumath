import { supabase } from "@/lib/supabase";
import { isEmailIdentifier, phoneToEmail, toE164 } from "@/lib/validators";
import type { Profile } from "@/types/auth";

export const PHONE_ALREADY_REGISTERED_CODE = "PHONE_ALREADY_REGISTERED";

export interface StudentSignUpPayload {
  email: string;
  phone: string;
  fullName: string;
  yearOfBirth: number;
  address: string;
  password: string;
}

/**
 * Resolve redirect destination after login/signup based on role.
 */
export function getPostAuthRoute(role?: Profile["role"] | null): string {
  if (role === "admin") return "/quan-tri/nguoi-dung";
  if (role === "teacher") return "/quan-tri/de-thi";
  return "/khoa-hoc";
}

/**
 * Sign in with either an email address or a Vietnamese phone number.
 * Phone numbers resolve to the registered email via RPC, falling back to legacy @bumath.local.
 */
export async function signInWithIdentifier(identifier: string, password: string) {
  const trimmed = identifier.trim();
  let loginEmail = trimmed.toLowerCase();

  if (!isEmailIdentifier(trimmed)) {
    const normalizedPhone = toE164(trimmed);
    const { data: resolvedEmail, error: rpcError } = await supabase.rpc(
      "resolve_login_email",
      { p_phone: normalizedPhone },
    );

    if (!rpcError && typeof resolvedEmail === "string" && resolvedEmail.trim()) {
      loginEmail = resolvedEmail.trim().toLowerCase();
    } else {
      loginEmail = phoneToEmail(normalizedPhone);
    }
  }

  return supabase.auth.signInWithPassword({
    email: loginEmail,
    password,
  });
}

/**
 * Register a new student account with real email, shared phone, and free-tier immediate entry.
 */
export async function signUpStudent(payload: StudentSignUpPayload) {
  const normalizedPhone = toE164(payload.phone);
  const { data: phoneExists, error: rpcError } = await supabase.rpc(
    "is_phone_registered",
    { p_phone: normalizedPhone },
  );

  if (!rpcError && phoneExists === true) {
    return {
      data: { user: null, session: null },
      error: { message: PHONE_ALREADY_REGISTERED_CODE },
    };
  }

  return supabase.auth.signUp({
    email: payload.email.trim().toLowerCase(),
    password: payload.password,
    options: {
      data: {
        phone: normalizedPhone,
        full_name: payload.fullName.trim(),
        year_of_birth: payload.yearOfBirth,
        address: payload.address.trim(),
      },
    },
  });
}

/**
 * Send password reset email pointing to /dat-lai-mat-khau.
 */
export async function requestPasswordReset(email: string) {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
    redirectTo: `${origin}/dat-lai-mat-khau`,
  });
}

/**
 * Update password for the currently authenticated recovery session.
 */
export async function updatePassword(newPassword: string) {
  return supabase.auth.updateUser({ password: newPassword });
}
