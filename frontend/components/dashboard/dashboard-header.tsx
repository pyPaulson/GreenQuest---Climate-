import Link from "next/link";
import Image from "next/image";
import { Bell, Leaf, Menu, Search } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="border-b border-brand-forest/8 bg-brand-cream/95 px-5 sm:px-8 lg:px-10">
      <div className="flex h-20 items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-brand-forest lg:hidden">
          <Leaf className="size-5 text-brand-green" />
          GreenQuest
        </Link>

        <div className="relative hidden w-full max-w-sm sm:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-brand-forest/45" />
          <input
            type="search"
            aria-label="Search challenges and users"
            placeholder="Search challenges, users..."
            className="h-11 w-full rounded-full border border-brand-forest/20 bg-white/70 pl-11 pr-4 text-sm outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/15"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-label="View notifications"
            className="relative grid size-11 place-items-center rounded-full text-brand-forest transition-colors hover:bg-brand-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
          >
            <Bell className="size-5" />
            <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-[#c46d32] ring-2 ring-brand-cream" />
          </button>
          <div className="relative size-10 overflow-hidden rounded-full bg-brand-cream ring-2 ring-white">
            <Image
              src="/avatars/avatar-a.jpg"
              alt="Kofi Mensah"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <button
            type="button"
            aria-label="Open navigation menu"
            className="grid size-11 place-items-center rounded-lg text-brand-forest lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
