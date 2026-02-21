"use client";

import React, { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";


// --- Sub-Component: AnalyticsCircle ---
interface AnalyticsCircleProps {
  size: number;
  strokeWidth: number;
  totalSolved: number;
  totalQuestions: number;
  difficulties: any[];
  circumference: number;
  segmentLength: number;
  radius: number;
}

function AnalyticsCircle({
  size,
  strokeWidth,
  totalSolved,
  totalQuestions,
  difficulties,
  circumference,
  segmentLength,
  radius,
}: AnalyticsCircleProps) {
  const getStroke = (solved: number, total: number) => (solved / total) * segmentLength;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[-90deg]">
        {difficulties.map((d, i) => (
          <React.Fragment key={i}>
            {/* Background Faint Track */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={d.bg}
              strokeWidth={strokeWidth}
              strokeDasharray={`${segmentLength} ${circumference - segmentLength}`}
              strokeDashoffset={d.offset}
              strokeLinecap="round"
            />
            {/* Active Progress Fill */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={d.color}
              strokeWidth={strokeWidth}
              strokeDasharray={`${getStroke(d.solved, d.total)} ${circumference}`}
              strokeDashoffset={d.offset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-in-out"
              style={{ filter: `drop-shadow(0 0 3px ${d.color}66)` }}
            />
          </React.Fragment>
        ))}
      </svg>
      {/* Center Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-white leading-none">{totalSolved}</span>
          <span className="text-zinc-500 text-sm font-medium">/ {totalQuestions}</span>
        </div>
        <span className="text-zinc-500 text-[10px] font-bold   mt-1">
        <div className=" flex gap-1 items-center">
            <Check className="w-4 h-4 stroke-[3] text-green-400" />  
            <span className=" text-[14px]">Solved</span>
        </div>
        </span>
      </div>
    </div>
  );
}

// --- Main Component: DSADashboardCard ---
const COURSE_DATA = {
  "dsa-ultimate": {
    name: "DSA Ultimate",
    easy: 45, easyTotal: 100,
    medium: 30, mediumTotal: 150,
    hard: 10, hardTotal: 50,
  },
  "system-design": {
    name: "System Design",
    easy: 12, easyTotal: 20,
    medium: 18, mediumTotal: 40,
    hard: 4, hardTotal: 10,
  },
};

type CourseKey = keyof typeof COURSE_DATA;

export default function DSADashboardCard() {
  const [selectedCourse, setSelectedCourse] = useState<CourseKey>("dsa-ultimate");
  const data = COURSE_DATA[selectedCourse];

  // --- UI Logic Constants ---
  const size = 160;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const totalSolved = data.easy + data.medium + data.hard;
  const totalQuestions = data.easyTotal + data.mediumTotal + data.hardTotal;

  const segmentLength = circumference / 3 - 8;
  const gap = 8;

  const difficulties = [
    {
      label: "Easy",
      solved: data.easy,
      total: data.easyTotal,
      color: "#3b82f6",
      bg: "rgba(59, 130, 246, 0.15)",
      offset: 0,
    },
    {
      label: "Medium",
      solved: data.medium,
      total: data.mediumTotal,
      color: "#eab308",
      bg: "rgba(234, 179, 8, 0.15)",
      offset: -(segmentLength + gap),
    },
    {
      label: "Hard",
      solved: data.hard,
      total: data.hardTotal,
      color: "#ef4444",
      bg: "rgba(239, 68, 68, 0.15)",
      offset: -2 * (segmentLength + gap),
    },
  ];

  return (
    <div className="flex flex-col ">
      {/* Header Dropdown */}
      <div className="flex justify-between items-center mb-8 ">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="text-zinc-500 hover:bg-zinc-600 h-8 gap-1 px-2 font-semibold  uppercase tracking-widest"
            >
              {data.name} <ChevronDown className="w-4 h-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-zinc-900 border-zinc-800 text-zinc-500 min-w-[160px]">
            {Object.keys(COURSE_DATA).map((key) => (
              <DropdownMenuItem
                key={key}
                onClick={() => setSelectedCourse(key as CourseKey)}
                className="cursor-pointer focus:bg-zinc-800 focus:text-zinc-600"
              >
                {COURSE_DATA[key as CourseKey].name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center gap-8">
        {/* Progress Ring Component */}
        <AnalyticsCircle
          size={size}
          strokeWidth={strokeWidth}
          radius={radius}
          totalSolved={totalSolved}
          totalQuestions={totalQuestions}
          difficulties={difficulties}
          circumference={circumference}
          segmentLength={segmentLength}
        />

        {/* Difficulty Tags List */}
        <div className="flex flex-col gap-4 flex-1">
          {difficulties.map((d, i) => (
            <div key={i} className="group">
              <div className="flex justify-between items-baseline mb-1">
                <span
                  style={{ color: d.color }}
                  className="text-[11px] font-bold uppercase tracking-widest"
                >
                  {d.label}
                </span>
                <span className="text-white text-sm font-bold">
                  {d.solved}
                  <span className="text-zinc-600 font-medium ml-0.5">
                    /{d.total}
                  </span>
                </span>
              </div>
              {/* Individual Tag Progress Bar */}
              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${(d.solved / d.total) * 100}%`,
                    backgroundColor: d.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}