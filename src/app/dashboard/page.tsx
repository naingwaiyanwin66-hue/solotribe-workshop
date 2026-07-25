import { redirect } from "next/navigation";
import { AlertCircle } from "lucide-react";
import connectDB from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import { Lead } from "@/models/lead";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { logoutAction } from "@/app/dashboard/actions";
import type { DashboardSummary, LeadRecord } from "@/types/lead";

async function getDashboardData(): Promise<{
  leads: LeadRecord[];
  summary: DashboardSummary;
  error?: string;
}> {
  try {
    await connectDB();
    const leads = await Lead.find().sort({ createdAt: -1 }).lean();

    const serializedLeads: LeadRecord[] = leads.map((lead) => ({
      id: String(lead._id),
      fullName: String(lead.fullName),
      email: String(lead.email),
      phone: lead.phone ? String(lead.phone) : "",
      company: lead.company ? String(lead.company) : "",
      message: String(lead.message),
      status: lead.status as LeadRecord["status"],
      createdAt: new Date(lead.createdAt).toISOString(),
      updatedAt: new Date(lead.updatedAt).toISOString(),
    }));

    const summary: DashboardSummary = {
      total: serializedLeads.length,
      new: serializedLeads.filter((lead) => lead.status === "new").length,
      contacted: serializedLeads.filter((lead) => lead.status === "contacted")
        .length,
    };

    return { leads: serializedLeads, summary };
  } catch (error) {
    const message =
      error instanceof Error &&
      error.message.includes("MONGODB_URI is not configured")
        ? "MongoDB is not configured yet. Add your connection string to .env.local."
        : "We could not load your leads right now. Please check your database connection and try again.";

    return {
      leads: [],
      summary: { total: 0, new: 0, contacted: 0 },
      error: message,
    };
  }
}

export default async function DashboardPage() {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    redirect("/dashboard/login");
  }

  const { leads, summary, error } = await getDashboardData();

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div
          role="alert"
          className="max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm"
        >
          <AlertCircle className="mx-auto mb-4 h-10 w-10 text-red-500" />
          <h1 className="text-xl font-semibold text-slate-900">
            Unable to load dashboard
          </h1>
          <p className="mt-3 text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <DashboardClient
      leads={leads}
      summary={summary}
      logoutAction={logoutAction}
    />
  );
}
