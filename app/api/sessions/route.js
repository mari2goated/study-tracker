import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import StudySession from "@/models/StudySession";
import { requireAuth } from "@/lib/auth-utils";

export async function GET(request) {
  try {
    const session = await requireAuth();
    const { searchParams } = new URL(request.url);
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const courseId = searchParams.get("courseId");
    await connectDB();
    const filter = { userId: session.user.id };
    if (courseId) filter.courseId = courseId;
    if (from || to) {
      filter.date = {};
      if (from) filter.date.$gte = new Date(from);
      if (to) filter.date.$lte = new Date(to);
    }
    const sessions = await StudySession.find(filter)
      .populate("courseId", "name colorTag")
      .sort({ date: -1 });
    return NextResponse.json(sessions);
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
    const { courseId, plannedDuration, actualDuration, date, completed, notes } = await request.json();
    if (!courseId || plannedDuration == null || !date) {
      return NextResponse.json(
        { error: "courseId, plannedDuration, and date required" },
        { status: 400 }
      );
    }
    await connectDB();
    const studySession = await StudySession.create({
      userId: session.user.id,
      courseId,
      plannedDuration: Number(plannedDuration),
      actualDuration: actualDuration != null ? Number(actualDuration) : 0,
      date: new Date(date),
      completed: Boolean(completed),
      notes: notes || "",
    });
    const populated = await StudySession.findById(studySession._id).populate("courseId", "name colorTag");
    return NextResponse.json(populated);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
