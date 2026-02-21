"use client";

import { useEffect, useMemo, useState } from "react";
import CourseCarousel from "@/components/carousel/course/courseCarousel";
import CardFeatureCourses from "@/components/dashboard/feature/card-feature-courses";

type Problem = {
  category: string;
  topic?: string;
};

type CategoryCard = {
  category: string;
  totalProblems: number;
  totalTopics: number;
};

export default function FeaturesPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const fetchProblems = async () => {
      try {
        const response = await fetch("/api/problems", { cache: "no-store" });
        const json = await response.json();

        if (!active) return;
        if (!response.ok || !json.success || !Array.isArray(json.problems)) {
          setProblems([]);
          return;
        }

        setProblems(json.problems);
      } catch {
        if (!active) return;
        setProblems([]);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProblems();
    return () => {
      active = false;
    };
  }, []);

  const categoryCards = useMemo<CategoryCard[]>(() => {
    const categoryMap = new Map<string, { count: number; topics: Set<string> }>();

    problems.forEach((item) => {
      const category = String(item.category || "").trim();
      if (!category) return;

      if (!categoryMap.has(category)) {
        categoryMap.set(category, { count: 0, topics: new Set<string>() });
      }

      const current = categoryMap.get(category)!;
      current.count += 1;

      const topic = String(item.topic || "").trim();
      if (topic) current.topics.add(topic);
    });

    return Array.from(categoryMap.entries()).map(([category, value]) => ({
      category,
      totalProblems: value.count,
      totalTopics: value.topics.size,
    }));
  }, [problems]);

  return (
    <div className="md:p-4 mt-16 md:mt-0 px-2 md:px-0 h-screen">
      <div className="h-full flex-1 overflow-y-auto space-y-8 overflow-x-hidden hide-scrollbar rounded-2xl bg-card dark:bg-card-dark border border-border dark:border-border-dark shadow-xl px-10 py-4 flex flex-col">
        <h1 className="text-2xl font-semibold ">Explore Course</h1>

        <div className="p-6">
          <CourseCarousel />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Categories</h2>
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading categories...</p>
          ) : categoryCards.length === 0 ? (
            <p className="text-sm text-muted-foreground">No categories found.</p>
          ) : (
            <div className="flex flex-wrap gap-6">
              {categoryCards.map((item) => (
                <CardFeatureCourses
                  key={item.category}
                  courseTitle={item.category}
                  courseDescription={`${item.totalProblems} problems across ${item.totalTopics} topics`}
                  buttonTag="Start Prep"
                  courseLink={`/alldsa?category=${encodeURIComponent(item.category)}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
