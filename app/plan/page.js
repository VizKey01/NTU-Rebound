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
  const { intake, plan, markTaskDone, copy } = useRebound();
  const phaseIndex =
    ["pain_management", "mobility", "strength", "return_to_training"].indexOf(
      plan.currentPhase,
    ) + 1;
  const currentPhaseLabel = copy.options.phases[plan.currentPhase];

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow={copy.plan.eyebrow}
          title={copy.plan.title}
          subtitle={copy.plan.subtitle}
        />

        <ProgressStepper
          current={2}
          steps={[
            copy.nav.home,
            copy.nav.intake,
            copy.nav.plan,
            copy.nav.progress,
            copy.nav.ready,
          ]}
        />

        <section className="summary-card">
          <div className="summary-copy">
            <p className="hero-label">{copy.plan.summaryTitle}</p>
            <h2>{copy.plan.summaryHeading}</h2>
            <p>{copy.plan.summaryCopy}</p>
          </div>
          <div className="summary-score">
            <Footprints size={22} />
            <span>
              {phaseIndex} / 4
            </span>
          </div>
        </section>

        <section className="phase-logic-grid">
          <article className="mini-card">
            <Footprints size={18} />
            <div>
              <p className="hero-label">{copy.plan.currentPhaseTitle}</p>
              <strong>
                {phaseIndex}/4: {currentPhaseLabel}
              </strong>
            </div>
          </article>
          <article className="mini-card">
            <Target size={18} />
            <div>
              <p className="hero-label">{copy.plan.whyTitle}</p>
              <strong>{copy.content.phaseReason[plan.reasonKey]}</strong>
            </div>
          </article>
          <article className="mini-card">
            <CheckCircle2 size={18} />
            <div>
              <p className="hero-label">{copy.plan.unlockTitle}</p>
              <strong>{copy.content.phaseUnlock[plan.unlockKey]}</strong>
            </div>
          </article>
        </section>

        <RecoveryJourneyVisual copy={copy} currentPhase={plan.currentPhase} />

        <section className="stack">
          <div className="section-title-row">
            <h3>{copy.plan.tasksTitle}</h3>
            <span>
              {plan.estimatedDuration} {copy.common.minutes}
            </span>
          </div>

          {plan.tasks.map((task) => (
            <article className="task-card" key={task.id}>
              <div className="task-header">
                <div>
                  <h4>{copy.content.tasks[task.titleKey].title}</h4>
                  <p>{copy.content.tasks[task.titleKey].note}</p>
                </div>
                {task.done ? (
                  <span className="task-done">
                    <CheckCircle2 size={18} />
                    {copy.common.done}
                  </span>
                ) : (
                  <button
                    className="btn btn-primary btn-small"
                    onClick={() => markTaskDone(task.id)}
                    type="button"
                  >
                    {copy.common.markAsDone}
                  </button>
                )}
              </div>
              <div className="task-meta">
                <span>
                  {task.duration} {copy.common.minutes}
                </span>
                <span>{copy.options.taskCategories[task.category]}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="milestone-grid">
          <article className="info-card">
            <Target size={18} />
            <div>
              <p className="hero-label">{copy.plan.nextMilestone}</p>
              <strong>{copy.content.milestones[plan.nextMilestoneKey]}</strong>
            </div>
          </article>
          <article className="info-card warning-card">
            <AlertTriangle size={18} />
            <div>
              <p className="hero-label">{copy.plan.caution}</p>
              <strong>{copy.content.cautions[plan.cautionKey]}</strong>
            </div>
          </article>
        </section>

        <Link className="btn btn-primary full-width" href="/progress">
          {copy.plan.viewProgress}
        </Link>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
