import Link from "next/link";

import { EstimatedImpactCard } from "@/components/challenges/estimated-impact-card";
import { SubmitEvidenceForm } from "@/components/challenges/submit-evidence-form";
import { VerificationCard } from "@/components/challenges/verification-card";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function SubmitEvidencePage() {
  return (
    <DashboardShell>
      <div className="mx-auto w-full max-w-5xl">
        <nav className="flex items-center gap-2 text-sm text-brand-forest/60" aria-label="Breadcrumb">
          <Link href="/dashboard/challenges" className="hover:text-brand-green">
            ← Back to Challenges
          </Link>
          <span>/</span>
          <span className="text-brand-forest">Community Cleanup</span>
        </nav>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Submit Evidence</h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-brand-forest/65">
          Provide details and photographic proof of your completed sustainability action to
          earn Green Points and climb the local leaderboard.
        </p>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <SubmitEvidenceForm />
          <aside className="space-y-5 lg:sticky lg:top-8">
            <EstimatedImpactCard />
            <VerificationCard />
          </aside>
        </div>
      </div>
    </DashboardShell>
  );
}
