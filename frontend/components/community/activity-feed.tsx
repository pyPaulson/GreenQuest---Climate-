import Image from "next/image";
import { Clock3, Heart, MessageSquare } from "lucide-react";

const activities = [
  { author: "Ama Mensah", avatar: "/avatars/avatar-a.jpg", time: "2 hours ago", points: "+50 pts", text: "Completed the ‘Weekend Makola Cleanup’ quest. Collected 3 bags of recyclable plastics!", image: "/images/g1.png", alt: "Sorted bags of recyclable plastic bottles at Makola Market", likes: 12, comments: 3 },
  { author: "Kwesi Appiah", avatar: "/avatars/avatar-b.jpg", time: "Yesterday", points: "+120 pts", text: "Planted 5 Neem trees along the avenue. Great turnout from the local youth group today.", image: "/images/g2.png", alt: "Young Neem saplings being planted in rich soil", likes: 24, comments: 7 },
] as const;

export function ActivityFeed() {
  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 border-b border-brand-forest/10 pb-4 text-lg font-semibold"><Clock3 className="size-5 text-brand-green" />Recent Activity</h2>
      <div className="mt-5 space-y-5">{activities.map((activity)=><article key={activity.author} className="overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(22,51,42,.07)] ring-1 ring-brand-forest/5"><div className="p-5 sm:p-6"><div className="flex items-start gap-3"><span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-brand-green ring-1 ring-brand-forest/10"><Image src={activity.avatar} alt={activity.author} fill sizes="108px" className="object-cover" /></span><div><p className="text-xs font-medium">{activity.author}</p><p className="font-mono text-[.6rem] text-brand-forest/50">{activity.time}</p></div><span className="ml-auto rounded bg-[#fff4ce] px-2 py-1 font-mono text-[.65rem] text-[#8c6c08]">{activity.points}</span></div><p className="mt-5 text-sm leading-6 text-brand-forest/75">{activity.text}</p><div className="relative mt-4 h-64 overflow-hidden rounded-lg sm:h-80"><Image src={activity.image} alt={activity.alt} fill sizes="(min-width:1024px) 760px,100vw" className="object-cover" /></div></div><div className="flex gap-5 border-t border-brand-forest/10 px-6 py-4 text-xs text-brand-forest/60"><button className="flex items-center gap-1.5 hover:text-brand-green"><Heart className="size-4" />{activity.likes}</button><button className="flex items-center gap-1.5 hover:text-brand-green"><MessageSquare className="size-4" />{activity.comments}</button></div></article>)}</div>
    </section>
  );
}
