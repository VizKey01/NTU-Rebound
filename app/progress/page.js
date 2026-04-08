"use client";

import Link from "next/link";
import { Activity, ArrowRight, BarChart3, Flame } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { MetricRing } from "@/components/metric-ring";
import { PhoneFrame } from "@/components/phone-frame";
import { ProgressStepper } from "@/components/progress-stepper";
import { ScreenHeader } from "@/components/screen-header";
import { useRebound } from "@/components/rebound-provider";
import { ProgressVisual } from "@/components/visuals";

export default function ProgressPage() {
  const { progress } = useRebound();

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow="Weekly progress"
          title="Your recovery trend"
          subtitle="Simple numbers that show whether rehab is moving in the right direction."
        />

        <ProgressStepper
          current={3}
          steps={["Home", "Intake", "Plan", "Progress", "Ready"]}
        />

        <ProgressVisual />

        <section className="metrics-grid">
          <MetricRing
            label="Pain trend"
            value={progress.painTrend.current}
            suffix="/10"
            hint={`Down from ${progress.painTrend.start}/10`}
            max={10}
            tone="cool"
          />
          <MetricRing
            label="Mobility"
            value={progress.mobility}
            suffix="%"
            hint="Range returning well"
            tone="strong"
          />
          <MetricRing
            label="Confidence"
            value={progress.confidence}
            suffix="%"
            hint="Feels steadier each week"
            tone="highlight"
          />
        </section>

        <section className="chart-panel">
          <div className="section-title-row">
            <h3>Weekly recovery summary</h3>
            <span>Week 1</span>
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
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="stack">
          <article className="mini-card">
            <Activity size={18} />
            <div>
              <p className="hero-label">Completed sessions</p>
              <strong>{progress.completedSessions} this week</strong>
            </div>
          </article>
          <article className="mini-card">
            <Flame size={18} />
            <div>
              <p className="hero-label">Consistency streak</p>
              <strong>{progress.streak} recovery days</strong>
            </div>
          </article>
          <article className="mini-card">
            <BarChart3 size={18} />
            <div>
              <p className="hero-label">Summary</p>
              <strong>{progress.summaryNote}</strong>
            </div>
          </article>
        </section>

        <Link className="btn btn-primary full-width" href="/readiness">
          Check readiness
          <ArrowRight size={18} />
        </Link>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
