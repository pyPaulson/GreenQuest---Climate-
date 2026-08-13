"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const sidebarNavItems = [
  {
    title: "Profile Settings",
    href: "/dashboard/settings",
  },
  {
    title: "Language",
    href: "/dashboard/settings/language",
  },
  {
    title: "Notifications",
    href: "/dashboard/settings/notifications",
  },
  {
    title: "Privacy & Security",
    href: "/dashboard/settings/privacy",
  },
];

export function SettingsSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1 w-full">
      {sidebarNavItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
              isActive
                ? "bg-[#e8e4d8] text-gray-900"
                : "text-gray-600 hover:bg-[#e8e4d8]/50 hover:text-gray-900"
            }`}
          >
            {item.title}
            {isActive && <ChevronRight className="size-4 text-gray-600" />}
          </Link>
        );
      })}
    </nav>
  );
}
