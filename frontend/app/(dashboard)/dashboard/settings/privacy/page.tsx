import type { Metadata } from "next";
import { PrivacyForm } from "@/components/dashboard/settings/privacy-form";

export const metadata: Metadata = { title: "Privacy & Security — GreenQuest" };

export default function PrivacyPage() {
  return <PrivacyForm />;
}
