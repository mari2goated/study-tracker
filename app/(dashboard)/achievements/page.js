"use client";

import { useEffect, useState } from "react";

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState([]);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetch("/api/achievements"), fetch("/api/streak")])
      .then(async ([aRes, sRes]) => {
        if (aRes.ok) setAchievements(await aRes.json());
        if (sRes.ok) {
          const s = await sRes.json();
          setStreak(s.streak);
        }
      })
      .finally(() => setLoading(false));
  }, []);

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
        <h1 className="font-pixel text-lg text-pastel-pink">Achievements</h1>
        <p className="font-cursive text-xl text-pastel-lavender mt-1">your progress</p>
      </div>

      <div className="card flex items-center gap-4">
        <span className="text-4xl">🔥</span>
        <div>
          <p className="font-pixel text-sm text-pastel-peach">Current streak</p>
          <p className="text-2xl font-cursive text-pastel-mint">{streak} days</p>
          <p className="text-xs text-gray-500 mt-1">Study 7 consecutive days to unlock Week Warrior</p>
        </div>
      </div>

      <div className="card">
        <h2 className="font-pixel text-sm text-pastel-blue mb-4">Unlocked</h2>
        {achievements.length === 0 ? (
          <p className="text-gray-500 text-sm">No achievements yet. Complete a 7-day streak to get your first!</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {achievements.map((a) => (
              <div
                key={a._id}
                className="flex items-center gap-4 p-4 rounded-2xl bg-black/30 border border-[var(--border)]"
              >
                <span className="text-2xl">{a.icon || "🏆"}</span>
                <div>
                  <p className="font-medium text-gray-100">{a.title}</p>
                  <p className="text-xs text-gray-500">{a.condition}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {new Date(a.unlockedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
