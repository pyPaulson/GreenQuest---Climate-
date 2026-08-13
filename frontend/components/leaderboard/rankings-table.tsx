"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Factory, Filter, Leaf, Search, Trees } from "lucide-react";
import { flexRender } from "@tanstack/react-table";
import { getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useLegacyTable, type LegacyColumnDef as ColumnDef } from "@tanstack/react-table/legacy";
import type { SortingState, ColumnFiltersState } from "@tanstack/table-core";

type Champion = { rank: number; name: string; institution: string; badge: "forest" | "leaf" | "industry"; points: number; trend: "up" | "down" | "same"; image: string };
const names = ["Abena Serwaa", "Emmanuel Appiah", "Ibrahim Sulemana", "Grace Ofori", "David Odoi", "Nana Adwoa", "Kojo Asante", "Akosua Boateng", "Daniel Tetteh", "Efua Owusu", "Joseph Addo", "Adjoa Frimpong", "Samuel Quaye", "Mavis Agyeman", "Kwabena Sarpong", "Linda Nartey", "Felix Mensimah", "Gifty Danso", "Michael Lartey", "Priscilla Amoako", "Yaw Bediako", "Beatrice Koomson", "Isaac Arthur", "Dorcas Nortey"];
const institutions = ["Volta Sustainers", "Cape Coast Green", "Tamale Solar Initiative", "Sunyani Eco", "Tema Industrial", "Accra Climate Lab"];
const avatars = ["/avatars/avatar-a.jpg", "/avatars/avatar-b.jpg", "/avatars/avatar-c.jpg"];
const champions: Champion[] = names.map((name, index) => ({ rank: index + 4, name, institution: institutions[index % institutions.length], badge: (["forest", "leaf", "industry"] as const)[index % 3], points: 10850 - index * 245, trend: (["up", "same", "down"] as const)[index % 3], image: avatars[index % avatars.length] }));

