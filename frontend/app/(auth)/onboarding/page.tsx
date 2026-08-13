import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import { RoleSelectionForm } from "@/components/onboarding/role-selection-form";

export const metadata: Metadata = {
  title: "Onboarding — GreenQuest",
};

const steps = [
  { number: 1, label: "Role" },
  { number: 2, label: "Profile" },
  { number: 3, label: "Town" },
];

export default function OnboardingPage() {
  return (
    <div className="flex min-h-svh flex-col bg-brand-cream">
      <header className="border-b border-black/5">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold text-brand-forest"
          >
            <Leaf className="size-5 text-brand-green" />
            GreenQuest
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 py-16">
        <ol className="flex items-center gap-3">
          {steps.map((step, i) => (
            <li key={step.number} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-full text-sm font-medium",
                    step.number === 1
                      ? "bg-brand-forest text-white"
                      : "border border-black/15 text-brand-forest/40"
                  )}
                >
                  {step.number}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    step.number === 1
                      ? "font-medium text-brand-forest"
                      : "text-brand-forest/40"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <span className="h-px w-10 bg-black/10" />
              )}
            </li>
          ))}
        </ol>

        <h1 className="mt-10 text-center text-3xl font-semibold text-brand-forest">
          Who are you?
        </h1>
        <p className="mt-3 max-w-md text-center text-sm leading-6 text-brand-forest/60">
          Select your primary role to tailor your GreenQuest experience. This
          helps us provide relevant challenges and community connections.
        </p>

        <div className="mt-10 w-full">
          <RoleSelectionForm />
        </div>
      </main>
    </div>
  );
}
