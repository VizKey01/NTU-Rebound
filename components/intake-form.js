"use client";

import Link from "next/link";
import { Activity, CalendarDays, Footprints, Waves } from "lucide-react";
import { useRebound } from "@/components/rebound-provider";
import { optionCatalog } from "@/lib/rebound-data";

const mechanismIcons = {
  twist_direction_change: Footprints,
  landing_awkwardly: Activity,
  gradual_overload: Waves,
};

export function IntakeForm() {
  const { intake, updateIntake, copy } = useRebound();

  return (
    <section className="form-card">
      <div className="field-group">
        <label className="field-label">{copy.intake.fields.sport}</label>
        <div className="chip-grid">
          {optionCatalog.sports.map((sport) => (
            <button
              className={`chip-button ${intake.sport === sport ? "is-selected" : ""}`}
              key={sport}
              onClick={() => updateIntake("sport", sport)}
              type="button"
            >
              {copy.options.sports[sport]}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">{copy.intake.fields.bodyArea}</label>
        <div className="chip-grid">
          {optionCatalog.areas.map((area) => (
            <button
              className={`chip-button ${intake.bodyArea === area ? "is-selected" : ""}`}
              key={area}
              onClick={() => updateIntake("bodyArea", area)}
              type="button"
            >
              {copy.options.areas[area]}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">{copy.intake.fields.mechanism}</label>
        <div className="selector-row">
          {optionCatalog.mechanisms.map((mechanism) => {
            const Icon = mechanismIcons[mechanism];
            const mechanismCopy = copy.options.mechanisms[mechanism];

            return (
              <button
                className={`selector-card ${
                  intake.mechanism === mechanism ? "is-selected" : ""
                }`}
                key={mechanism}
                onClick={() => updateIntake("mechanism", mechanism)}
                type="button"
              >
                <div className="selector-copy">
                  <strong>{mechanismCopy.title}</strong>
                  <p>{mechanismCopy.description}</p>
                </div>
                <Icon size={18} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="pain-level">
          {copy.intake.fields.pain}
        </label>
        <input
          className="input-shell input-range"
          id="pain-level"
          max="10"
          min="0"
          onChange={(event) => updateIntake("painLevel", Number(event.target.value))}
          type="range"
          value={intake.painLevel}
        />
        <div className="hint-row">
          <span>{copy.intake.painLow}</span>
          <strong>
            {intake.painLevel}
            {copy.common.perTen}
          </strong>
          <span>{copy.intake.painHigh}</span>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">{copy.intake.fields.swelling}</label>
        <div className="chip-grid">
          {optionCatalog.swelling.map((choice) => (
            <button
              className={`chip-button ${intake.swelling === choice ? "is-selected" : ""}`}
              key={choice}
              onClick={() => updateIntake("swelling", choice)}
              type="button"
            >
              {copy.options.swelling[choice]}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">{copy.intake.fields.severity}</label>
        <div className="severity-row">
          {optionCatalog.severity.map((choice) => (
            <button
              className={`severity-option ${intake.severity === choice ? "is-selected" : ""}`}
              key={choice}
              onClick={() => updateIntake("severity", choice)}
              type="button"
            >
              {copy.options.severity[choice]}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">{copy.intake.fields.when}</label>
        <div className="selector-card">
          <div className="selector-copy">
            <strong>{copy.intake.timingCardTitle}</strong>
            <p>{copy.intake.timingCardCopy}</p>
          </div>
          <CalendarDays size={18} />
        </div>
        <div className="chip-grid">
          {optionCatalog.when.map((option) => (
            <button
              className={`chip-button ${intake.when === option ? "is-selected" : ""}`}
              key={option}
              onClick={() => updateIntake("when", option)}
              type="button"
            >
              {copy.options.when[option]}
            </button>
          ))}
        </div>
      </div>

      <Link className="btn btn-primary full-width" href="/plan">
        {copy.intake.cta}
      </Link>
    </section>
  );
}
