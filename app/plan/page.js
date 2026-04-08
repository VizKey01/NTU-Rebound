"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, Footprints, Target } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { PhoneFrame } from "@/components/phone-frame";
import { ProgressStepper } from "@/components/progress-stepper";
import { ScreenHeader } from "@/components/screen-header";
import { useRebound } from "@/components/rebound-provider";
import { RecoveryJourneyVisual } from "@/components/visuals";

export default function PlanPage() {
  const { athlete, intake, plan, markTaskDone } = useRebound();

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow="Today&apos;s plan"
          title="Ankle sprain recovery"
          subtitle="Focus on mobility, strength, and control before returning to team work."
        />

        <ProgressStepper
          current={2}
          steps={["Home", "Intake", "Plan", "Progress", "Ready"]}
        />

        <section className="summary-card">
          <div className="summary-copy">
            <p className="hero-label">Injury summary</p>
            <h2>{intake.bodyArea} sprain after twisting during play</h2>
            <p>
              {athlete.name} reported pain at {intake.painLevel}/10 with{" "}
              {intake.swelling.toLowerCase()} swelling, aiming to return in 3
              weeks.
            </p>
          </div>
          <div className="summary-score">
            <Footprints size={22} />
            <span>{plan.currentPhase}</span>
          </div>
        </section>

        <RecoveryJourneyVisual />

        <section className="stack">
          <div className="section-title-row">
            <h3>Today&apos;s tasks</h3>
            <span>{plan.estimatedDuration}</span>
          </div>

          {plan.tasks.map((task) => (
            <article className="task-card" key={task.id}>
              <div className="task-header">
                <div>
                  <h4>{task.title}</h4>
                  <p>{task.note}</p>
                </div>
                {task.done ? (
                  <span className="task-done">
                    <CheckCircle2 size={18} />
                    Done
                  </span>
                ) : (
                  <button
                    className="btn btn-primary btn-small"
                    onClick={() => markTaskDone(task.id)}
                    type="button"
                  >
                    Mark as Done
                  </button>
                )}
              </div>
              <div className="task-meta">
                <span>{task.duration}</span>
                <span>{task.phase}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="milestone-grid">
          <article className="info-card">
            <Target size={18} />
            <div>
              <p className="hero-label">Next milestone</p>
              <strong>{plan.nextMilestone}</strong>
            </div>
          </article>
          <article className="info-card warning-card">
            <AlertTriangle size={18} />
            <div>
              <p className="hero-label">Caution</p>
              <strong>{plan.cautionNote}</strong>
            </div>
          </article>
        </section>

        <Link className="btn btn-primary full-width" href="/progress">
          View progress
        </Link>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
