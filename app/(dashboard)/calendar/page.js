"use client";

import { useEffect, useState } from "react";

const UNIVERSITY_DAYS = ["Monday", "Tuesday", "Wednesday", "Friday"];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarPage() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());
  const [sessions, setSessions] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    fetch(
      `/api/sessions?from=${first.toISOString().split("T")[0]}&to=${last.toISOString().split("T")[0]}`
    )
      .then((r) => r.ok && r.json())
      .then((data) => setSessions(Array.isArray(data) ? data : []))
      .catch(() => setSessions([]))
      .finally(() => setLoading(false));
  }, [year, month]);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const sessionsByDate = {};
  sessions.forEach((s) => {
    const key = new Date(s.date).toISOString().split("T")[0];
    if (!sessionsByDate[key]) sessionsByDate[key] = [];
    sessionsByDate[key].push(s);
  });

  function getDateKey(d) {
    if (!d) return null;
    return new Date(year, month, d).toISOString().split("T")[0];
  }

  function isUniDay(d) {
    if (!d) return false;
    const dayName = new Date(year, month, d).toLocaleDateString("en", { weekday: "long" });
    return UNIVERSITY_DAYS.includes(dayName);
  }

  function isStudyDay(d) {
    const key = getDateKey(d);
    return key && sessionsByDate[key]?.length > 0;
  }

  const selectedSessions = selectedDate ? sessionsByDate[selectedDate] || [] : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-pixel text-lg text-pastel-pink">Calendar</h1>
        <p className="font-cursive text-xl text-pastel-lavender mt-1">uni days & study days</p>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => {
              if (month === 0) {
                setMonth(11);
                setYear((y) => y - 1);
              } else {
                setMonth((m) => m - 1);
              }
            }}
            className="text-gray-400 hover:text-pastel-pink"
          >
            ←
          </button>
          <h2 className="font-pixel text-sm">
            {new Date(year, month).toLocaleDateString("en", { month: "long", year: "numeric" })}
          </h2>
          <button
            onClick={() => {
              if (month === 11) {
                setMonth(0);
                setYear((y) => y + 1);
              } else setMonth((m) => m + 1);
            }}
            className="text-gray-400 hover:text-pastel-pink"
          >
            →
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-2">
          {DAY_NAMES.map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map((d, i) => (
            <button
              key={i}
              onClick={() => d && setSelectedDate(getDateKey(d))}
              disabled={!d}
              className={`aspect-square rounded-xl text-sm transition-colors ${
                !d
                  ? "invisible"
                  : selectedDate === getDateKey(d)
                  ? "bg-pastel-pink/30 text-pastel-pink ring-2 ring-pastel-pink"
                  : isStudyDay(d)
                  ? "bg-pastel-mint/20 text-pastel-mint"
                  : isUniDay(d)
                  ? "bg-pastel-blue/20 text-pastel-blue"
                  : "bg-[var(--card)] hover:bg-[var(--border)] text-gray-400"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-pastel-blue" /> Uni day
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-pastel-mint" /> Study day
          </span>
        </div>
      </div>

      {selectedDate && (
        <div className="card">
          <h3 className="font-pixel text-sm text-pastel-lavender mb-3">
            {new Date(selectedDate + "T12:00:00").toLocaleDateString("en", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </h3>
          {selectedSessions.length === 0 ? (
            <p className="text-gray-500 text-sm">No sessions on this day.</p>
          ) : (
            <ul className="space-y-2">
              {selectedSessions.map((s) => (
                <li key={s._id} className="flex justify-between items-center py-2 border-b border-[var(--border)] last:border-0">
                  <span className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: s.courseId?.colorTag || "#a8d8ea" }}
                    />
                    {s.courseId?.name}
                  </span>
                  <span className={s.completed ? "text-pastel-mint" : "text-gray-500"}>
                    {s.actualDuration || s.plannedDuration}h {s.completed && "✓"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {loading && (
        <p className="text-gray-500 text-sm text-center py-4">Loading...</p>
      )}
    </div>
  );
}
