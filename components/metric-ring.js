const tones = {
  cool: "#1f7cff",
  strong: "#0f9b6b",
  highlight: "#ffb545",
};

export function MetricRing({ label, value, suffix, hint, tone, max = 100 }) {
  const normalized = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <article className="metric-card">
      <p className="metric-label">{label}</p>
      <strong className="metric-value">
        {value}
        {suffix}
      </strong>
      <div className="metric-bar" aria-hidden="true">
        <span
          className="metric-bar-fill"
          style={{
            width: `${normalized}%`,
            "--tone": tones[tone] || tones.cool,
          }}
        />
      </div>
      <p className="metric-hint">{hint}</p>
    </article>
  );
}
