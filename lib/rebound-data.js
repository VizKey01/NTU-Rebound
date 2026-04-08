export const optionCatalog = {
  sports: ["football", "basketball", "tennis", "running"],
  areas: ["ankle", "knee", "hamstring", "shoulder"],
  mechanisms: [
    "twist_direction_change",
    "landing_awkwardly",
    "gradual_overload",
  ],
  swelling: ["none", "mild", "moderate", "significant"],
  severity: ["low", "moderate", "high"],
  when: ["today", "2_days", "5_days", "1_week"],
  phases: ["pain_management", "mobility", "strength", "return_to_training"],
};

export const initialState = {
  language: "en",
  athlete: {
    name: "Alex",
    sport: "football",
    injury: "ankle_sprain",
    injuryDate: "5_days",
    goalKey: "return_team_training_3_weeks",
  },
  intake: {
    sport: "football",
    bodyArea: "ankle",
    mechanism: "twist_direction_change",
    painLevel: 8,
    swelling: "moderate",
    severity: "moderate",
    when: "5_days",
  },
  plan: {
    currentPhase: "mobility",
    estimatedDuration: 20,
    reasonKey: "phase_mobility_reason",
    unlockKey: "phase_mobility_unlock",
    nextMilestoneKey: "single_leg_balance_without_pain_spike",
    cautionKey: "stop_if_swelling_rises",
    tasks: [
      {
        id: "mobility",
        titleKey: "ankle_alphabet_mobility",
        noteKey: "ankle_alphabet_mobility_note",
        duration: 6,
        category: "mobility",
        done: true,
      },
      {
        id: "strength",
        titleKey: "band_resisted_inversion",
        noteKey: "band_resisted_inversion_note",
        duration: 8,
        category: "strength",
        done: false,
      },
      {
        id: "balance",
        titleKey: "single_leg_balance_reach",
        noteKey: "single_leg_balance_reach_note",
        duration: 6,
        category: "balance",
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
      { label: "pain", value: 42 },
      { label: "mobility", value: 72 },
      { label: "load", value: 58 },
      { label: "confidence", value: 68 },
    ],
    insightKey: "progress_insight_needs_confidence",
    summaryNoteKey: "progress_summary_caution",
  },
  readiness: {
    score: 74,
    status: "almost_ready",
    recommendationKey: "readiness_almost_ready_recommendation",
    criteria: [
      {
        id: "pain_under_control",
        detailKey: "pain_under_control",
        complete: true,
      },
      {
        id: "mobility_restored",
        detailKey: "mobility_restored",
        complete: true,
      },
      {
        id: "strength_and_control",
        detailKey: "strength_and_control",
        complete: false,
      },
      {
        id: "confidence_for_football",
        detailKey: "confidence_for_football",
        complete: true,
      },
    ],
  },
};
