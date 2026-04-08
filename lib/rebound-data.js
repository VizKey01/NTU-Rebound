export const initialState = {
  athlete: {
    name: "Alex",
    sport: "Football",
    injury: "Ankle sprain",
    injuryDate: "5 days ago",
    goal: "Return to team training in 3 weeks",
  },
  intake: {
    sport: "Football",
    bodyArea: "Ankle",
    mechanism: "Twisting during direction change",
    painLevel: "6",
    swelling: "Yes",
    severity: "Moderate",
    when: "5 days ago",
  },
  plan: {
    currentPhase: "Phase 2 of 4",
    estimatedDuration: "20 min today",
    nextMilestone: "Single-leg balance without pain spike",
    cautionNote: "Stop if swelling rises after training load.",
    tasks: [
      {
        id: "mobility",
        title: "Ankle alphabet mobility",
        note: "Gentle controlled circles to restore range.",
        duration: "6 min",
        phase: "Restore mobility",
        done: true,
      },
      {
        id: "strength",
        title: "Band resisted inversion + eversion",
        note: "Build ankle strength and control before faster movement.",
        duration: "8 min",
        phase: "Rebuild strength",
        done: false,
      },
      {
        id: "balance",
        title: "Single-leg balance with reach",
        note: "Add light instability without forcing pain.",
        duration: "6 min",
        phase: "Rebuild strength",
        done: false,
      },
    ],
  },
  progress: {
    painTrend: {
      start: 8,
      current: 4,
    },
    mobility: 72,
    confidence: 68,
    completedSessions: 4,
    streak: 5,
    weeklySummary: [
      { label: "Pain", value: 42 },
      { label: "Mobility", value: 72 },
      { label: "Load", value: 58 },
      { label: "Confidence", value: 68 },
    ],
    summaryNote: "Steady progress, but cutting drills still need caution.",
  },
  readiness: {
    score: 74,
    status: {
      label: "Almost ready",
      tone: "close",
    },
    recommendation:
      "Mobility and pain are improving well. Alex is close, but should complete one more strength and balance block before light team work.",
    criteria: [
      {
        label: "Pain under control",
        detail: "Resting pain is down to 4/10 and settling quickly after rehab.",
        complete: true,
      },
      {
        label: "Mobility restored",
        detail: "Ankle range is 72% of the uninjured side and trending up.",
        complete: true,
      },
      {
        label: "Strength and control",
        detail: "Needs one more clean session of balance and resisted ankle work.",
        complete: false,
      },
      {
        label: "Confidence for football movement",
        detail: "Ready for light linear drills, not full cutting work yet.",
        complete: true,
      },
    ],
  },
};
