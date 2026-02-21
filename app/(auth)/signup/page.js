import SignupForm from "@/components/forms/SignupForm";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-black">
      <h1 className="font-pixel text-xl text-pastel-pink mb-2">StudyTracker</h1>
      <p className="font-cursive text-lg text-pastel-lavender mb-8">join the journey</p>
      <SignupForm />
    </div>
  );
}
