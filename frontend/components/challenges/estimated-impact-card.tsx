import { Leaf } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function EstimatedImpactCard() {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand-mint-soft text-brand-green">
          <Leaf className="size-4" />
        </span>
        <h2 className="text-base font-semibold text-brand-forest">
          Estimated Impact
        </h2>
      </div>

      <div className="mt-5">
        <p className="text-xs text-brand-forest/50">Potential Reward</p>
        <p className="mt-1 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-brand-forest">250</span>
          <span className="text-sm font-medium text-brand-forest/50">
            pts
          </span>
        </p>
        <Progress value={45} className="mt-3">
          <div className="sr-only">45% to next level</div>
        </Progress>
        <p className="mt-1.5 text-xs text-brand-forest/50">
          45% to next level
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-xl bg-brand-cream px-4 py-3">
        <span
          className="size-8 shrink-0 rounded-full border-2 border-dashed border-brand-forest/25"
          aria-hidden="true"
        />
        <p className="text-xs font-medium text-brand-forest/60">
          CO<sub>2</sub> Diversion
        </p>
      </div>
    </div>
  );
}
