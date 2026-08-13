export type Challenge = {
  slug: string;
  title: string;
};

export const challenges: Challenge[] = [
  { slug: "community-cleanup", title: "Community Cleanup" },
  { slug: "tree-planting", title: "Tree Planting" },
  { slug: "solar-adoption", title: "Solar Adoption" },
  { slug: "water-conservation", title: "Water Conservation" },
];

export function getChallenge(slug: string): Challenge {
  return (
    challenges.find((challenge) => challenge.slug === slug) ?? {
      slug,
      title: slug
        .split("-")
        .map((word) => word[0]?.toUpperCase() + word.slice(1))
        .join(" "),
    }
  );
}
