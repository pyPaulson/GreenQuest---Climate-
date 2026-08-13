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
        imageSrc="/images/Left%20Split_%20Image%20Panel.png"
        imageAlt="Aerial view of a green Ghanaian landscape at sunrise"
        showWordmark={false}
      />

      <div className="flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="mb-8 flex items-center gap-1.5 text-sm font-semibold text-brand-forest"
          >
            <Leaf className="size-4 fill-brand-green text-brand-green" />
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
