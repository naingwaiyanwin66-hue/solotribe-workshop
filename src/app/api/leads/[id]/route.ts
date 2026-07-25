import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import { updateLeadStatusSchema } from "@/lib/validations/lead";
import { Lead } from "@/models/lead";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const authenticated = await isAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Record<string, unknown>;
    const parsed = updateLeadStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please choose a valid lead status." },
        { status: 400 },
      );
    }

    await connectDB();

    const updatedLead = await Lead.findByIdAndUpdate(
      id,
      { status: parsed.data.status },
      { new: true },
    );

    if (!updatedLead) {
      return NextResponse.json({ message: "Lead not found." }, { status: 404 });
    }

    return NextResponse.json({
      message: "Lead status updated.",
      status: updatedLead.status,
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to update this lead right now." },
      { status: 500 },
    );
  }
}
