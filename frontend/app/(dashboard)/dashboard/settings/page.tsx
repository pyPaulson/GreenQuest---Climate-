import type { Metadata } from "next";
import { ProfileForm } from "@/components/dashboard/settings/profile-form";
import { PasswordForm } from "@/components/dashboard/settings/password-form";

export const metadata: Metadata = { title: "Settings — GreenQuest" };

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <ProfileForm />
      <PasswordForm />
    </div>
  );
}
