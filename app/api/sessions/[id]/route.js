import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import StudySession from "@/models/StudySession";
import { requireAuth } from "@/lib/auth-utils";

async function getSession(id, userId) {
  await connectDB();
  const session = await StudySession.findOne({ _id: id, userId }).populate("courseId", "name colorTag");
  if (!session) return null;
  return session;
}

export async function GET(request, { params }) {
  try {
    const auth = await requireAuth();
    const session = await getSession(params.id, auth.user.id);
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }
    return NextResponse.json(session);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const auth = await requireAuth();
    const session = await getSession(params.id, auth.user.id);
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }
    const body = await request.json();
    if (body.plannedDuration != null) session.plannedDuration = body.plannedDuration;
    if (body.actualDuration != null) session.actualDuration = body.actualDuration;
    if (body.date != null) session.date = new Date(body.date);
    if (body.completed != null) session.completed = body.completed;
    if (body.notes != null) session.notes = body.notes;
    await session.save();
    const updated = await StudySession.findById(session._id).populate("courseId", "name colorTag");
    return NextResponse.json(updated);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const auth = await requireAuth();
    const session = await getSession(params.id, auth.user.id);
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 404 });
    }
    await StudySession.deleteOne({ _id: params.id, userId: auth.user.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
