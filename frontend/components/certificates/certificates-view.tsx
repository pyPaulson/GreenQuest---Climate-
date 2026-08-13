import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Shield,
  Sprout,
} from "lucide-react";

const certificates = [
  {
    title: "Carbon Auditor",
    qualification: "Level 2 Certification",
    issued: "October 24, 2024",
    id: "GQ-CA-02418",
    icon: Shield,
    tone: "bg-[#b68a00]",
  },
  {
    title: "Urban Forester",
    qualification: "Master Class",
    issued: "July 8, 2024",
    id: "GQ-UF-01792",
    icon: Sprout,
    tone: "bg-brand-forest",
  },
] as const;

export function CertificatesView() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <Link
        href="/dashboard/profile"
        className="inline-flex items-center gap-2 text-sm text-brand-green hover:text-brand-forest"
      >
        <ArrowLeft className="size-4" /> Back to Profile
      </Link>

      <header className="mt-8 flex flex-col gap-5 border-b border-brand-forest/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-brand-forest">
            Certificates
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-brand-forest/60">
            Verified qualifications issued through GreenQuest Ghana.
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-2xl font-semibold text-brand-forest">2</p>
          <p className="text-xs text-brand-forest/45">Active credentials</p>
        </div>
      </header>

      <section className="mt-8 overflow-hidden rounded-xl border border-brand-forest/10 bg-[#e8ece5]">
        <div className="hidden grid-cols-[minmax(0,1fr)_11rem_9rem_7rem] gap-5 border-b border-brand-forest/10 px-6 py-3 text-xs font-medium text-brand-forest/45 md:grid">
          <span>Credential</span>
          <span>Issued</span>
          <span>Certificate ID</span>
          <span className="text-right">Status</span>
        </div>

        {certificates.map(({ title, qualification, issued, id, icon: Icon, tone }) => (
          <article
            key={id}
            className="grid gap-5 border-b border-brand-forest/10 px-5 py-6 last:border-b-0 md:grid-cols-[minmax(0,1fr)_11rem_9rem_7rem] md:items-center md:px-6"
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className={`grid size-11 shrink-0 place-items-center rounded-lg text-white ${tone}`}>
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-semibold text-brand-forest">{title}</h2>
                <p className="mt-1 text-sm text-brand-forest/50">{qualification}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-brand-forest/40 md:hidden">Issued</p>
              <p className="mt-1 text-sm text-brand-forest/65 md:mt-0">{issued}</p>
            </div>

            <div>
              <p className="text-xs text-brand-forest/40 md:hidden">Certificate ID</p>
              <p className="mt-1 font-mono text-xs text-brand-forest/60 md:mt-0">{id}</p>
            </div>

            <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-green">
                <CheckCircle2 className="size-3.5" /> Verified
              </span>
              <Link
                href="/dashboard/certificate"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-forest hover:text-brand-green"
              >
                Open <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <p className="mt-5 text-xs leading-5 text-brand-forest/45">
        Credentials are publicly verifiable using their certificate ID and remain valid
        unless revoked by the issuing organization.
      </p>
    </div>
  );
}
