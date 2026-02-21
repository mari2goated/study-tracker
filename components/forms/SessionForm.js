"use client";

import { useState, useEffect } from "react";

export default function SessionForm({ courses, session, onClose, onSaved }) {
  const [courseId, setCourseId] = useState("");
  const [plannedDuration, setPlannedDuration] = useState(1);
  const [actualDuration, setActualDuration] = useState("");
  const [date, setDate] = useState("");
  const [completed, setCompleted] = useState(false);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
  }, []);

  useEffect(() => {
    if (session) {
      setCourseId(session.courseId?._id || session.courseId || "");
      setPlannedDuration(session.plannedDuration || 1);
      setActualDuration(session.actualDuration?.toString() || "");
      setDate(new Date(session.date).toISOString().split("T")[0]);
      setCompleted(session.completed || false);
      setNotes(session.notes || "");
    } else if (courses.length && !courseId) {
      setCourseId(courses[0]._id);
    }
  }, [session, courses]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const url = session ? `/api/sessions/${session._id}` : "/api/sessions";
      const method = session ? "PUT" : "POST";
      const body = session
        ? { plannedDuration, actualDuration, date, completed, notes }
        : { courseId, plannedDuration, actualDuration: actualDuration || 0, date, completed, notes };
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-pixel text-sm text-pastel-lavender">{session ? "Edit session" : "New session"}</h3>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-300 text-sm">
          Cancel
        </button>
      </div>
      {error && <p className="text-red-400 text-sm">{error}</p>}
      {!session && (
        <div>
          <label className="block text-sm text-gray-400 mb-1">Course</label>
          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-black/50 border border-[var(--border)] focus:border-pastel-pink/50 outline-none"
            required
          >
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label className="block text-sm text-gray-400 mb-1">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-2 rounded-xl bg-black/50 border border-[var(--border)] focus:border-pastel-pink/50 outline-none"
          required
        />
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Planned duration (hours)</label>
        <input
          type="number"
          min="0.5"
          step="0.5"
          value={plannedDuration}
          onChange={(e) => setPlannedDuration(parseFloat(e.target.value) || 0)}
          className="w-full px-4 py-2 rounded-xl bg-black/50 border border-[var(--border)] focus:border-pastel-pink/50 outline-none"
          required
        />
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Actual duration (hours)</label>
        <input
          type="number"
          min="0"
          step="0.5"
          placeholder="0"
          value={actualDuration}
          onChange={(e) => setActualDuration(e.target.value)}
          className="w-full px-4 py-2 rounded-xl bg-black/50 border border-[var(--border)] focus:border-pastel-pink/50 outline-none"
        />
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
          className="rounded"
        />
        <span className="text-sm text-gray-400">Completed</span>
      </label>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional"
          rows={2}
          className="w-full px-4 py-2 rounded-xl bg-black/50 border border-[var(--border)] focus:border-pastel-pink/50 outline-none resize-none"
        />
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading ? "Saving..." : session ? "Update" : "Add"}
      </button>
    </form>
  );
}
