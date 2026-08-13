import Image from "next/image";
import Link from "next/link";
import { Leaf } from "lucide-react";

export function AuthHeroPanel({
  heading,
  description,
}: {
  heading: string;
  description: string;
}) {
  return (
    <div className="relative hidden h-svh overflow-hidden bg-brand-forest-dark lg:sticky lg:top-0 lg:block">
      <Image
        src="/aerial-ghana.svg"
        alt="Aerial view of Ghanaian forest with a winding road"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-forest-dark via-brand-forest-dark/50 to-brand-forest-dark/10" />

      <Link
        href="/"
        className="absolute left-8 top-8 flex items-center gap-2 text-lg font-semibold text-white"
      >
        <Leaf className="size-5 text-brand-mint" />
        GreenQuest
      </Link>

      <div className="absolute bottom-10 left-8 right-8">
        <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
          {description}
        </p>
      </div>
    </div>
  );
}