const columns: ColumnDef<Champion>[] = [
  { accessorKey: "rank", header: "Rank", cell: info => <span className="font-mono text-xs">{String(info.getValue<number>()).padStart(2, "0")}</span> },
  { accessorKey: "name", header: "Champion", cell: info => { const row=info.row.original; return <div className="flex items-center gap-3"><span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-brand-cream ring-1 ring-brand-forest/10"><Image src={row.image} alt="" fill sizes="108px" className="object-cover" /></span><span className="font-medium">{row.name}</span></div>; } },
  { accessorKey: "institution", header: "Institution / Region" },
  { accessorKey: "badge", header: "Badge", enableSorting: false, cell: info => { const Badge=info.getValue()==="forest"?Trees:info.getValue()==="industry"?Factory:Leaf; return <Badge className="size-5 text-brand-green"/>; } },
  { accessorKey: "points", header: "Points", cell: info => <span className="font-mono text-xs font-medium">{info.getValue<number>().toLocaleString()}</span> },
  { accessorKey: "trend", header: "Trend", enableSorting: false, cell: info => info.getValue()==="up"?<ArrowUp className="size-5 text-emerald-600"/>:info.getValue()==="down"?<ArrowDown className="size-5 text-red-500"/>:null },
];

export function RankingsTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  // TanStack v9 exposes the stable v8-style row-model adapter as useLegacyTable.
  const table = useLegacyTable({
    data: champions,
    columns,
    state: { sorting, globalFilter, columnFilters },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } }
  });
  const pageIndex=table.getState().pagination.pageIndex; const pageSize=table.getState().pagination.pageSize; const total=table.getFilteredRowModel().rows.length; const pageCount=table.getPageCount();
  return (
    <section className="mt-8 overflow-hidden rounded-xl bg-white shadow-[0_8px_24px_rgba(22,51,42,.07)] ring-1 ring-brand-forest/8">
      <div className="flex flex-col gap-4 border-b border-brand-forest/10 p-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">National Rankings</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-forest/45"/>
            <input value={globalFilter} onChange={e=>setGlobalFilter(e.target.value)} placeholder="Search champions..." className="h-11 w-full rounded-lg border border-brand-forest/20 bg-brand-cream pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 sm:w-64"/>
          </label>
          <div className="relative">
            <select
              value={(table.getColumn("institution")?.getFilterValue() as string) ?? ""}
              onChange={(e) => table.getColumn("institution")?.setFilterValue(e.target.value)}
              className="flex h-11 w-full appearance-none items-center justify-center gap-2 rounded-lg border border-brand-forest/20 pl-10 pr-8 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 bg-transparent sm:w-auto"
            >
              <option value="">All Regions</option>
              {institutions.map(inst => (
                <option key={inst} value={inst}>{inst}</option>
              ))}
            </select>
            <Filter className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-forest/45 pointer-events-none" />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-brand-cream/70">
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => (
                  <th key={header.id} className="px-5 py-4 text-xs font-medium uppercase tracking-wider text-brand-forest/60">
                    <button disabled={!header.column.getCanSort()} onClick={header.column.getToggleSortingHandler()} className="flex items-center gap-1.5">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() ? <ArrowUpDown className="size-3" /> : null}
                    </button>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t border-brand-forest/8 hover:bg-brand-cream/40">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-5 py-4 text-brand-forest/75">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-brand-forest bg-[#eef5f0]">
            <tr>
              <td className="px-5 py-4 font-mono text-xs text-brand-forest/75">142</td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-brand-cream ring-1 ring-brand-forest/10">
                    <Image src="/team-member-4.png" alt="Kwame Mensah" fill sizes="108px" className="object-cover" />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-brand-forest">Kwame Mensah (You)</span>
                    <span className="rounded-full bg-brand-forest px-2 py-0.5 text-[0.65rem] font-bold tracking-widest text-white">CURRENT</span>
                  </div>
                </div>
              </td>
              <td className="px-5 py-4 text-brand-forest/75">Independent</td>
              <td className="px-5 py-4 text-brand-forest/75"><Leaf className="size-5 text-brand-green" /></td>
              <td className="px-5 py-4 text-brand-forest/75"><span className="font-mono text-xs font-medium">3,450</span></td>
              <td className="px-5 py-4 text-brand-forest/75"><ArrowUp className="size-5 text-emerald-600" /></td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="flex flex-col gap-4 border-t border-brand-forest/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3 text-sm text-brand-forest/60"><span>Showing {total===0?0:pageIndex*pageSize+1}–{Math.min((pageIndex+1)*pageSize,total)} of {total} champions</span><select value={pageSize} onChange={e=>table.setPageSize(Number(e.target.value))} className="h-9 rounded-lg border border-brand-forest/15 bg-brand-cream px-2"><option value="5">5 / page</option><option value="10">10 / page</option><option value="20">20 / page</option></select></div><nav className="flex items-center gap-1" aria-label="Leaderboard pages"><button onClick={()=>table.previousPage()} disabled={!table.getCanPreviousPage()} aria-label="Previous page" className="grid size-10 place-items-center rounded-lg border border-brand-forest/15 disabled:opacity-35"><ChevronLeft className="size-4"/></button>{Array.from({length:pageCount},(_,index)=><button key={index} onClick={()=>table.setPageIndex(index)} aria-current={pageIndex===index?"page":undefined} className={`size-10 rounded-lg border text-sm ${pageIndex===index?"border-brand-green bg-brand-mint-soft font-semibold text-brand-green":"border-brand-forest/15 hover:bg-brand-cream"}`}>{index+1}</button>)}<button onClick={()=>table.nextPage()} disabled={!table.getCanNextPage()} aria-label="Next page" className="grid size-10 place-items-center rounded-lg border border-brand-forest/15 disabled:opacity-35"><ChevronRight className="size-4"/></button></nav></div>
    </section>
  );
}
