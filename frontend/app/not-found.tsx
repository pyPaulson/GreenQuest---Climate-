import Link from "next/link";
import { PackageOpen } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center px-6 py-16 text-center">
      <div className="relative flex max-w-md flex-col items-center">
        <span
          aria-hidden="true"
          className="absolute top-1/2 -z-10 -translate-y-2/3 text-[9rem] font-bold leading-none text-brand-forest/[0.04] sm:text-[11rem]"
        >
          404
        </span>

        <PackageOpen
          aria-hidden="true"
          className="size-24 stroke-[1.4] text-brand-forest"
        />
        <h1 className="mt-5 text-2xl font-semibold text-brand-forest">
          Oops... Wrong box!
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-6 text-brand-forest/60">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-lg bg-brand-forest px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
