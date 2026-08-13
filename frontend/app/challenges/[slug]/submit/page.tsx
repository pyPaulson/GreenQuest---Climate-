import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getChallenge } from "@/lib/challenges";
import { SubmitEvidenceForm } from "@/components/challenges/submit-evidence-form";
import { EstimatedImpactCard } from "@/components/challenges/estimated-impact-card";
import { VerificationCard } from "@/components/challenges/verification-card";

export const metadata: Metadata = {
  title: "Submit Evidence — GreenQuest",
};

export default async function SubmitEvidencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const challenge = getChallenge(slug);

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <nav className="flex items-center gap-2 text-sm text-brand-forest/50">
        <Link
          href="/challenges"
          className="flex items-center gap-1.5 hover:text-brand-forest"
        >
          <ArrowLeft className="size-3.5" />
          Back to Challenges
        </Link>
        <span>/</span>
        <span className="text-brand-forest/70">{challenge.title}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold text-brand-forest">
        Submit Evidence
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-forest/60">
        Provide details and photographic proof of your completed
        sustainability action to earn Green Points and climb the local
        leaderboard.
      </p>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_320px]">
        <SubmitEvidenceForm />

        <div className="flex flex-col gap-6">
          <EstimatedImpactCard />
          <VerificationCard />
        </div>
      </div>
    </div>
  );
}
