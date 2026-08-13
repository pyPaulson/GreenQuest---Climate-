import { Sprout, Medal, DollarSign, Shield } from "lucide-react";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ProfileHeader } from "@/components/dashboard/profile/profile-header";
import { StatCard } from "@/components/dashboard/profile/stat-card";
import { AchievementCard } from "@/components/dashboard/profile/achievement-card";
import { CertificateCard } from "@/components/dashboard/profile/certificate-card";

export default function ProfilePage() {
  return (
    <DashboardShell>
      <div className="flex w-full max-w-6xl flex-col">
        <ProfileHeader />

        <section className="my-10 grid divide-y divide-brand-forest/15 border-b border-brand-forest/15 pb-10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <StatCard
            title="Total Quests"
            value="42"
            trend="+5 this month"
            icon={Sprout}
            iconBgColor="bg-[#f5ebd5]"
            iconColor="text-[#8c7324]"
          />
          <StatCard
            title="Impact Rank"
            value="Top 5%"
            subtext="Across Greater Accra region"
            icon={Medal}
            iconBgColor="bg-brand-mint/20"
            iconColor="text-brand-forest"
          />
          <StatCard
            title="Rewards Earned"
            value="12.5k"
            subtext="Green Tokens (GQT)"
            icon={DollarSign}
            iconBgColor="bg-gray-100"
            iconColor="text-brand-forest"
          />
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.6fr)]">
          <section className="rounded-xl border border-brand-forest/10 bg-[#e8ece5] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-brand-forest/10 pb-4">
              <h2 className="text-lg font-semibold text-brand-forest">Recent activity</h2>
              <Link href="/dashboard/achievements" className="text-sm font-medium text-brand-green hover:underline">View All</Link>
            </div>
            <div>
              <AchievementCard
                title="Achimota Forest Cleanup"
                description="Removed 50kg of plastic waste."
                points={500}
                timeAgo="2 days ago"
                imageSrc="/forest.png"
                imageAlt="Forest cleanup"
              />
              <AchievementCard
                title="Solar Transition Pioneer"
                description="Switched 50% home energy to solar."
                points={1200}
                timeAgo="1 week ago"
                imageSrc="/solar-farm.png"
                imageAlt="Solar panels"
              />
            </div>
          </section>

          <section className="rounded-xl border border-brand-forest/10 bg-[#e8ece5] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-brand-forest/10 pb-4">
              <h2 className="text-lg font-semibold text-brand-forest">Certificates</h2>
              <Link
                href="/dashboard/certificates"
                className="text-sm font-medium text-brand-forest hover:underline"
              >
                Manage
              </Link>
            </div>
            <div>
              <CertificateCard
                title="Carbon Auditor"
                subtitle="Level 2 Certification"
                icon={Shield}
                iconBgColor="bg-[#a67c00]"
              />
              <CertificateCard
                title="Urban Forester"
                subtitle="Master Class"
                icon={Sprout}
                iconBgColor="bg-brand-forest"
              />
            </div>
          </section>
        </div>
      </div>
    </DashboardShell>
  );
}
