"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { initialState } from "@/lib/rebound-data";
import { locales } from "@/locales";

const ReboundContext = createContext(null);

export function ReboundProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [toast, setToast] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const stored = window.localStorage.getItem("rebound-prototype-state");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const isValid =
          parsed?.language &&
          typeof parsed?.plan?.reasonKey === "string" &&
          typeof parsed?.progress?.summaryNoteKey === "string" &&
          typeof parsed?.readiness?.status === "string";

        if (isValid) {
          setState(parsed);
        } else {
          window.localStorage.removeItem("rebound-prototype-state");
        }
      } catch {
        window.localStorage.removeItem("rebound-prototype-state");
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("rebound-prototype-state", JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const setLanguage = (language) => {
    setState((current) => ({
      ...current,
      language,
    }));
  };

  const markTaskDone = (taskId) => {
    setState((current) => {
      const alreadyDone = current.plan.tasks.find((task) => task.id === taskId)?.done;
      if (alreadyDone) {
        return current;
      }

      const nextTasks = current.plan.tasks.map((task) =>
        task.id === taskId ? { ...task, done: true } : task,
      );
      const completedCount = nextTasks.filter((task) => task.done).length;
      const scoreBoost = completedCount * 4;

      return {
        ...current,
        plan: {
          ...current.plan,
          currentPhase:
            completedCount >= 3 ? "return_to_training" : current.plan.currentPhase,
          reasonKey:
            completedCount >= 3 ? "phase_return_reason" : current.plan.reasonKey,
          unlockKey:
            completedCount >= 3 ? "phase_return_unlock" : current.plan.unlockKey,
          nextMilestoneKey:
            completedCount >= 3
              ? "light_football_drills"
              : current.plan.nextMilestoneKey,
          tasks: nextTasks,
        },
        progress: {
          ...current.progress,
          completedSessions: current.progress.completedSessions + 1,
          confidence: Math.min(96, current.progress.confidence + 2),
          summaryNoteKey:
            completedCount >= 3
              ? "progress_summary_ready"
              : current.progress.summaryNoteKey,
        },
        readiness: {
          ...current.readiness,
          score: Math.min(88, current.readiness.score + scoreBoost),
          recommendationKey:
            current.readiness.score + scoreBoost >= 78
              ? "readiness_ready_light_training_recommendation"
              : current.readiness.recommendationKey,
          criteria: current.readiness.criteria.map((criterion, index) =>
            index === 2 && completedCount >= 3
              ? {
                  ...criterion,
                  complete: true,
                  detailKey: "strength_and_control_complete",
                }
              : criterion,
          ),
          status:
            current.readiness.score + scoreBoost >= 78
              ? "ready_light_training"
              : current.readiness.status,
        },
      };
    });

    setToast(locales[state.language].common.done);
  };

  const updateIntake = (field, value) => {
    setState((current) => ({
      ...current,
      intake: {
        ...current.intake,
        [field]: value,
      },
    }));
  };

  const copy = locales[state.language] || locales.en;

  const value = useMemo(
    () => ({
      ...state,
      copy,
      pathname,
      toast,
      markTaskDone,
      updateIntake,
      setLanguage,
    }),
    [state, copy, pathname, toast],
  );

  return (
    <ReboundContext.Provider value={value}>
      <main className="app-shell">
        {children}
        {toast ? <div className="toast">{toast}</div> : null}
      </main>
    </ReboundContext.Provider>
  );
}

export function useRebound() {
  const context = useContext(ReboundContext);

  if (!context) {
    throw new Error("useRebound must be used within a ReboundProvider");
  }

  return context;
}
