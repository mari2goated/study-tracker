import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Course from "@/models/Course";
import { requireAuth } from "@/lib/auth-utils";

async function getCourse(id, userId) {
  await connectDB();
  const course = await Course.findOne({ _id: id, userId });
  if (!course) return null;
  return course;
}

export async function GET(request, { params }) {
  try {
    const session = await requireAuth();
    const course = await getCourse(params.id, session.user.id);
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }
    return NextResponse.json(course);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await requireAuth();
    const course = await getCourse(params.id, session.user.id);
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }
    const body = await request.json();
    if (body.name != null) course.name = body.name.trim();
    if (body.weeklyCreditHours != null) course.weeklyCreditHours = body.weeklyCreditHours;
    if (body.colorTag != null) course.colorTag = body.colorTag;
    await course.save();
    return NextResponse.json(course);
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await requireAuth();
    const course = await getCourse(params.id, session.user.id);
    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }
    await Course.deleteOne({ _id: params.id, userId: session.user.id });
    return NextResponse.json({ success: true });
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
