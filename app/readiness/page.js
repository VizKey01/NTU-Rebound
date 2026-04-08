"use client";

import Link from "next/link";
import { CheckCircle2, CircleDashed, Languages, Trophy } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { PhoneFrame } from "@/components/phone-frame";
import { ProgressStepper } from "@/components/progress-stepper";
import { ScreenHeader } from "@/components/screen-header";
import { useRebound } from "@/components/rebound-provider";

export default function ReadinessPage() {
  const { readiness, copy } = useRebound();
  const completedCriteria = readiness.criteria.filter((criterion) => criterion.complete).length;
  const nextFocus =
    readiness.criteria.find((criterion) => !criterion.complete)?.id ||
    "ready_light_training";
  const readinessTone =
    readiness.status === "ready_light_training"
      ? "ready"
      : readiness.status === "almost_ready"
        ? "close"
        : "close";

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow={copy.readiness.eyebrow}
          title={copy.readiness.title}
          subtitle={copy.readiness.subtitle}
        />

        <ProgressStepper
          current={4}
          steps={[
            copy.nav.home,
            copy.nav.intake,
            copy.nav.plan,
            copy.nav.progress,
            copy.nav.ready,
          ]}
        />

        <section className="readiness-card readiness-card-primary">
          <div className="readiness-score">
            <span>
              {readiness.score}
              <small>/100</small>
            </span>
            <small>{copy.readiness.scoreLabel}</small>
          </div>

          <div className="readiness-copy">
            <p className="hero-label">{copy.readiness.eyebrow}</p>
            <span className={`status-pill status-${readinessTone}`}>
              {copy.readiness.labels[readiness.status]}
            </span>
            <p>{copy.content.readinessRecommendation[readiness.recommendationKey]}</p>
          </div>
        </section>

        <section className="readiness-summary-grid">
          <article className="mini-card">
            <CheckCircle2 size={18} />
            <div>
              <p className="hero-label">{copy.readiness.criteriaCleared}</p>
              <strong>
                {completedCriteria}/{readiness.criteria.length} {copy.common.complete}
              </strong>
            </div>
          </article>
          <article className="mini-card">
            <CircleDashed size={18} />
            <div>
              <p className="hero-label">{copy.readiness.nextFocus}</p>
              <strong>{copy.content.nextFocus[nextFocus]}</strong>
            </div>
          </article>
        </section>

        <div className="section-title-row section-title-spaced">
          <h3>{copy.readiness.checklist}</h3>
          <span>
            {completedCriteria}/4 {copy.common.complete}
          </span>
        </div>

        <section className="stack">
          {readiness.criteria.map((criterion) => (
            <article className="criterion-card" key={criterion.label}>
              {criterion.complete ? (
                <CheckCircle2 className="criterion-icon is-complete" size={18} />
              ) : (
                <CircleDashed className="criterion-icon" size={18} />
              )}
              <div>
                <h3>{copy.content.criteria[criterion.detailKey].label}</h3>
                <p>{copy.content.criteria[criterion.detailKey].detail}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="coach-note">
          <Trophy size={18} />
          <p>{copy.content.coachNote}</p>
        </section>

        <div className="stack">
          <Link className="btn btn-secondary full-width" href="/plan">
            {copy.common.backToRecoveryPlan}
          </Link>
          <Link className="btn btn-secondary full-width" href="/settings">
            <Languages size={18} />
            {copy.common.settings}
          </Link>
        </div>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
