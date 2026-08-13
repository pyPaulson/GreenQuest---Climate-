import Link from "next/link";
import { CircleGauge, Leaf, MapPin } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { EvidenceForm } from "@/components/challenges/evidence-form";

export default function SubmitEvidencePage() {
  return (
    <DashboardShell>
      <nav className="flex items-center gap-2 text-sm text-brand-forest/60" aria-label="Breadcrumb">
        <Link href="/dashboard/challenges" className="hover:text-brand-green">← Back to Challenges</Link>
        <span>/</span><span className="text-brand-forest">Community Cleanup</span>
      </nav>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Submit Evidence</h1>
      <p className="mt-2 max-w-2xl text-base leading-7 text-brand-forest/65">Provide details and photographic proof of your completed sustainability action to earn Green Points and climb the local leaderboard.</p>

      <div className="mt-10 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <EvidenceForm />
        <aside className="space-y-6">
          <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-brand-forest/8">
            <h2 className="flex items-center gap-3 text-lg font-semibold"><span className="grid size-9 place-items-center rounded-lg bg-brand-mint-soft"><Leaf className="size-5 text-brand-green" /></span>Estimated Impact</h2>
            <div className="mt-7 flex items-end justify-between gap-3"><p className="text-sm text-brand-forest/65">Potential Reward</p><p className="text-4xl font-semibold">250<span className="ml-1 text-base font-normal text-brand-forest/50">pts</span></p></div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-forest/10"><div className="h-full w-[45%] rounded-full bg-brand-green" /></div>
            <p className="mt-2 text-right font-mono text-[.65rem] tracking-wider text-brand-forest/50">45% to next level</p>
            <div className="mt-6 flex items-center gap-4 rounded-lg bg-brand-cream p-4"><CircleGauge className="size-12 text-brand-forest/70" /><div><p className="font-mono text-[.65rem] uppercase tracking-widest text-brand-forest/55">CO₂ Diversion</p><p className="mt-1 text-sm font-medium">Calculated after upload</p></div></div>
          </section>
          <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-brand-forest/8">
            <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-lg font-semibold"><MapPin className="size-5 text-[#d0642d]" />Verification</h2><span className="rounded bg-brand-mint-soft px-2 py-1 font-mono text-[.65rem] text-brand-green">✓ Auto</span></div>
            <p className="mt-5 text-sm leading-6 text-brand-forest/65">Location will be extracted automatically from photo metadata upon upload.</p>
            <div className="relative mt-5 grid h-44 place-items-center overflow-hidden rounded-lg bg-[linear-gradient(25deg,#94d8e3_0_35%,#e2ead8_35%_100%)]"><div className="absolute inset-0 opacity-30 [background-image:linear-gradient(30deg,transparent_48%,#5f947d_49%_51%,transparent_52%),linear-gradient(150deg,transparent_48%,#5f947d_49%_51%,transparent_52%)] [background-size:60px_60px]"/><span className="relative grid size-12 place-items-center rounded-full bg-white shadow-md"><MapPin className="size-6 text-[#d0642d]" /></span></div>
            <p className="mt-6 rounded-lg bg-brand-cream px-4 py-3 font-mono text-[.65rem] tracking-wider text-brand-forest/45">Lat / Lng Pending Upload...</p>
          </section>
        </aside>
      </div>
    </DashboardShell>
  );
}
