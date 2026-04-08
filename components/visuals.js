import { ReboundMark } from "@/components/rebound-logo";

function AthleteFigure() {
  return (
    <svg
      aria-hidden="true"
      className="athlete-figure"
      viewBox="0 0 120 170"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="60" cy="24" fill="#111827" r="12" />
      <rect fill="#111827" height="42" rx="16" width="24" x="48" y="38" />
      <path
        d="M52 82L40 116M68 82L80 116M40 116L34 148M80 116L87 148M48 52L28 76M72 52L92 76"
        fill="none"
        stroke="#111827"
        strokeLinecap="round"
        strokeWidth="8"
      />
      <circle cx="34" cy="148" fill="#ff7b5d" r="7" />
      <circle
        cx="34"
        cy="148"
        fill="none"
        opacity="0.75"
        r="14"
        stroke="#ff7b5d"
        strokeWidth="4"
      />
      <circle
        cx="34"
        cy="148"
        fill="none"
        opacity="0.35"
        r="22"
        stroke="#ff7b5d"
        strokeWidth="6"
      />
    </svg>
  );
}

function StatBox({ label, value }) {
  return (
    <div className="stat-box">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function QuickItem({ label, value }) {
  return (
    <div className="quick-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export function HeroRecoveryVisual({ copy, intake, goal, stage }) {
  return (
    <div className="hero-visual">
      <div className="hero-visual-header">
        <div>
          <p className="hero-label">{copy.home.caseBadge}</p>
          <h3 className="hero-visual-title">{copy.home.currentCaseTitle}</h3>
        </div>
        <div className="hero-avatar">
          <ReboundMark className="hero-avatar-mark" title="Rebound mark" />
        </div>
      </div>

      <div className="hero-visual-body">
        <div className="body-figure">
          <AthleteFigure />
        </div>
        <div className="stat-grid">
          <StatBox label={copy.intake.fields.sport} value={copy.options.sports[intake.sport]} />
          <StatBox
            label={copy.intake.fields.pain}
            value={`${intake.painLevel}${copy.common.perTen}`}
          />
          <StatBox label={copy.home.goalLabel} value={goal} />
          <StatBox label={copy.home.currentStageLabel} value={stage} />
        </div>
      </div>
    </div>
  );
}

export function BodyFocusVisual({ copy, intake }) {
  return (
    <div className="body-focus-card">
      <div className="body-figure body-figure-compact">
        <AthleteFigure />
      </div>
      <div className="quick-grid">
        <QuickItem label={copy.intake.fields.bodyArea} value={copy.options.areas[intake.bodyArea]} />
        <QuickItem label={copy.intake.fields.sport} value={copy.options.sports[intake.sport]} />
        <QuickItem
          label={copy.intake.fields.pain}
          value={`${intake.painLevel}${copy.common.perTen}`}
        />
        <QuickItem label={copy.intake.fields.when} value={copy.options.when[intake.when]} />
      </div>
    </div>
  );
}

export function RecoveryJourneyVisual({ copy, currentPhase }) {
  const phases = [
    "pain_management",
    "mobility",
    "strength",
    "return_to_training",
  ];

  return (
    <div className="journey-visual">
      <div className="section-title-row">
        <h3>{copy.plan.phasesTitle}</h3>
        <span>
          {phases.indexOf(currentPhase) + 1} / {phases.length}
        </span>
      </div>
      <div className="journey-progress" aria-hidden="true">
        <span style={{ width: `${((phases.indexOf(currentPhase) + 1) / phases.length) * 100}%` }} />
      </div>
      <div className="phase-pills">
        {phases.map((phase) => (
          <div className={`phase-pill ${phase === currentPhase ? "is-active" : ""}`} key={phase}>
            {copy.options.phases[phase]}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProgressVisual({ copy, progress }) {
  return (
    <div className="progress-visual-card">
      <div className="section-title-row">
        <h3>{copy.progress.insightTitle}</h3>
        <span>{copy.progress.insightStatus}</span>
      </div>
      <p className="progress-summary-copy">{copy.content.progressInsight[progress.insightKey]}</p>
      <div className="quick-grid">
        <QuickItem label={copy.progress.sessions} value={`${progress.completedSessions}`} />
        <QuickItem label={copy.progress.streak} value={`${progress.streak} ${copy.common.days}`} />
        <QuickItem label={copy.options.weeklyLabels.mobility} value={`${progress.mobility}${copy.common.percentSuffix}`} />
        <QuickItem label={copy.options.weeklyLabels.confidence} value={`${progress.confidence}${copy.common.percentSuffix}`} />
      </div>
    </div>
  );
}
