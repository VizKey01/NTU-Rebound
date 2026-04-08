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
      <circle cx="34" cy="148" fill="none" opacity="0.75" r="14" stroke="#ff7b5d" strokeWidth="4" />
      <circle cx="34" cy="148" fill="none" opacity="0.35" r="22" stroke="#ff7b5d" strokeWidth="6" />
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

export function HeroRecoveryVisual() {
  return (
    <div className="hero-visual">
      <div className="hero-visual-header">
        <div>
          <p className="hero-label">Current program</p>
          <h3 className="hero-visual-title">Ankle sprain return plan</h3>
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
          <StatBox label="Sport" value="Football" />
          <StatBox label="Pain" value="6 / 10" />
          <StatBox label="Goal" value="3 weeks" />
          <StatBox label="Status" value="Almost ready" />
        </div>
      </div>
    </div>
  );
}

export function BodyFocusVisual() {
  return (
    <div className="body-focus-card">
      <div className="body-figure body-figure-compact">
        <AthleteFigure />
      </div>
      <div className="quick-grid">
        <QuickItem label="Area" value="Left ankle" />
        <QuickItem label="Sport" value="Football" />
        <QuickItem label="Pain" value="6 / 10" />
        <QuickItem label="When" value="5 days ago" />
      </div>
    </div>
  );
}

export function RecoveryJourneyVisual() {
  const phases = [
    { label: "Pain", active: false },
    { label: "Mobility", active: true },
    { label: "Strength", active: false },
    { label: "Return", active: false },
  ];

  return (
    <div className="journey-visual">
      <div className="section-title-row">
        <h3>Recovery phases</h3>
        <span>Week 1 of 3</span>
      </div>
      <div className="journey-progress" aria-hidden="true">
        <span style={{ width: "38%" }} />
      </div>
      <div className="phase-pills">
        {phases.map((phase) => (
          <div className={`phase-pill ${phase.active ? "is-active" : ""}`} key={phase.label}>
            {phase.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProgressVisual() {
  return (
    <div className="progress-visual-card">
      <div className="section-title-row">
        <h3>Last 7 days</h3>
        <span>Steady improvement</span>
      </div>
      <div className="quick-grid">
        <QuickItem label="Sessions" value="4" />
        <QuickItem label="Streak" value="5 days" />
        <QuickItem label="Mobility" value="72%" />
        <QuickItem label="Confidence" value="68%" />
      </div>
    </div>
  );
}

export function ReadinessVisual() {
  return (
    <div className="readiness-visual-card">
      <div className="readiness-badge">
        <strong>74</strong>
        <span>Score</span>
      </div>
      <div className="readiness-visual-copy">
        <p className="hero-label">Return to play</p>
        <strong>One more strong rehab session before light team work</strong>
      </div>
    </div>
  );
}
