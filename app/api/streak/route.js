import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import StudySession from "@/models/StudySession";
import Achievement from "@/models/Achievement";
import { requireAuth } from "@/lib/auth-utils";

function toDateKey(d) {
  return d.toISOString().split("T")[0];
}

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();

    const sessions = await StudySession.find({
      userId: session.user.id,
      completed: true,
    });

    const studyDates = new Set(sessions.map((s) => toDateKey(new Date(s.date))));

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = toDateKey(d);
      if (studyDates.has(key)) {
        streak++;
      } else {
        break;
      }
    }

    const existingStreak7 = await Achievement.findOne({
      userId: session.user.id,
      condition: "7_day_streak",
    });

    if (streak >= 7 && !existingStreak7) {
      await Achievement.create({
        userId: session.user.id,
        title: "Week Warrior",
        condition: "7_day_streak",
        icon: "🔥",
      });
    }

    return NextResponse.json({ streak });
  } catch (err) {
    if (err.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
