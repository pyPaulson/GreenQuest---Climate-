import Image from "next/image";
import { ArrowDown, ArrowUp, Factory, Leaf, Trees } from "lucide-react";
import type { LegacyColumnDef as ColumnDef } from "@tanstack/react-table/legacy";

export type Champion = {
  rank: number;
  name: string;
  institution: string;
  badge: "forest" | "leaf" | "industry";
  points: number;
  trend: "up" | "down" | "same";
  image: string;
};

export const rankingColumns: ColumnDef<Champion>[] = [
  {
    accessorKey: "rank",
    header: "Rank",
    cell: (info) => (
      <span className="font-mono text-xs">
        {String(info.getValue<number>()).padStart(2, "0")}
      </span>
    ),
  },
  {
    accessorKey: "name",
    header: "Champion",
    cell: (info) => {
      const row = info.row.original;
      return (
        <div className="flex items-center gap-3">
          <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-brand-cream ring-1 ring-brand-forest/10">
            <Image src={row.image} alt="" fill sizes="36px" className="object-cover" />
          </span>
          <span className="font-medium">{row.name}</span>
        </div>
      );
    },
  },
  { accessorKey: "institution", header: "Institution / Region" },
  {
    accessorKey: "badge",
    header: "Badge",
    enableSorting: false,
    cell: (info) => {
      const Badge = info.getValue() === "forest" ? Trees : info.getValue() === "industry" ? Factory : Leaf;
      return <Badge className="size-5 text-brand-green" />;
    },
  },
  {
    accessorKey: "points",
    header: "Points",
    cell: (info) => (
      <span className="font-mono text-xs font-medium">
        {info.getValue<number>().toLocaleString()}
      </span>
    ),
  },
  {
    accessorKey: "trend",
    header: "Trend",
    enableSorting: false,
    cell: (info) =>
      info.getValue() === "up" ? (
        <ArrowUp className="size-5 text-emerald-600" />
      ) : info.getValue() === "down" ? (
        <ArrowDown className="size-5 text-red-500" />
      ) : null,
  },
];
