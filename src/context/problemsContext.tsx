"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type Difficulty = "Easy" | "Medium" | "Hard";

type ApiProblem = {
  _id: string | { toString?: () => string };
  problem: string;
  practiceUrl: string;
  difficulty: Difficulty;
  category: string;
  topic: string;
};

type ApiResponse = {
  success: boolean;
  problems?: ApiProblem[];
  error?: string;
};

type UserMeResponse = {
  authenticated: boolean;
  data?: {
    solvedProblemIds?: Array<string | { _id?: string; toString?: () => string }>;
  } | null;
};

export type DsaQuestion = {
  _id: string;
  id: number;
  title: string;
  status: boolean;
  difficulty: Difficulty;
  videoUrl: string;
  articleUrl: string;
  category: string;
  topic: string;
};

type ProblemsFilters = {
  category?: string;
  topic?: string;
};

type DifficultyProgress = {
  solved: number;
  total: number;
};

type ProblemsContextValue = {
  loading: boolean;
  error: string | null;
  lastFetchedAt: number | null;
  questionsByCategory: Record<string, DsaQuestion[]>;
  categoryProgress: Record<string, { completed: number; total: number }>;
  difficultyProgress: {
    easy: DifficultyProgress;
    medium: DifficultyProgress;
    hard: DifficultyProgress;
  };
  fetchProblems: (filters?: ProblemsFilters) => Promise<void>;
  refetchProblems: () => Promise<void>;
  setCompletedStatus: (problemId: string, completed: boolean) => Promise<void>;
};

const ProblemsContext = createContext<ProblemsContextValue | null>(null);

const normalizeSolvedIds = (
  solvedProblemIds: Array<string | { _id?: string; toString?: () => string }> = []
) => {
  return solvedProblemIds
    .map((id) => {
      if (typeof id === "string") return id;
      if (id && typeof id === "object" && typeof id._id === "string") return id._id;
      return id?.toString?.() || "";
    })
    .filter(Boolean);
};

const normalizeId = (id: string | { toString?: () => string } | undefined) => {
  if (!id) return "";
  if (typeof id === "string") return id;
  return id.toString?.() || "";
};

export const ProblemsProvider = ({ children }: { children: React.ReactNode }) => {
  const [problems, setProblems] = useState<ApiProblem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFetchedAt, setLastFetchedAt] = useState<number | null>(null);
  const [solvedProblemIds, setSolvedProblemIds] = useState<Set<string>>(new Set());
  const requestIdRef = useRef(0);

  const fetchProblems = useCallback(async (filters: ProblemsFilters = {}) => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters.category) params.set("category", filters.category);
      if (filters.topic) params.set("topic", filters.topic);

      const queryString = params.toString();
      const endpoint = queryString ? `/api/problems?${queryString}` : "/api/problems";

      const [problemsResponse, userResponse] = await Promise.all([
        fetch(endpoint, { cache: "no-store" }),
        fetch("/api/users/me", { cache: "no-store" }),
      ]);

      const data = (await problemsResponse.json()) as ApiResponse;
      const userData = (await userResponse.json()) as UserMeResponse;

      if (requestId !== requestIdRef.current) return;

      if (!problemsResponse.ok || !data.success) {
        throw new Error(data.error || "Failed to fetch problems");
      }

      setProblems(data.problems || []);
      if (userData.authenticated) {
        setSolvedProblemIds(new Set(normalizeSolvedIds(userData.data?.solvedProblemIds)));
      } else {
        setSolvedProblemIds(new Set());
      }
      setLastFetchedAt(Date.now());
    } catch (err) {
      if (requestId !== requestIdRef.current) return;
      setError(err instanceof Error ? err.message : "Failed to fetch problems");
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchProblems();
  }, [fetchProblems]);

  const setCompletedStatus = useCallback(async (problemId: string, completed: boolean) => {
    const normalizedProblemId = normalizeId(problemId);
    if (!normalizedProblemId) {
      setError("Invalid problem id");
      return;
    }

    // Optimistic UI update
    setSolvedProblemIds((prev) => {
      const next = new Set(prev);
      if (completed) next.add(normalizedProblemId);
      else next.delete(normalizedProblemId);
      return next;
    });

    try {
      const response = await fetch("/api/users/me/solved-problems", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemId: normalizedProblemId, solved: completed }),
      });

      if (!response.ok) {
        const responseData = await response.json().catch(() => ({}));
        throw new Error(responseData.error || "Failed to persist solved status");
      }
    } catch (err) {
      // Rollback this one toggle if API update fails
      setSolvedProblemIds((prev) => {
        const next = new Set(prev);
        if (completed) next.delete(normalizedProblemId);
        else next.add(normalizedProblemId);
        return next;
      });
      setError(err instanceof Error ? err.message : "Failed to persist solved status");
    }
  }, []);

  const questionsByCategory = useMemo(() => {
    return problems.reduce<Record<string, DsaQuestion[]>>((acc, item, index) => {
      const normalizedProblemId = normalizeId(item._id);
      if (!normalizedProblemId) return acc;

      const category = (item.category || "Uncategorized").trim() || "Uncategorized";
      const mapped: DsaQuestion = {
        _id: normalizedProblemId,
        id: index + 1,
        title: item.problem,
        status: solvedProblemIds.has(normalizedProblemId),
        difficulty: item.difficulty,
        videoUrl: item.practiceUrl,
        articleUrl: item.practiceUrl,
        category: item.category,
        topic: item.topic,
      };

      if (!acc[category]) {
        acc[category] = [];
      }

      acc[category].push(mapped);
      return acc;
    }, {});
  }, [problems, solvedProblemIds]);

  const categoryProgress = useMemo(() => {
    const progress: Record<string, { completed: number; total: number }> = {};

    for (const [category, questions] of Object.entries(questionsByCategory)) {
      progress[category] = {
        completed: questions.filter((q) => q.status).length,
        total: questions.length,
      };
    }

    return progress;
  }, [questionsByCategory]);

  const difficultyProgress = useMemo(() => {
    const result = {
      easy: { solved: 0, total: 0 },
      medium: { solved: 0, total: 0 },
      hard: { solved: 0, total: 0 },
    };

    for (const questions of Object.values(questionsByCategory)) {
      for (const item of questions) {
        const bucket =
          item.difficulty === "Easy"
            ? result.easy
            : item.difficulty === "Medium"
              ? result.medium
              : result.hard;

        bucket.total += 1;
        if (item.status) {
          bucket.solved += 1;
        }
      }
    }

    return result;
  }, [questionsByCategory]);

  const value = useMemo<ProblemsContextValue>(
    () => ({
      loading,
      error,
      lastFetchedAt,
      questionsByCategory,
      categoryProgress,
      difficultyProgress,
      fetchProblems,
      refetchProblems: () => fetchProblems(),
      setCompletedStatus,
    }),
    [
      loading,
      error,
      lastFetchedAt,
      questionsByCategory,
      categoryProgress,
      difficultyProgress,
      fetchProblems,
      setCompletedStatus,
    ]
  );

  return <ProblemsContext.Provider value={value}>{children}</ProblemsContext.Provider>;
};

export const useProblems = () => {
  const context = useContext(ProblemsContext);
  if (!context) {
    throw new Error("useProblems must be used inside ProblemsProvider");
  }
  return context;
};
