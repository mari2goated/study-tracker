import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/dashboard");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-b from-black via-[#0d0d0f] to-black">
      <h1 className="font-pixel text-2xl md:text-3xl text-pastel-pink mb-2">StudyTracker</h1>
      <p className="font-cursive text-xl text-pastel-lavender mb-8">your 4th semester companion</p>
      <p className="text-gray-400 text-center max-w-md mb-12">
        Track courses, plan study sessions, and build streaks. Made for Software Engineering students.
      </p>
      <div className="flex gap-4">
        <Link href="/login" className="btn btn-primary">
          Login
        </Link>
        <Link href="/signup" className="btn btn-secondary">
          Sign up
        </Link>
      </div>
    </div>
  );
}
