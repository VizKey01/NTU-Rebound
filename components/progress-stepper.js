export function ProgressStepper({ current, steps }) {
  return (
    <div className="stepper" aria-label="Prototype flow progress">
      {steps.map((step, index) => (
        <div className={`step ${current === index ? "is-current" : ""}`} key={step}>
          <div className="step-dot">{index + 1}</div>
          <span className="step-label">{step}</span>
          {index < steps.length - 1 ? <div className="step-divider" /> : null}
        </div>
      ))}
    </div>
  );
}
