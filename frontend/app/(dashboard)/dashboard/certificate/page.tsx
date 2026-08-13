import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { CertificateHeader } from "@/components/dashboard/certificate/certificate-header";
import { CertificateView } from "@/components/dashboard/certificate/certificate-view";

export const metadata: Metadata = { title: "Impact Certificate — GreenQuest" };

export default function CertificatePage() {
  return (
    <DashboardShell>
      <div className="certificate-print-page flex w-full max-w-5xl flex-col">
        <CertificateHeader />
        <CertificateView />
      </div>
    </DashboardShell>
  );
}
