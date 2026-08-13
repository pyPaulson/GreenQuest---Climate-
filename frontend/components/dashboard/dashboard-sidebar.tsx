"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CircleHelp,
  Home,
  Leaf,
  LogOut,
  Plus,
  Settings,
  UserRound,
  Zap,
} from "lucide-react";

const primaryLinks = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Challenges", href: "/dashboard/challenges", icon: Zap },
  { label: "Leaderboard", href: "/dashboard/leaderboard", icon: BarChart3 },
  { label: "Profile", href: "/dashboard/profile", icon: UserRound },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
] as const;

const utilityLinks = [
  { label: "Help", href: "/dashboard/help", icon: CircleHelp },
  { label: "Logout", href: "/sign-in", icon: LogOut },
] as const;

export function DashboardSidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col bg-brand-forest-dark text-white lg:flex">
      <div className="px-6 pb-7 pt-8">
        <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold">
          <Leaf className="size-5 text-brand-mint" />
          GreenQuest
        </Link>
        <p className="mt-1 text-xs text-white/55">Ghana Sustainability Hub</p>

        <Link
          href="/dashboard/challenges/submit"
          className="mt-8 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#2c7358] px-4 text-sm font-medium transition-colors hover:bg-[#37876a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint"
        >
          <Plus className="size-4" />
          New Quest
        </Link>
      </div>

      <nav aria-label="Dashboard navigation">
        <ul>
          {primaryLinks.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-12 items-center gap-3 border-l-2 px-6 text-sm transition-colors ${
                    isActive
                      ? "border-brand-mint bg-white/10 text-white"
                      : "border-transparent text-white/65 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <nav className="mt-auto pb-6" aria-label="Support navigation">
        <ul>
          {utilityLinks.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center gap-3 px-6 text-sm text-white/65 transition-colors hover:text-white"
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
