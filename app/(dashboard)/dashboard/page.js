"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function DashboardPage() {
  const [courses, setCourses] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [sessionsToday, setSessionsToday] = useState([]);
  const [weeklyHours, setWeeklyHours] = useState(0);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [coursesRes, scheduleRes, sessionsRes, streakRes] = await Promise.all([
          fetch("/api/courses"),
          fetch("/api/scheduling"),
          fetch(`/api/sessions?from=${todayISO()}&to=${todayISO()}`),
          fetch("/api/streak"),
        ]);
        if (coursesRes.ok) setCourses(await coursesRes.json());
        if (scheduleRes.ok) {
          const sch = await scheduleRes.json();
          const arr = Array.isArray(sch) ? sch : [];
          setSchedule(arr);
          const total = arr.reduce((sum, d) => sum + (d?.totalHours || 0), 0);
          setWeeklyHours(Math.round(total * 10) / 10);
        }
        if (sessionsRes.ok) setSessionsToday(await sessionsRes.json());
        if (streakRes.ok) {
          const s = await streakRes.json();
          setStreak(s.streak);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const todayName = DAY_NAMES[new Date().getDay()];
  const todayPlan = schedule.find((d) => d.day === todayName);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-400 font-cursive">loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-pixel text-lg text-pastel-pink">Dashboard</h1>
        <p className="font-cursive text-xl text-pastel-lavender mt-1">today&apos;s plan</p>
      </div>

      {streak > 0 && (
        <div className="card flex items-center gap-3">
          <span className="text-2xl">🔥</span>
          <div>
            <p className="font-medium text-gray-100">{streak} day streak</p>
            <p className="text-sm text-gray-400">Keep it up!</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="card">
          <p className="text-gray-400 text-sm">Weekly total</p>
          <p className="text-2xl font-pixel text-pastel-mint mt-1">{weeklyHours}h</p>
        </div>
        <div className="card">
          <p className="text-gray-400 text-sm">Courses</p>
          <p className="text-2xl font-pixel text-pastel-blue mt-1">{courses.length}</p>
        </div>
      </div>

      <div className="card">
        <h2 className="font-pixel text-sm text-pastel-peach mb-4">Today&apos;s study plan ({todayName})</h2>
        {todayPlan?.slots?.length ? (
          <ul className="space-y-2">
            {todayPlan.slots.map((s, i) => (
              <li key={i} className="flex items-center justify-between py-2 border-b border-[var(--border)] last:border-0">
                <span className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: s.colorTag || "#a8d8ea" }}
                  />
                  {s.courseName}
                </span>
                <span className="text-gray-400">{s.hours}h</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No study planned for today. Add courses to generate a schedule.</p>
        )}
      </div>

      {sessionsToday.length > 0 && (
        <div className="card">
          <h2 className="font-pixel text-sm text-pastel-mint mb-4">Today&apos;s sessions</h2>
          <ul className="space-y-2">
            {sessionsToday.map((s) => (
              <li key={s._id} className="flex justify-between text-sm">
                <span>{s.courseId?.name}</span>
                <span className={s.completed ? "text-pastel-mint" : "text-gray-500"}>
                  {s.actualDuration || s.plannedDuration}h {s.completed ? "✓" : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link
        href="/sessions"
        className="btn btn-primary w-full block text-center"
      >
        + Start session
      </Link>
    </div>
  );
}

function todayISO() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}
