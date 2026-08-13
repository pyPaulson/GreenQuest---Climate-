import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { AuthHeroPanel } from "@/components/auth/auth-hero-panel";
import { RegisterForm } from "@/components/register/register-form";

export const metadata: Metadata = {
  title: "Register — GreenQuest",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;

  return (
    <div className="grid min-h-svh lg:grid-cols-2 lg:items-start">
      <AuthHeroPanel
        heading="Empowering sustainable action across Ghana."
        description="Join the national initiative bridging digital simulation with real-world climate impact."
        imageSrc="/forest.png"
        imageAlt="Aerial view of a dense green forest and winding river"
      />

      <div className="flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-8 flex items-center gap-2 text-lg font-semibold text-brand-forest lg:hidden"
          >
            <Leaf className="size-5 text-brand-green" />
            GreenQuest
          </Link>

          <h1 className="text-2xl font-semibold text-brand-forest">
            Register
          </h1>
          <p className="mt-1 text-sm text-brand-forest/60">
            Create your profile to start contributing to Ghana&apos;s
            sustainable future.
          </p>

          <div className="mt-8">
            <RegisterForm defaultRole={role} />
          </div>
        </div>
      </div>
    </div>
  );
}
