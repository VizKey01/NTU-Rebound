export function ReboundMark({ className = "", title = "Rebound logo" }) {
  return (
    <svg
      aria-label={title}
      className={className}
      role="img"
      viewBox="0 0 220 180"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="reboundBlue" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#2eb5ef" />
          <stop offset="100%" stopColor="#1f7cff" />
        </linearGradient>
        <linearGradient id="reboundGreen" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#7be11a" />
          <stop offset="100%" stopColor="#57c92d" />
        </linearGradient>
      </defs>

      <path
        d="M40 20H126C165 20 194 49 194 89C194 118 178 140 147 151L194 180H142L107 145L72 111V180H40V20Z"
        fill="url(#reboundBlue)"
      />
      <path
        d="M82 52H124C141 52 154 66 154 82C154 97 142 108 123 117L84 92L101 80L82 61V52Z"
        fill="#ffffff"
      />
      <path
        d="M22 180H65L66 154C67 136 81 126 104 115C127 104 152 94 170 80L141 63C127 72 111 78 89 86C62 96 36 111 26 132C23 138 22 147 22 158V180Z"
        fill="url(#reboundGreen)"
      />
    </svg>
  );
}

export function ReboundLogo({ className = "", compact = false }) {
  return (
    <div className={`rebound-logo ${compact ? "is-compact" : ""} ${className}`.trim()}>
      <ReboundMark className="rebound-logo-mark" />
      {!compact ? <span className="rebound-logo-wordmark">Rebound</span> : null}
    </div>
  );
}
