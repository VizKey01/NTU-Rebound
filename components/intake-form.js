"use client";

import Link from "next/link";
import { Activity, CalendarDays, Footprints, Waves } from "lucide-react";
import { useRebound } from "@/components/rebound-provider";

const sports = ["Football", "Basketball", "Tennis", "Running"];
const areas = ["Ankle", "Knee", "Hamstring", "Shoulder"];
const mechanisms = [
  {
    icon: Footprints,
    title: "Twist on direction change",
    description: "Common in football and court sports",
    value: "Twisting during direction change",
  },
  {
    icon: Activity,
    title: "Landing awkwardly",
    description: "Impact after jump or tackle",
    value: "Awkward landing after challenge",
  },
  {
    icon: Waves,
    title: "Gradual overload",
    description: "Pain built up over repeated sessions",
    value: "Gradual overload during training",
  },
];

export function IntakeForm() {
  const { intake, updateIntake } = useRebound();

  return (
    <section className="form-card">
      <div className="field-group">
        <label className="field-label">Sport</label>
        <div className="chip-grid">
          {sports.map((sport) => (
            <button
              className={`chip-button ${intake.sport === sport ? "is-selected" : ""}`}
              key={sport}
              onClick={() => updateIntake("sport", sport)}
              type="button"
            >
              {sport}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Body area</label>
        <div className="chip-grid">
          {areas.map((area) => (
            <button
              className={`chip-button ${intake.bodyArea === area ? "is-selected" : ""}`}
              key={area}
              onClick={() => updateIntake("bodyArea", area)}
              type="button"
            >
              {area}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">How did it happen?</label>
        <div className="selector-row">
          {mechanisms.map(({ icon: Icon, title, description, value }) => (
            <button
              className={`selector-card ${intake.mechanism === value ? "is-selected" : ""}`}
              key={value}
              onClick={() => updateIntake("mechanism", value)}
              type="button"
            >
              <div className="selector-copy">
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="pain-level">
          Pain level
        </label>
        <input
          className="input-shell"
          id="pain-level"
          max="10"
          min="1"
          onChange={(event) => updateIntake("painLevel", event.target.value)}
          type="range"
          value={intake.painLevel}
        />
        <div className="hint-row">
          <span>1</span>
          <strong>{intake.painLevel}/10</strong>
          <span>10</span>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Swelling</label>
        <div className="chip-grid">
          {["Yes", "Mild", "No"].map((choice) => (
            <button
              className={`chip-button ${intake.swelling === choice ? "is-selected" : ""}`}
              key={choice}
              onClick={() => updateIntake("swelling", choice)}
              type="button"
            >
              {choice}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Severity level</label>
        <div className="severity-row">
          {["Low", "Moderate", "Medium-high", "High"].map((choice) => (
            <button
              className={`severity-option ${intake.severity === choice ? "is-selected" : ""}`}
              key={choice}
              onClick={() => updateIntake("severity", choice)}
              type="button"
            >
              {choice}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="injury-date">
          When did it happen?
        </label>
        <div className="selector-card">
          <div className="selector-copy">
            <strong>Injury date</strong>
            <p>Keep the demo grounded in a recent training incident</p>
          </div>
          <CalendarDays size={18} />
        </div>
        <select
          className="input-shell"
          id="injury-date"
          onChange={(event) => updateIntake("when", event.target.value)}
          value={intake.when}
        >
          <option value="Today">Today</option>
          <option value="2 days ago">2 days ago</option>
          <option value="5 days ago">5 days ago</option>
          <option value="1 week ago">1 week ago</option>
        </select>
      </div>

      <Link className="btn btn-primary full-width" href="/plan">
        Generate recovery roadmap
      </Link>
    </section>
  );
}
