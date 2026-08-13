import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";

export function VerificationCard({
  coordinates,
}: {
  coordinates?: string;
}) {
  return (
    <div className="rounded-xl border border-brand-forest/10 bg-[#f9f8f4] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <MapPin className="size-4 text-orange-600" />
          <h2 className="text-base font-semibold text-brand-forest">
            Verification
          </h2>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-brand-mint-soft px-2.5 py-1 text-xs font-medium text-brand-green">
          <CheckCircle2 className="size-3.5" />
          Auto
        </span>
      </div>

      <p className="mt-3 text-sm leading-6 text-brand-forest/60">
        Location will be extracted automatically from photo metadata upon
        upload.
      </p>

      <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl">
        <Image
          src="/map-preview.svg"
          alt="Map preview of the submission location"
          fill
          className="object-cover"
        />
      </div>

      <div className="mt-3 rounded-lg bg-brand-cream px-3 py-2 text-center font-mono text-xs text-brand-forest/50">
        {coordinates ?? "Lat / Lng — Pending Upload..."}
      </div>
    </div>
  );
}
