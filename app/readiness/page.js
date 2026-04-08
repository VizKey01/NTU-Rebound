"use client";

import Link from "next/link";
import { CheckCircle2, CircleDashed, Trophy } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { PhoneFrame } from "@/components/phone-frame";
import { ProgressStepper } from "@/components/progress-stepper";
import { ScreenHeader } from "@/components/screen-header";
import { useRebound } from "@/components/rebound-provider";
import { ReadinessVisual } from "@/components/visuals";

export default function ReadinessPage() {
  const { readiness } = useRebound();

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow="Return to play"
          title="Are you ready?"
          subtitle="Check the last criteria before starting light football training."
        />

        <ProgressStepper
          current={4}
          steps={["Home", "Intake", "Plan", "Progress", "Ready"]}
        />

        <ReadinessVisual />

        <section className="readiness-card">
          <div className="readiness-score">
            <span>{readiness.score}</span>
            <small>Readiness score</small>
          </div>

          <div className="readiness-copy">
            <span className={`status-pill status-${readiness.status.tone}`}>
              {readiness.status.label}
            </span>
            <p>{readiness.recommendation}</p>
          </div>
        </section>

        <section className="stack">
          {readiness.criteria.map((criterion) => (
            <article className="criterion-card" key={criterion.label}>
              {criterion.complete ? (
                <CheckCircle2 className="criterion-icon is-complete" size={18} />
              ) : (
                <CircleDashed className="criterion-icon" size={18} />
              )}
              <div>
                <h3>{criterion.label}</h3>
                <p>{criterion.detail}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="coach-note">
          <Trophy size={18} />
          <p>
            Finish the outstanding balance-and-cutting session, then reassess
            before joining a full football drill block.
          </p>
        </section>

        <Link className="btn btn-secondary full-width" href="/plan">
          Back to recovery plan
        </Link>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
