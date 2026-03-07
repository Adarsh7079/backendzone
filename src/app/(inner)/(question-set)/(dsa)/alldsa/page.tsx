"use client"

import { Suspense } from "react"
import { QuestionProgress } from "@/components/share/progressbar";
import DSATopSummary from "@/components/share/DSATopSummary";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { TableQuestion } from "@/components/share/data-table";
import useProblems from "@/hooks/useProblems";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";

const prettifyCategory = (category: string) =>
  category
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .trim();

const normalizeTopicLabel = (topic?: string) => {
  const raw = (topic || "").trim();
  if (!raw) return "General";

  if (raw.startsWith("[") && raw.endsWith("]")) {
    try {
      const parsed = JSON.parse(raw.replace(/'/g, '"'));
      if (Array.isArray(parsed)) {
        const first = parsed.map((item) => String(item ?? "").trim()).find(Boolean);
        return first ? prettifyCategory(first) : "General";
      }
    } catch {
      const cleaned = raw
        .replace(/^\[/, "")
        .replace(/\]$/, "")
        .split(",")
        .map((part) => part.replace(/['"]/g, "").trim())
        .filter(Boolean);
      return cleaned[0] ? prettifyCategory(cleaned[0]) : "General";
    }
  }

  return prettifyCategory(raw);
};

const AllDSAContent = () => {
  const {
    loading,
    error,
    questionsByCategory,
    difficultyProgress,
    setCompletedStatus,
    fetchProblems,
  } = useProblems();
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category")?.trim() || "";

  const questionsByTopic = useMemo(() => {
    const grouped: Record<string, typeof questionsByCategory[string]> = {};
    const allQuestions = Object.values(questionsByCategory).flat();

    for (const question of allQuestions) {
      const topicKey = normalizeTopicLabel(question.topic);
      if (!grouped[topicKey]) grouped[topicKey] = [];
      grouped[topicKey].push(question);
    }

    return Object.fromEntries(
      Object.entries(grouped).sort((a, b) => b[1].length - a[1].length)
    );
  }, [questionsByCategory]);

  const topicProgress = useMemo(() => {
    return Object.fromEntries(
      Object.entries(questionsByTopic).map(([topic, questions]) => [
        topic,
        {
          total: questions.length,
          completed: questions.filter((q) => q.status).length,
        },
      ])
    );
  }, [questionsByTopic]);

  useEffect(() => {
    const categoryToLoad = selectedCategory || "dsa";
    fetchProblems({ category: categoryToLoad });
  }, [selectedCategory, fetchProblems]);

  if (loading) {
    return <div className="p-10 text-center">Loading DSA questions...</div>;
  }

  return (
    <div className="mt-4 space-y-4">
      <DSATopSummary
        easy={difficultyProgress.easy}
        medium={difficultyProgress.medium}
        hard={difficultyProgress.hard}
      />
      {error ? (
        <Card className="p-4 border-red-200 bg-red-50 text-red-700 dark:bg-red-950/30 dark:border-red-900 dark:text-red-300">
          Failed to load problems: {error}
        </Card>
      ) : null}
      <Card className="p-4">
        <Accordion type="multiple" className="w-full space-y-3">
          {Object.entries(questionsByTopic).map(([topic, questions]) => (
            <AccordionItem
              key={topic}
              value={topic}
              className="border-none"
            >
              {/* Header Row */}
              <AccordionTrigger
                className="
                  w-full
                  border-2
                  rounded-lg
                  px-3
                  hover:no-underline
                  data-[state=open]:border-primary/40
                "
              >
                <span className="capitalize text-left">
                  {topic}
                </span>
                <div className="w-[220px] flex items-center justify-center">
                  <QuestionProgress
                    totalQuestions={topicProgress[topic]?.total ?? 0}
                    completedQuestions={topicProgress[topic]?.completed ?? 0}
                  />
                </div>
              </AccordionTrigger>

              {/* Content */}
             <AccordionContent className="pt-4 px-1">
                {questions.length === 0 ? (
                  <Card className="p-8 text-center border-dashed border-2 rounded-[24px]">
                    <p className="text-sm text-muted-foreground font-medium">
                      No questions found in this module yet.
                    </p>
                  </Card>
                ) : (
                  <div className="overflow-hidden rounded-[24px] border border-zinc-200 dark:border-white/5">
                    <TableQuestion
                      data={questions}
                      onStatusChange={setCompletedStatus}
                    />
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
          {Object.keys(questionsByTopic).length === 0 ? (
            <Card className="p-8 text-center border-dashed border-2 rounded-[24px]">
              <p className="text-sm text-muted-foreground font-medium">
                No free questions found for {selectedCategory || "this track"}.
              </p>
            </Card>
          ) : null}
        </Accordion>
      </Card>
    </div>
  );
};

const AllDSA = () => {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <AllDSAContent />
    </Suspense>
  );
};

export default AllDSA;
