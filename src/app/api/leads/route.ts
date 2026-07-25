import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import { createLeadSchema } from "@/lib/validations/lead";
import { Lead } from "@/models/lead";
import type { LeadRecord } from "@/types/lead";

function serializeLead(lead: {
  _id: { toString(): string };
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  status: LeadRecord["status"];
  createdAt: Date;
  updatedAt: Date;
}): LeadRecord {
  return {
    id: lead._id.toString(),
    fullName: lead.fullName,
    email: lead.email,
    phone: lead.phone ?? "",
    company: lead.company ?? "",
    message: lead.message,
    status: lead.status,
    createdAt: lead.createdAt.toISOString(),
    updatedAt: lead.updatedAt.toISOString(),
  };
}

function getDatabaseErrorMessage(error: unknown): string | null {
  if (!(error instanceof Error)) {
    return null;
  }

  const message = error.message.toLowerCase();

  if (message.includes("mongodb_uri is not configured")) {
    return "The enquiry service is not configured yet. Please add your MongoDB connection string to .env.local.";
  }

  if (message.includes("bad auth") || message.includes("authentication failed")) {
    return "Could not connect to the database. Please check that your MongoDB username and password in .env.local are correct.";
  }

  if (
    message.includes("querysrv") ||
    message.includes("enotfound") ||
    message.includes("econnrefused") ||
    message.includes("server selection timed out")
  ) {
    return "Could not reach the database. Please check your internet connection and MongoDB Atlas network access settings.";
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const parsed = createLeadSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }

      return NextResponse.json(
        {
          message: "Please check the form and try again.",
          errors: fieldErrors,
        },
        { status: 400 },
      );
    }

    await connectDB();

    const lead = await Lead.create({
      ...parsed.data,
      status: "new",
    });

    return NextResponse.json(
      {
        message: "Enquiry submitted successfully.",
        lead: serializeLead(lead),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to save lead:", error);

    const databaseMessage = getDatabaseErrorMessage(error);
    if (databaseMessage) {
      return NextResponse.json({ message: databaseMessage }, { status: 500 });
    }

    return NextResponse.json(
      {
        message:
          "Something went wrong while saving your enquiry. Please try again later.",
      },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim().toLowerCase() ?? "";
    const status = searchParams.get("status");

    await connectDB();

    const query: Record<string, unknown> = {};

    if (status && status !== "all") {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
      ];
    }

    const leads = await Lead.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      leads: leads.map((lead) =>
        serializeLead({
          _id: { toString: () => String(lead._id) },
          fullName: String(lead.fullName),
          email: String(lead.email),
          phone: lead.phone ? String(lead.phone) : undefined,
          company: lead.company ? String(lead.company) : undefined,
          message: String(lead.message),
          status: lead.status as LeadRecord["status"],
          createdAt: new Date(lead.createdAt),
          updatedAt: new Date(lead.updatedAt),
        }),
      ),
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to load leads right now." },
      { status: 500 },
    );
  }
}
