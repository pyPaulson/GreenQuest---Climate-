const stats = [
  { value: "25k", label: "Virtual Trees Planted" },
  { value: "1.2M", label: "Liters Water Saved" },
  { value: "45", label: "Solar Grids Active" },
];

export function StatsSection() {
  return (
    <section className="bg-brand-forest-dark">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 divide-y divide-white/10 px-6 py-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-1 py-6 text-center sm:py-0"
          >
            <p className="text-4xl font-semibold text-brand-mint">
              {stat.value}
            </p>
            <p className="text-sm text-white/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
