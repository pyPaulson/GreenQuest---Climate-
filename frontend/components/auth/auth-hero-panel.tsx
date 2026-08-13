import Image from "next/image";
import Link from "next/link";

export function AuthHeroPanel({
  heading,
  description,
  imageSrc = "/aerial-ghana.svg",
  imageAlt = "Aerial view of Ghanaian forest with a winding road",
  showWordmark = true,
}: {
  heading: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  showWordmark?: boolean;
}) {
  return (
    <div className="relative hidden h-svh overflow-hidden bg-brand-forest-dark lg:sticky lg:top-0 lg:block">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-forest-dark via-brand-forest-dark/70 to-brand-forest-dark/30" />

      <div className="absolute bottom-10 left-8 right-8">
        {showWordmark ? (
          <Link
            href="/"
            className="mb-4 inline-flex text-2xl font-semibold text-white"
          >
            GreenQuest
          </Link>
        ) : null}
        <h2 className="max-w-lg text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
          {description}
        </p>
      </div>
    </div>
  );
}
