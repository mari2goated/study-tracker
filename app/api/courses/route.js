import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Course from "@/models/Course";
import { requireAuth } from "@/lib/auth-utils";

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();
    const courses = await Course.find({ userId: session.user.id }).sort({ createdAt: -1 });
    return NextResponse.json(courses);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await requireAuth();
    const { name, weeklyCreditHours, colorTag } = await request.json();
    if (!name || weeklyCreditHours == null) {
      return NextResponse.json(
        { error: "Name and weeklyCreditHours required" },
        { status: 400 }
      );
    }
    await connectDB();
    const course = await Course.create({
      userId: session.user.id,
      name: name.trim(),
      weeklyCreditHours: Number(weeklyCreditHours),
      colorTag: colorTag || "#A8D8EA",
    });
    return NextResponse.json(course);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
