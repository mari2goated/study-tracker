import { Suspense } from "react";
import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-black">
      <h1 className="font-pixel text-xl text-pastel-pink mb-2">StudyTracker</h1>
      <p className="font-cursive text-lg text-pastel-lavender mb-8">welcome back</p>
      <Suspense fallback={<p className="text-gray-400">Loading...</p>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
