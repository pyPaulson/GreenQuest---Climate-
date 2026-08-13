"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Climate Town", href: "/climate-town" },
  { label: "The Bridge", href: "/the-bridge" },
  { label: "GreenQuest", href: "/" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black/5 bg-brand-cream">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-brand-forest"
        >
          GreenQuest
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-brand-forest/70 sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                  ? "page"
                  : undefined
              }
              className={
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`))
                  ? "text-brand-forest underline decoration-brand-green decoration-2 underline-offset-8"
                  : "transition-colors hover:text-brand-forest"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/sign-in"
            className="text-brand-forest/80 transition-colors hover:text-brand-forest"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="font-medium text-brand-forest transition-colors hover:text-brand-green"
          >
            Join Quest
          </Link>
        </div>
      </div>
    </header>
  );
}
