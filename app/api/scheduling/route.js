import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Course from "@/models/Course";
import { requireAuth } from "@/lib/auth-utils";
import { getWeeklyStudyDistribution } from "@/lib/scheduling";

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();
    const courses = await Course.find({ userId: session.user.id });
    const distribution = getWeeklyStudyDistribution(courses);
    return NextResponse.json(distribution);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
