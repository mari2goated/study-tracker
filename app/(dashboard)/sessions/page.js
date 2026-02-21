"use client";

import { useEffect, useState } from "react";
import SessionForm from "@/components/forms/SessionForm";

export default function SessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  async function loadSessions() {
    const res = await fetch("/api/sessions");
    if (res.ok) setSessions(await res.json());
  }

  async function loadCourses() {
    const res = await fetch("/api/courses");
    if (res.ok) setCourses(await res.json());
  }

  useEffect(() => {
    Promise.all([loadSessions(), loadCourses()]).finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    if (!confirm("Delete this session?")) return;
    const res = await fetch(`/api/sessions/${id}`, { method: "DELETE" });
    if (res.ok) loadSessions();
  }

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
        <h1 className="font-pixel text-lg text-pastel-pink">Sessions</h1>
        <p className="font-cursive text-xl text-pastel-lavender mt-1">track your study time</p>
      </div>

      {!showForm && !editing && (
        <button
          onClick={() => setShowForm(true)}
          disabled={courses.length === 0}
          className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + Add session
        </button>
      )}

      {courses.length === 0 && !showForm && !editing && (
        <p className="text-gray-500 text-sm text-center">Add a course first, then add sessions.</p>
      )}

      {((showForm && courses.length > 0) || editing) && (
        <SessionForm
          courses={courses}
          session={editing}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSaved={() => {
            loadSessions();
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <div className="card">
        <h2 className="font-pixel text-sm text-pastel-blue mb-4">Previous sessions</h2>
        {sessions.length === 0 ? (
          <p className="text-gray-500 text-sm">No sessions yet. Add one above!</p>
        ) : (
          <ul className="space-y-3">
            {sessions.map((s) => (
              <li
                key={s._id}
                className="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: s.courseId?.colorTag || "#a8d8ea" }}
                  />
                  <div>
                    <p className="font-medium">{s.courseId?.name}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(s.date).toLocaleDateString()} · {s.plannedDuration}h planned · {s.actualDuration}h actual
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditing(s)}
                    className="text-sm text-pastel-mint hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="text-sm text-red-400 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
