"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsProps {
  easy: number;
  easyTotal: number;
  medium: number;
  mediumTotal: number;
  hard: number;
  hardTotal: number;
}

export function AnalyticsCircle({
  easy = 15, easyTotal = 50,
  medium = 10, mediumTotal = 50,
  hard = 5, hardTotal = 50,
}: StatsProps) {
  const size = 200;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  // Segment size (1/3 of the circle minus a small gap)
  const segmentLength = (circumference / 3) - 8;
  const gap = 8;

  // Progress calculations (clamped to segment length)
  const getStroke = (val: number, tot: number) => (val / tot) * segmentLength;

  const segments = [
    { label: "Easy", color: "#3b82f6", bg: "rgba(59, 130, 246, 0.15)", solved: getStroke(easy, easyTotal), offset: 0 },
    { label: "Medium", color: "rgb(234, 179, 8)", bg: "rgba(234, 179, 8, 0.15)", solved: getStroke(medium, mediumTotal), offset: -(segmentLength + gap) },
    { label: "Hard", color: "rgb(239, 68, 68)", bg: "rgba(239, 68, 68, 0.15)", solved: getStroke(hard, hardTotal), offset: -2 * (segmentLength + gap) },
  ];

  return (
    <div className="flex flex-col items-center justify-center  p-8 rounded-[40px]">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          {segments.map((s, i) => (
            <React.Fragment key={i}>
              {/* 1. Low-color Background Track */}
              <circle
                cx={size / 2} cy={size / 2} r={radius}
                fill="transparent" stroke={s.bg} strokeWidth={strokeWidth}
                strokeDasharray={`${segmentLength} ${circumference - segmentLength}`}
                strokeDashoffset={s.offset}
                strokeLinecap="round"
              />
              {/* 2. Glowing Progress Fill */}
              <circle
                cx={size / 2} cy={size / 2} r={radius}
                fill="transparent" stroke={s.color} strokeWidth={strokeWidth}
                strokeDasharray={`${s.solved} ${circumference - s.solved}`}
                strokeDashoffset={s.offset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                style={{ filter: `drop-shadow(0 0 3px ${s.color})` }}
              />
            </React.Fragment>
          ))}
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <div className="flex items-baseline leading-none">
            <span className="text-5xl font-bold">{easy + medium + hard}</span>
            <span className="text-xl text-zinc-600 ml-1 font-medium">/{easyTotal + mediumTotal + hardTotal}</span>
          </div>
          <div className="flex items-center gap-1 mt-2 text-emerald-500">
            <Check className="w-4 h-4 stroke-[3]" />
            <span className="text-sm font-bold uppercase tracking-wider">Solved</span>
          </div>
        </div>
      </div>
      
    
    </div>
  );
}