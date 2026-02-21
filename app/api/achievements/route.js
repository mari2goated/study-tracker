import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Achievement from "@/models/Achievement";
import { requireAuth } from "@/lib/auth-utils";

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();
    const achievements = await Achievement.find({ userId: session.user.id }).sort({ unlockedAt: -1 });
    return NextResponse.json(achievements);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
