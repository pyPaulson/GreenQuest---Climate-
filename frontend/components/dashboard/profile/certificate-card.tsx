import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";

interface CertificateCardProps { title: string; subtitle: string; icon: LucideIcon; iconBgColor?: string }

export function CertificateCard({ title, subtitle, icon: Icon, iconBgColor = "bg-[#a67c00]" }: CertificateCardProps) {
  return (
    <Link
      href="/dashboard/certificate"
      className="flex items-center gap-3 border-b border-brand-forest/10 py-4 last:border-b-0 hover:text-brand-green"
    >
      <span className={`grid size-10 shrink-0 place-items-center rounded-lg text-white ${iconBgColor}`}>
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-brand-forest">{title}</span>
        <span className="mt-0.5 block text-xs text-brand-forest/45">{subtitle}</span>
      </span>
      <ChevronRight className="size-4 text-brand-forest/35" />
    </Link>
  );
}
