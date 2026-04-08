"use client";

import Link from "next/link";
import { Activity, ArrowRight, BarChart3, Flame, Target } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { MetricRing } from "@/components/metric-ring";
import { PhoneFrame } from "@/components/phone-frame";
import { ProgressStepper } from "@/components/progress-stepper";
import { ScreenHeader } from "@/components/screen-header";
import { useRebound } from "@/components/rebound-provider";
import { ProgressVisual } from "@/components/visuals";

export default function ProgressPage() {
  const { progress, readiness, copy } = useRebound();
  const nextFocus =
    readiness.criteria.find((criterion) => !criterion.complete)?.id ||
    "ready_light_training";
  const nextFocusDetail =
    nextFocus === "ready_light_training"
      ? copy.content.readinessRecommendation[readiness.recommendationKey]
      : copy.content.criteria[nextFocus].detail;

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow={copy.progress.eyebrow}
          title={copy.progress.title}
          subtitle={copy.progress.subtitle}
        />

        <ProgressStepper
          current={3}
          steps={[
            copy.nav.home,
            copy.nav.intake,
            copy.nav.plan,
            copy.nav.progress,
            copy.nav.ready,
          ]}
        />

        <ProgressVisual copy={copy} progress={progress} />

        <section className="metrics-grid">
          <MetricRing
            label={copy.options.weeklyLabels.pain}
            value={progress.painTrend.current}
            suffix={copy.common.perTen}
            hint={`${copy.options.when["5_days"]}: ${progress.painTrend.start}${copy.common.perTen}`}
            max={10}
            tone="cool"
          />
          <MetricRing
            label={copy.options.weeklyLabels.mobility}
            value={progress.mobility}
            suffix={copy.common.percentSuffix}
            hint={copy.content.criteria.mobility_restored.detail}
            tone="strong"
          />
          <MetricRing
            label={copy.options.weeklyLabels.confidence}
            value={progress.confidence}
            suffix={copy.common.percentSuffix}
            hint={copy.content.criteria.confidence_for_football.detail}
            tone="highlight"
          />
        </section>

        <article className="info-card progress-focus-card">
          <Target size={18} />
          <div>
            <p className="hero-label">{copy.readiness.nextFocus}</p>
            <strong>{copy.content.nextFocus[nextFocus]}</strong>
            <p>{nextFocusDetail}</p>
          </div>
        </article>

        <section className="chart-panel">
          <div className="section-title-row">
            <h3>{copy.progress.weeklyTitle}</h3>
            <span>{copy.common.weekOne}</span>
          </div>

          <div className="bar-chart">
            {progress.weeklySummary.map((item) => (
              <div className="bar-group" key={item.label}>
                <div className="bar-value">{item.value}</div>
                <div
                  className="bar-fill"
                  style={{ height: `${item.value}%` }}
                  aria-hidden="true"
                />
                <span>{copy.options.weeklyLabels[item.label]}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="stack">
          <article className="mini-card">
            <Activity size={18} />
            <div>
              <p className="hero-label">{copy.progress.sessions}</p>
              <strong>
                {progress.completedSessions} {copy.common.thisWeek}
              </strong>
            </div>
          </article>
          <article className="mini-card">
            <Flame size={18} />
            <div>
              <p className="hero-label">{copy.progress.streak}</p>
              <strong>
                {progress.streak} {copy.common.days}
              </strong>
            </div>
          </article>
          <article className="mini-card">
            <BarChart3 size={18} />
            <div>
              <p className="hero-label">{copy.progress.summary}</p>
              <strong>{copy.content.progressSummary[progress.summaryNoteKey]}</strong>
            </div>
          </article>
        </section>

        <Link className="btn btn-primary full-width" href="/readiness">
          {copy.common.checkReadiness}
          <ArrowRight size={18} />
        </Link>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
