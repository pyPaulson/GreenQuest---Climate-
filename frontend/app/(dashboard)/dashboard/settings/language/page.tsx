import type { Metadata } from "next";
import { LanguageForm } from "@/components/dashboard/settings/language-form";

export const metadata: Metadata = { title: "Language Settings — GreenQuest" };

export default function LanguagePage() {
  return <LanguageForm />;
}
