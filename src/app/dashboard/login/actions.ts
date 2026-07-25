"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createSessionToken,
  getSessionCookieOptions,
  isAuthenticated,
  SESSION_COOKIE_NAME,
  validateDashboardPassword,
} from "@/lib/auth";

export interface LoginState {
  error?: string;
}

export async function loginAction(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = formData.get("password");

  if (typeof password !== "string" || password.length === 0) {
    return { error: "Please enter your password." };
  }

  try {
    const isValid = validateDashboardPassword(password);
    if (!isValid) {
      return { error: "Incorrect password. Please try again." };
    }
  } catch {
    return {
      error:
        "The dashboard is not configured yet. Please check your environment settings.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(
    SESSION_COOKIE_NAME,
    createSessionToken(),
    getSessionCookieOptions(),
  );

  redirect("/dashboard");
}

export async function ensureGuestOnLoginPage(): Promise<void> {
  const authenticated = await isAuthenticated();
  if (authenticated) {
    redirect("/dashboard");
  }
}
