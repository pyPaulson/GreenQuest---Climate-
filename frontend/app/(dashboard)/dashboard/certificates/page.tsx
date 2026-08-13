import type { Metadata } from "next";

import { CertificatesView } from "@/components/certificates/certificates-view";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata: Metadata = { title: "Verified Certificates — GreenQuest" };

export default function CertificatesPage() {
  return <DashboardShell><CertificatesView /></DashboardShell>;
}
