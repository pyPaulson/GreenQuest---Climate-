"use client";

import { Download, Leaf, Link2, Medal, Printer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePrint } from "@/hooks/use-print";

export function CertificateView() {
  const printCertificate = usePrint();

  function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <header className="certificate-actions flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-forest">
            Impact Certificate
          </h1>
          <p className="mt-1 text-sm text-brand-forest/60">
            Official verification of your environmental contributions.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="h-10 gap-2 bg-white px-4" onClick={printCertificate}>
            <Printer className="size-4" />
            Print
          </Button>
          <Button type="button" variant="outline" className="h-10 gap-2 bg-white px-4" onClick={shareOnLinkedIn}>
            <Link2 className="size-4" />
            Share to LinkedIn
          </Button>
          <Button type="button" className="h-10 gap-2 bg-brand-forest px-4 text-white hover:bg-brand-green" onClick={printCertificate}>
            <Download className="size-4" />
            Download PDF
          </Button>
        </div>
      </header>

      <article className="certificate-sheet relative mx-auto mt-8 flex min-h-[760px] max-w-3xl flex-col overflow-hidden bg-white px-8 py-14 text-center shadow-[0_18px_50px_rgba(22,51,42,0.10)] ring-1 ring-brand-forest/10 sm:px-14 sm:py-16">
        <Corner className="left-4 top-4 border-l border-t" />
        <Corner className="right-4 top-4 border-r border-t" />
        <Corner className="bottom-4 left-4 border-b border-l" />
        <Corner className="bottom-4 right-4 border-b border-r" />

        <div className="mx-auto grid size-16 place-items-center rounded-full bg-brand-forest text-white">
          <Leaf className="size-7" />
        </div>
        <p className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-brand-forest">
          GreenQuest Ghana
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand-forest sm:text-3xl">
          Certificate of Verified Impact
        </h2>

        <p className="mt-16 text-sm text-brand-forest/60">This acknowledges that</p>
        <p className="mt-5 text-3xl font-semibold tracking-tight text-brand-forest sm:text-4xl">
          Kwame Mensah
        </p>
        <p className="mx-auto mt-8 max-w-lg text-sm leading-6 text-brand-forest/65">
          has actively participated in the GreenQuest sustainability initiative and
          has successfully completed verified challenges contributing to regional
          climate goals.
        </p>

        <div className="mx-auto mt-10 w-full max-w-sm rounded-xl bg-brand-cream px-6 py-7 ring-1 ring-brand-forest/10">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-brand-forest/60">
            Total carbon dioxide avoided
          </p>
          <p className="mt-3 text-4xl font-semibold text-brand-green">
            1,240 <span className="text-lg font-medium">kg CO₂e</span>
          </p>
          <p className="mt-3 text-xs text-brand-green">✓ Verified via Climate Town Analytics</p>
        </div>

        <div className="mt-auto grid grid-cols-[1fr_auto_1fr] items-end gap-5 pt-14">
          <div className="border-t border-brand-forest/20 pt-3 text-left">
            <p className="font-mono text-[0.65rem] italic tracking-wider text-brand-forest/70">Director of Ops</p>
            <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-widest text-brand-forest/55">Issuance officer</p>
          </div>

          <div className="grid size-20 place-items-center rounded-full border border-brand-forest/25 bg-brand-cream shadow-inner">
            <div className="grid size-14 place-items-center rounded-full border border-dashed border-brand-forest/35 text-brand-forest">
              <Medal className="size-5" />
              <span className="-mt-2 text-[0.46rem] font-semibold uppercase tracking-wider">Official seal</span>
            </div>
          </div>

          <div className="border-t border-brand-forest/20 pt-3 text-right">
            <p className="font-mono text-[0.65rem] tracking-wider text-brand-forest/70">Aug 13, 2026</p>
            <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-widest text-brand-forest/55">Date of issue</p>
          </div>
        </div>
      </article>
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return <span aria-hidden="true" className={`absolute size-7 border-brand-green/35 ${className}`} />;
}
