import { Construction } from "lucide-react";

export function ComingSoonPanel({ label }: { label: string }) {
  return (
    <section className="mt-10 flex flex-col items-center gap-3 rounded-xl bg-white px-6 py-20 text-center shadow-[0_8px_24px_rgba(22,51,42,.07)] ring-1 ring-brand-forest/8">
      <span className="grid size-12 place-items-center rounded-full bg-brand-mint-soft text-brand-green">
        <Construction className="size-6" />
      </span>
      <h2 className="text-lg font-semibold text-brand-forest">
        {label} rankings are on the way
      </h2>
      <p className="max-w-sm text-sm leading-6 text-brand-forest/60">
        We&apos;re still tallying {label.toLowerCase()} results. Check back
        soon, or switch to Individual to see the current standings.
      </p>
    </section>
  );
}
