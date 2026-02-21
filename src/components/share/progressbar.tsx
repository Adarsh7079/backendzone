"use client"

import * as React from "react"
import { Progress } from "@/components/ui/progress"

interface QuestionProgressProps {
  totalQuestions: number
  completedQuestions: number
  className?: string
}

export function QuestionProgress({
  totalQuestions,
  completedQuestions,
  className = "w-[100%]",
}: QuestionProgressProps) {
  const percentage =
    totalQuestions === 0
      ? 0
      : Math.min(
          Math.round((completedQuestions / totalQuestions) * 100),
          100
        )

  return (
    <div className="flex flex-col gap-2">
      <Progress
        value={percentage}
        className={`
          ${className}
          [&>div]:bg-green-500
        `}
      />

      <span className="text-sm text-muted-foreground">
        {completedQuestions} / {totalQuestions} questions completed
      </span>
    </div>
  )
}
