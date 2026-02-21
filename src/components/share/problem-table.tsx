"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  PlayCircle, 
  FileText, 
  Youtube, 
  PlusCircle, 
  Star 
} from "lucide-react";

// Dynamic Data Structure
const PROBLEMS = [
  { id: 1, status: true, title: "User Input / Output", difficulty: "Easy" },
  { id: 2, status: true, title: "Data Types", difficulty: "Easy" },
  { id: 3, status: true, title: "If Else statements", difficulty: "Easy" },
  { id: 4, status: true, title: "Switch Statement", difficulty: "Easy" },
  { id: 5, status: true, title: "What are arrays, strings?", difficulty: "Easy" },
  { id: 6, status: true, title: "For loops", difficulty: "Easy" },
  { id: 7, status: true, title: "While loops", difficulty: "Easy" },
  { id: 8, status: true, title: "Functions (Pass by Reference and Value)", difficulty: "Easy" },
  { id: 9, status: true, title: "Time Complexity [Learn Basics, and then analyse]", difficulty: "Easy" },
];

const ProblemTable = () => {
  return (
    <div className="rounded-[24px] border border-zinc-200 dark:border-white/5 bg-zinc-950/50 overflow-hidden">
      <Table>
        <TableHeader className="bg-zinc-900/50">
          <TableRow className="hover:bg-transparent border-white/5">
            <TableHead className="w-[80px] text-zinc-400 font-bold">Status</TableHead>
            <TableHead className="text-zinc-400 font-bold">Problem</TableHead>
            <TableHead className="text-center text-zinc-400 font-bold">Plus</TableHead>
            <TableHead className="text-center text-zinc-400 font-bold">Resource Plus</TableHead>
            <TableHead className="text-center text-zinc-400 font-bold">Resource</TableHead>
            <TableHead className="text-center text-zinc-400 font-bold">Practice</TableHead>
            <TableHead className="text-center text-zinc-400 font-bold">Note</TableHead>
            <TableHead className="text-center text-zinc-400 font-bold">Revision</TableHead>
            <TableHead className="text-right text-zinc-400 font-bold px-6">Difficulty</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PROBLEMS.map((item) => (
            <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.02] transition-colors">
              {/* Checkbox Status */}
              <TableCell>
                <Checkbox 
                  checked={item.status} 
                  className="border-orange-500 data-[state=checked]:bg-orange-500 data-[state=checked]:text-white rounded-md w-5 h-5" 
                />
              </TableCell>

              {/* Title */}
              <TableCell className="font-medium text-zinc-200 py-4">
                {item.title}
              </TableCell>

              {/* Solve Button */}
              <TableCell className="text-center">
                <button className="text-orange-400 hover:text-orange-300 text-xs font-bold transition-colors">
                  Solve
                </button>
              </TableCell>

              {/* Resource Plus */}
              <TableCell className="text-center">
                <div className="flex justify-center">
                   <PlayCircle className="text-orange-500/80 hover:text-orange-500 cursor-pointer" size={20} />
                </div>
              </TableCell>

              {/* Standard Resources */}
              <TableCell className="text-center">
                <div className="flex justify-center gap-3">
                  <FileText className="text-zinc-500 hover:text-zinc-300 cursor-pointer" size={18} />
                  <Youtube className="text-red-500/80 hover:text-red-500 cursor-pointer" size={18} />
                </div>
              </TableCell>

              {/* Practice Placeholder */}
              <TableCell className="text-center text-zinc-600">---</TableCell>

              {/* Note Icon */}
              <TableCell className="text-center">
                <div className="flex justify-center">
                  <PlusCircle className="text-zinc-500 hover:text-zinc-300 cursor-pointer" size={20} />
                </div>
              </TableCell>

              {/* Revision Icon */}
              <TableCell className="text-center">
                <div className="flex justify-center">
                  <Star className="text-zinc-700 hover:text-yellow-500 cursor-pointer transition-colors" size={18} />
                </div>
              </TableCell>

              {/* Difficulty Badge */}
              <TableCell className="text-right px-6">
                <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20 rounded-lg px-3 py-0.5 text-[10px] font-bold">
                  {item.difficulty}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProblemTable;