import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { SettingsSidebar } from "@/components/dashboard/settings/settings-sidebar";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell>
      <div className="flex flex-col max-w-5xl w-full">
        <div className="mb-8">
          <Link
            href="/dashboard/profile"
            className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:text-brand-forest"
          >
            <ArrowLeft className="size-4" /> Back to Profile
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Settings</h1>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          <aside className="shrink-0 self-start lg:sticky lg:top-8 lg:w-52">
            <SettingsSidebar />
          </aside>

          <main className="max-w-3xl flex-1 rounded-xl border border-brand-forest/10 bg-[#f9f8f4] p-8 shadow-sm">
            {children}
          </main>
        </div>
      </div>
    </DashboardShell>
  );
}
