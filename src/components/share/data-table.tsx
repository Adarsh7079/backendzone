"use client"

import * as React from "react"
import { 
  ArrowUpDown, Youtube, FileText, Filter, MoreHorizontal, Code2, ExternalLink 
} from "lucide-react"
import {
  flexRender, getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable,
  type ColumnDef, type ColumnFiltersState, type SortingState,
} from "@tanstack/react-table"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, 
  DropdownMenuSeparator, DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import type { CheckedState } from "@radix-ui/react-checkbox"

export type Problem = {
  _id?: string;
  id: number;
  title: string;
  status: boolean;
  difficulty: string;
  category: string;
  videoUrl: string;
  articleUrl: string;
}

type ProblemTableMeta = {
  updateData?: (problemId: string, colId: string, value: unknown) => void;
  onStatusChange?: (problemId: string, completed: boolean) => void;
}

export const columns: ColumnDef<Problem>[] = [
  {
    accessorKey: "status",
    header: "Done",
    cell: ({ row, table }) => {
      const isDone = !!row.getValue("status")
      const meta = table.options.meta as ProblemTableMeta | undefined
      const problemId = row.original._id ?? String(row.original.id)
      const handleCheckChange = (checkedState: CheckedState) => {
        if (checkedState === "indeterminate") return

        const checked = checkedState === true
        const confirmMessage = checked
          ? `Do you want to mark "${row.original.title}" as solved?`
          : `Do you want to mark "${row.original.title}" as unsolved?`

        if (!window.confirm(confirmMessage)) return

        meta?.updateData?.(problemId, "status", checked)
        meta?.onStatusChange?.(problemId, checked)
      }
      return <Checkbox checked={isDone} onCheckedChange={handleCheckChange} className="data-[state=checked]:bg-emerald-500 border-zinc-300" />
    },
  },
  {
    accessorKey: "title",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")} className="-ml-4">
        Problem Title <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div className="font-medium">{row.getValue("title")}</div>,
  },
  {
    accessorKey: "difficulty",
    header: "Difficulty",
    cell: ({ row }) => {
      const diff = row.getValue("difficulty") as string
      const colors: Record<string, string> = { Easy: "text-emerald-500", Medium: "text-amber-500", Hard: "text-rose-500" }
      return <span className={`text-[10px] font-bold uppercase ${colors[diff]}`}>{diff}</span>
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => {
      const category = (row.getValue("category") as string) || "Uncategorized"
      return <span className="text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-300">{category}</span>
    },
  },
  {
    id: "practice",
    header: "Practice",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0 border rounded-lg"><MoreHorizontal className="h-4 w-4" /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
          <DropdownMenuLabel className="text-[10px] uppercase font-bold text-zinc-500">Solve on Platform</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <a href={row.original.articleUrl} target="_blank" className="flex items-center gap-2 cursor-pointer py-2">
              <div className="p-1.5 bg-orange-500/10 rounded-md text-orange-600"><Code2 size={14} /></div>
              <span className="text-sm font-medium">LeetCode</span>
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href={row.original.videoUrl} target="_blank" className="flex items-center gap-2 cursor-pointer py-2">
              <div className="p-1.5 bg-emerald-500/10 rounded-md text-emerald-600"><ExternalLink size={14} /></div>
              <span className="text-sm font-medium">GeeksForGeeks</span>
            </a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
  {
    id: "resources",
    header: "Tutorials",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <a href={row.original.videoUrl} target="_blank" title="Watch"><Youtube className="h-5 w-5 text-rose-500" /></a>
        <a href={row.original.articleUrl} target="_blank" title="Read"><FileText className="h-5 w-5 text-blue-500" /></a>
      </div>
    ),
  },
]

export function TableQuestion({
  data: initialData = [],
  onStatusChange,
}: {
  data: Problem[];
  onStatusChange?: (problemId: string, completed: boolean) => void;
}) {
  const [data, setData] = React.useState(initialData)
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])

  React.useEffect(() => { setData(initialData) }, [initialData])

  const table = useReactTable({
    data, columns, onSortingChange: setSorting, onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel(),
    state: { sorting, columnFilters },
    meta: {
      updateData: (problemId: string, colId: string, value: unknown) => {
        // Local optimistic UI update for checkbox interactions.
        setData((old) =>
          old.map((row) => {
            const rowId = row._id ?? String(row.id)
            return rowId === problemId ? { ...row, [colId]: value } : row
          })
        )
      },
      onStatusChange,
    }
  })

  // Dynamic filter options based on current data
  const uniqueDifficulties = React.useMemo(() => Array.from(new Set(data.map(i => i.difficulty))), [data])
  const uniqueCategories = React.useMemo(
    () =>
      Array.from(new Set(data.map((i) => (i.category || "Uncategorized").trim()).filter(Boolean))),
    [data]
  )

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input 
          placeholder="Search problems..." 
          value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
          onChange={(e) => table.getColumn("title")?.setFilterValue(e.target.value)}
          className="max-w-xs h-9 rounded-xl"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 gap-2 rounded-xl">
              <Filter size={14} /> Diff: {(table.getColumn("difficulty")?.getFilterValue() as string) || "All"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => table.getColumn("difficulty")?.setFilterValue(undefined)}>All</DropdownMenuItem>
            {uniqueDifficulties.map(d => (
              <DropdownMenuItem key={d} onClick={() => table.getColumn("difficulty")?.setFilterValue(d)}>{d}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 gap-2 rounded-xl">
              <Filter size={14} /> Cat: {(table.getColumn("category")?.getFilterValue() as string) || "All"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => table.getColumn("category")?.setFilterValue(undefined)}>All</DropdownMenuItem>
            {uniqueCategories.map(c => (
              <DropdownMenuItem key={c} onClick={() => table.getColumn("category")?.setFilterValue(c)}>{c}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="rounded-xl border bg-white dark:bg-zinc-950/50 overflow-hidden">
        <Table>
          <TableHeader className="bg-zinc-50 dark:bg-zinc-900/50">
            {table.getHeaderGroups().map(hg => (
              <TableRow key={hg.id}>
                {hg.headers.map(h => <TableHead key={h.id}>{flexRender(h.column.columnDef.header, h.getContext())}</TableHead>)}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? table.getRowModel().rows.map(row => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map(cell => <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}
              </TableRow>
            )) : <TableRow><TableCell colSpan={columns.length} className="h-24 text-center">No Data Found</TableCell></TableRow>}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
