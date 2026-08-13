
import Image from "next/image";

interface AchievementCardProps { title: string; description: string; points: number; timeAgo: string; imageSrc: string; imageAlt: string }

export function AchievementCard({ title, description, points, timeAgo, imageSrc, imageAlt }: AchievementCardProps) {
  return (
    <article className="flex gap-4 border-b border-brand-forest/10 py-5 last:border-b-0">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
        <Image src={imageSrc} alt={imageAlt} fill sizes="64px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-medium text-brand-forest">{title}</h3>
          <span className="text-sm font-medium text-brand-green">+{points} XP</span>
        </div>
        <p className="mt-1 text-sm text-brand-forest/60">{description}</p>
        <p className="mt-2 text-xs text-brand-forest/40">{timeAgo}</p>
      </div>
    </article>
  );
}
