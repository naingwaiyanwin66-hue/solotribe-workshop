"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import { isAuthenticated, SESSION_COOKIE_NAME } from "@/lib/auth";
import { Lead } from "@/models/lead";
import { updateLeadStatusSchema } from "@/lib/validations/lead";
import type { LeadStatus } from "@/config/business";

export async function updateLeadStatusAction(
  leadId: string,
  status: LeadStatus,
): Promise<{ success?: boolean; error?: string }> {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return { error: "You must be logged in to update leads." };
  }

  const parsed = updateLeadStatusSchema.safeParse({ status });
  if (!parsed.success) {
    return { error: "Please choose a valid lead status." };
  }

  try {
    await connectDB();
    const updatedLead = await Lead.findByIdAndUpdate(
      leadId,
      { status: parsed.data.status },
      { new: true },
    );

    if (!updatedLead) {
      return { error: "This lead could not be found." };
    }

    revalidatePath("/dashboard");
    return { success: true };
  } catch {
    return {
      error: "Something went wrong while updating the lead. Please try again.",
    };
  }
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  redirect("/dashboard/login");
}
