"use client";

import { useRebound } from "@/components/rebound-provider";

export function ProgressStepper({ current, steps }) {
  const { copy } = useRebound();

  return (
    <div className="stepper" aria-label="Prototype flow progress">
      <div className="stepper-meta">
        <strong className="stepper-current">{steps[current]}</strong>
        <span className="stepper-count">
          {copy.common.step} {current + 1} {copy.common.of} {steps.length}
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
