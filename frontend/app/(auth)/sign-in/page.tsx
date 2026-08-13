import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { AuthHeroPanel } from "@/components/auth/auth-hero-panel";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign In — GreenQuest",
};

export default function SignInPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <AuthHeroPanel
        heading="Empowering sustainable action across Ghana."
        description="Join the movement bridging high-fidelity climate simulation with real-world impact."
      />

      <div className="flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="mb-8 flex items-center gap-2 text-lg font-semibold text-brand-forest lg:hidden"
          >
            <Leaf className="size-5 text-brand-green" />
            GreenQuest
          </Link>

          <h1 className="text-2xl font-semibold text-brand-forest">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-brand-forest/60">
            Sign in to continue your climate journey.
          </p>

          <div className="mt-8">
            <SignInForm />
          </div>
        </div>
      </div>
    </div>
  );
}
