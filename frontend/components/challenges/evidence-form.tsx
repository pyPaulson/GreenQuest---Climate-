import Link from "next/link";
import { Camera, Info, Send } from "lucide-react";

export function EvidenceForm() {
  return (
    <form className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-brand-forest/8 sm:p-8">
      <label className="block text-sm font-medium">
        Action Category <span className="text-red-600">*</span>
        <select required className="mt-2 h-12 w-full rounded-lg border border-brand-forest/20 bg-brand-cream px-4 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20">
          <option value="">Select the type of action you completed...</option>
          <option>Community cleanup</option><option>Renewable energy</option><option>Tree planting</option>
        </select>
      </label>
      <label className="mt-7 block text-sm font-medium">
        <span className="flex items-center justify-between gap-4"><span>Description of Action <span className="text-red-600">*</span></span><span className="font-mono text-[.65rem] font-normal text-brand-forest/50">0/500</span></span>
        <textarea required maxLength={500} rows={5} placeholder="Briefly describe what you did, who was involved, and the immediate outcome..." className="mt-2 w-full resize-none rounded-lg border border-brand-forest/20 bg-brand-cream p-4 text-sm leading-6 outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20" />
      </label>
      <label className="mt-7 block text-sm font-medium">
        Photographic Evidence <span className="text-red-600">*</span>
        <span className="mt-3 flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-forest/25 bg-brand-cream/45 p-6 text-center transition-colors hover:border-brand-green hover:bg-brand-mint-soft/30">
          <span className="grid size-14 place-items-center rounded-full bg-brand-mint-soft"><Camera className="size-6 text-brand-green" /></span>
          <span className="mt-4 text-sm font-medium">Click to upload or drag and drop</span>
          <span className="mt-1 text-xs font-normal text-brand-forest/55">SVG, PNG, JPG or GIF (max. 10MB)</span>
          <input type="file" accept="image/*" className="sr-only" />
        </span>
      </label>
      <p className="mt-3 flex items-start gap-2 font-mono text-[.65rem] leading-4 tracking-wide text-brand-forest/55"><Info className="mt-0.5 size-3.5 shrink-0" />Ensure GPS metadata is enabled on your camera for automatic verification.</p>
      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-brand-forest/10 pt-6 sm:flex-row sm:justify-end">
        <button type="button" className="min-h-11 px-6 text-sm font-medium text-brand-green">Save Draft</button>
        <Link href="/dashboard/challenges/success" className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-green px-7 text-sm font-medium text-white transition-colors hover:bg-brand-forest">Submit Quest <Send className="size-4" /></Link>
      </div>
    </form>
  );
}
