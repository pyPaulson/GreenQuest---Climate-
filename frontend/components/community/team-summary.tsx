import Image from "next/image";
import Link from "next/link";

const members = [
  { name: "Ama Mensah", image: "/avatars/avatar-a.jpg" },
  { name: "Kwesi Appiah", image: "/avatars/avatar-b.jpg" },
  { name: "Esi Serwaa", image: "/avatars/avatar-c.jpg" },
  { name: "Adwoa Nartey", image: "/team-member-4.png" },
] as const;

export function TeamSummary() {
  return (
    <section className="flex min-h-32 flex-col gap-5 rounded-xl bg-white p-6 shadow-[0_10px_28px_rgba(22,51,42,.08)] ring-1 ring-brand-forest/5 sm:flex-row sm:items-center sm:justify-between">
      <div><h2 className="font-semibold">Team Members (24)</h2><div className="mt-3 flex -space-x-2">{members.map((member)=><span key={member.name} className="relative size-9 overflow-hidden rounded-full border-2 border-white bg-brand-green"><Image src={member.image} alt={member.name} fill sizes="36px" className="object-cover" /></span>)}<span className="grid size-9 place-items-center rounded-full border-2 border-white bg-brand-cream text-xs text-brand-forest/60">+20</span></div></div>
      <Link href="/register" className="flex min-h-11 items-center justify-center rounded-lg bg-brand-green px-6 text-sm font-medium text-white transition-colors hover:bg-brand-forest">Join Team</Link>
    </section>
  );
}
