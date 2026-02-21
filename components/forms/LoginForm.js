"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (res?.error) {
        setError(res.error);
        setLoading(false);
        return;
      }
      window.location.href = callbackUrl;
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
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-3 rounded-2xl bg-[var(--card)] border border-[var(--border)] focus:border-pastel-pink/50 outline-none transition-colors"
        required
      />
      <button type="submit" disabled={loading} className="btn btn-primary w-full">
        {loading ? "Logging in..." : "Login"}
      </button>
      <p className="text-gray-400 text-sm text-center">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-pastel-mint hover:underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}
