"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { initialState } from "@/lib/rebound-data";

const ReboundContext = createContext(null);

export function ReboundProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [toast, setToast] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const stored = window.localStorage.getItem("rebound-prototype-state");
    if (stored) {
      try {
        setState(JSON.parse(stored));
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
            completedCount >= 3 ? "Phase 4 of 4" : current.plan.currentPhase,
          nextMilestone:
            completedCount >= 3
              ? "Light passing, jogging, and controlled change-of-direction"
              : current.plan.nextMilestone,
          tasks: nextTasks,
        },
        progress: {
          ...current.progress,
          completedSessions: current.progress.completedSessions + 1,
          confidence: Math.min(96, current.progress.confidence + 2),
          summaryNote:
            completedCount >= 3
              ? "Strength and balance blocks are complete. Ready for a light re-entry session."
              : current.progress.summaryNote,
        },
        readiness: {
          ...current.readiness,
          score: Math.min(88, current.readiness.score + scoreBoost),
          recommendation:
            current.readiness.score + scoreBoost >= 78
              ? "Alex has cleared the core checkpoints for a light football return. Start with straight-line drills, keep volume low, and reassess after the session."
              : current.readiness.recommendation,
          criteria: current.readiness.criteria.map((criterion, index) =>
            index === 2 && completedCount >= 3
              ? {
                  ...criterion,
                  complete: true,
                  detail: "Completed strength, mobility, and controlled field drills.",
                }
              : criterion,
          ),
          status:
            current.readiness.score + scoreBoost >= 78
              ? { label: "Ready for light training", tone: "ready" }
              : current.readiness.status,
        },
      };
    });

    setToast("Task completed and progress updated.");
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

  const value = useMemo(
    () => ({
      ...state,
      pathname,
      toast,
      markTaskDone,
      updateIntake,
    }),
    [state, pathname, toast],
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
