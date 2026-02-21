"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Signup failed");
        setLoading(false);
        return;
      }
      router.push("/login?registered=1");
      router.refresh();
    } catch (err) {
      setError("Something went wrong");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-3 rounded-2xl bg-[var(--card)] border border-[var(--border)] focus:border-pastel-pink/50 outline-none transition-colors"
        required
      />
      <input
        type="password"
        placeholder="Password (min 6 chars)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        minLength={6}
        className="w-full px-4 py-3 rounded-2xl bg-[var(--card)] border border-[var(--border)] focus:border-pastel-pink/50 outline-none transition-colors"
        required
      />
      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading ? "Creating account..." : "Sign up"}
      </button>
      <p className="text-gray-400 text-sm text-center">
        Already have an account?{" "}
        <Link href="/login" className="text-pastel-mint hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
