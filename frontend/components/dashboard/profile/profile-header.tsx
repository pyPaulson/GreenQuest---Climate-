import Image from "next/image";
import Link from "next/link";
import { MapPin, ShieldCheck } from "lucide-react";

export function ProfileHeader() {
  return (
    <header className="border-b border-brand-forest/15 pb-9">
      <div className="grid gap-7 lg:grid-cols-[9.75rem_minmax(0,1fr)_auto] lg:items-end">
        <div className="relative w-fit">
          <Image
            src="/avatars/avatar-a.jpg"
            alt="Kofi Mensah"
            width={156}
            height={156}
            priority
            className="size-32 rounded-xl object-cover sm:size-[9.75rem]"
          />
          <span className="absolute -bottom-2 -right-2 grid size-11 place-items-center rounded-full border-2 border-brand-cream bg-brand-forest text-white">
            <ShieldCheck className="size-5" />
          </span>
        </div>

        <div className="self-center">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-brand-green">
            Member GQ-02418
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-brand-forest sm:text-5xl">
            Kofi Mensah
          </h1>
          <p className="mt-4 flex items-center gap-2 text-base text-brand-forest/55 sm:text-lg">
            <MapPin className="size-5" /> Greater Accra, Ghana
          </p>
        </div>

        <Link
          href="/dashboard/settings"
          className="mb-1 w-fit border-b border-brand-forest pb-1 text-base font-medium text-brand-forest hover:border-brand-green hover:text-brand-green"
        >
          Edit profile
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-forest/45">
          Current focus
        </p>
        <p className="max-w-4xl text-base leading-7 text-brand-forest/65">
          Urban reforestation and community-led waste management across Makola and
          surrounding districts. Climate Steward, level 4.
        </p>
      </div>
    </header>
  );
}
