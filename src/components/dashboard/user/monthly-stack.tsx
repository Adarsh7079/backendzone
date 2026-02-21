"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const MonthlyStack = () => {
  // Mock data - in a real app these would be props
  const percentage = 75;
  const target = 20;
  const current = 15;
  const progress = 80;

  // Grid data: true = active/colored, false = empty/muted
  const activityData = [
    [false, false, false, false, false],
    [true, true, false, true, false],
    [true, true, true, false, true],
  ];

  return (
    <Card className="rounded-[32px] max-h-[300px] border-zinc-200 dark:border-white/10 shadow-sm bg-white dark:bg-zinc-950 overflow-hidden relative group">
      {/* Subtle Glow Effect for Dark Mode */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-500" />
      
      <CardContent className="p-6 space-y-6 relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg text-zinc-900 dark:text-white tracking-tight">
            Monthly Stack
          </h3>
          <Badge className="bg-cyan-500 hover:bg-cyan-600 text-white border-none rounded-full px-3 text-[10px] uppercase tracking-widest">
            January
          </Badge>
        </div>

        {/* Circular Progress and Activity Grid */}
        <div className="flex items-center justify-between gap-4">
          {/* Ring Progress */}
          <div className="relative flex items-center justify-center">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="38"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-zinc-100 dark:text-zinc-800"
              />
              <circle
                cx="48"
                cy="48"
                r="38"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 38}
                strokeDashoffset={2 * Math.PI * 38 * (1 - percentage / 100)}
                strokeLinecap="round"
                className="text-cyan-400 dark:text-cyan-500 transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute text-xl font-black text-zinc-900 dark:text-white">
              {percentage}%
            </span>
          </div>

          {/* Contribution Grid */}
          <div className="grid grid-cols-5 gap-1.5">
            {activityData.flat().map((active, i) => (
              <div
                key={i}
                className={`w-5 h-5 rounded-md transition-all duration-300 ${
                  active 
                    ? "bg-cyan-400 dark:bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.3)]" 
                    : "bg-zinc-100 dark:bg-zinc-800"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Info Box */}
        {/* <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-100 dark:border-white/5 space-y-1">
          <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
            Learning Target: <span className="text-zinc-900 dark:text-white">{target} PRs</span>
          </p>
          <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
            Current: <span className="text-zinc-900 dark:text-white">{current} PRs</span>
          </p>
        </div> */}

        {/* Linear Progress Section */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              Learning Progress
            </span>
            <span className="text-xs font-bold text-zinc-900 dark:text-white">
              {progress}%
            </span>
          </div>
          <Progress 
            value={progress} 
            className="h-2 bg-zinc-100 dark:bg-zinc-800"
            // Ensure your progress component uses the cyan color for the indicator
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default MonthlyStack;