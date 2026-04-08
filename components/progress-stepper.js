export function ProgressStepper({ current, steps }) {
  return (
    <div className="stepper" aria-label="Prototype flow progress">
      <div className="stepper-meta">
        <strong className="stepper-current">{steps[current]}</strong>
        <span className="stepper-count">
          Step {current + 1} of {steps.length}
        </span>
      </div>

      <div className="stepper-track" aria-hidden="true">
        {steps.map((step, index) => (
          <div
            className={`step-segment ${
              index < current ? "is-complete" : index === current ? "is-current" : ""
            }`}
            key={step}
          />
        ))}
      </div>
    </div>
  );
}
