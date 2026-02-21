"use client";

import { useState, useEffect } from "react";

export default function CourseForm({ course, colors, onClose, onSaved }) {
  const [name, setName] = useState("");
  const [weeklyCreditHours, setWeeklyCreditHours] = useState(3);
  const [colorTag, setColorTag] = useState(colors?.[0] || "#a8d8ea");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (course) {
      setName(course.name);
      setWeeklyCreditHours(course.weeklyCreditHours || 3);
      setColorTag(course.colorTag || colors[0]);
    }
  }, [course, colors]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const url = course ? `/api/courses/${course._id}` : "/api/courses";
      const method = course ? "PUT" : "POST";
      const body = course
        ? { name, weeklyCreditHours, colorTag }
        : { name, weeklyCreditHours, colorTag };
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
        <h3 className="font-pixel text-sm text-pastel-lavender">{course ? "Edit course" : "New course"}</h3>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-300 text-sm">
          Cancel
        </button>
      </div>
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <div>
        <label className="block text-sm text-gray-400 mb-1">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. COAL, DAA"
          className="w-full px-4 py-2 rounded-xl bg-black/50 border border-[var(--border)] focus:border-pastel-pink/50 outline-none"
          required
        />
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-1">Weekly credit hours</label>
        <select
          value={weeklyCreditHours}
          onChange={(e) => setWeeklyCreditHours(Number(e.target.value))}
          className="w-full px-4 py-2 rounded-xl bg-black/50 border border-[var(--border)] focus:border-pastel-pink/50 outline-none"
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm text-gray-400 mb-2">Color</label>
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColorTag(c)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                colorTag === c ? "border-white scale-110" : "border-transparent"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading ? "Saving..." : course ? "Update" : "Add"}
      </button>
    </form>
  );
}
