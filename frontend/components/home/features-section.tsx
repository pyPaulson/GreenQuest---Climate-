import { GraduationCap, Leaf, Medal, Recycle } from "lucide-react";

const features = [
  {
    icon: Recycle,
    title: "Simulate",
    description:
      "Design and test sustainable urban plans in our high-fidelity digital twin of Ghanaian districts.",
  },
  {
    icon: GraduationCap,
    title: "Learn",
    description:
      "Access localized climate data and understand the impact of emissions specific to your region.",
  },
  {
    icon: Leaf,
    title: "Act",
    description:
      "Translate virtual plans into real-world quests. Join community drives and verifiable impact projects.",
  },
  {
    icon: Medal,
    title: "Compete",
    description:
      "Rise up the national leaderboard. Earn dimensional medal badges for your contributions.",
  },
];

export function FeaturesSection() {
  return (
    <section className="mx-auto w-full max-w-6xl border-t border-black/5 px-6 py-16 sm:py-20">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title}>
            <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-sand text-brand-green">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-brand-forest">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-brand-forest/60">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
