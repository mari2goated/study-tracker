"use client";

import { useEffect, useState } from "react";
import CourseForm from "@/components/forms/CourseForm";

const COLORS = ["#ffb5c2", "#b8e6d5", "#e2d5f1", "#a8d8ea", "#ffdab9"];

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  async function load() {
    const res = await fetch("/api/courses");
    if (res.ok) setCourses(await res.json());
  }

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    if (!confirm("Delete this course?")) return;
    const res = await fetch(`/api/courses/${id}`, { method: "DELETE" });
    if (res.ok) load();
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
        <h1 className="font-pixel text-lg text-pastel-pink">Courses</h1>
        <p className="font-cursive text-xl text-pastel-lavender mt-1">manage your courses</p>
      </div>

      {!showForm && !editing && (
        <button onClick={() => setShowForm(true)} className="btn btn-primary w-full">
          + Add course
        </button>
      )}

      {(showForm || editing) && (
        <CourseForm
          course={editing}
          colors={COLORS}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
          onSaved={() => {
            load();
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <div className="space-y-3">
        {courses.map((c) => (
          <div
            key={c._id}
            className="card flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: c.colorTag || "#a8d8ea" }}
              />
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-gray-500">{c.weeklyCreditHours} credit hours</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(c)}
                className="text-sm text-pastel-mint hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c._id)}
                className="text-sm text-red-400 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && !showForm && (
        <p className="text-gray-500 text-sm text-center">Add your first course to get started.</p>
      )}
    </div>
  );
}
