import { Leaf, Smile, Sprout } from "lucide-react";

export const impactMetrics = [
  {
    label: "CO₂ mitigated",
    value: "12,450t",
    progress: 75,
    icon: Leaf,
    accentClassName: "bg-brand-forest/70",
  },
  {
    label: "Citizen happiness",
    value: "94%",
    progress: 94,
    icon: Smile,
    accentClassName: "bg-[#c9a227]",
  },
] as const;

export const challenges = [
  {
    title: "Solar Transition",
    points: "+500 pts",
    description:
      "Audit local energy usage and identify three community buildings for potential solar adoption.",
    supports: "Solar Technician",
    image: "/solar-farm.png",
    imageAlt: "Solar panels powering a community",
  },
  {
    title: "Waste Recovery",
    points: "+450 pts",
    description:
      "Map informal waste collection routes in your district to optimize organic sorting.",
    supports: "Biogas Operator",
    image: "/waste.png",
    imageAlt: "Community recycling program",
  },
  {
    title: "Urban Forest",
    points: "+600 pts",
    description:
      "Identify and photograph three native tree species suitable for roadside planting.",
    supports: "Reforestation Worker",
    image: "/forest.png",
    imageAlt: "Forest canopy viewed from above",
  },
] as const;

export const communityHeroMetrics = [
  { label: "CO₂ avoided", value: "1.2k", suffix: "tons", icon: Leaf },
  { label: "Trees planted", value: "4,500", suffix: "saplings", icon: Sprout },
] as const;
