"use client";

import Link from "next/link";
import { ArrowRight, ChartSpline, ShieldPlus, Sparkles } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { PhoneFrame } from "@/components/phone-frame";
import { ReboundLogo } from "@/components/rebound-logo";
import { ScreenHeader } from "@/components/screen-header";
import { StoryCard } from "@/components/story-card";
import { useRebound } from "@/components/rebound-provider";
import { HeroRecoveryVisual } from "@/components/visuals";

export default function HomePage() {
  const { readiness, athlete } = useRebound();

  return (
    <PhoneFrame>
      <div className="screen screen-home">
        <div className="brand-lockup">
          <ReboundLogo />
        </div>

        <ScreenHeader
          eyebrow="Recovery companion"
          subtitle="A cleaner recovery flow for athletes who need the next step fast."
        />

        <section className="hero-panel">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>{athlete.name}&apos;s guided plan</span>
          </div>

          <h1 className="hero-title">Recover with clarity</h1>
          <p className="hero-subtitle">
            Log the injury, follow today&apos;s work, and check readiness without
            guessing.
          </p>

          <HeroRecoveryVisual />

          <div className="hero-highlight">
            <div>
              <p className="hero-label">Demo athlete</p>
              <strong>{athlete.name}</strong>
            </div>
            <div>
              <p className="hero-label">Goal</p>
              <strong>{athlete.goal}</strong>
            </div>
          </div>

          <div className="hero-actions">
            <Link className="btn btn-primary" href="/intake">
              Start Recovery Plan
              <ArrowRight size={18} />
            </Link>
            <Link className="btn btn-secondary" href="/progress">
              View My Progress
            </Link>
          </div>
        </section>

        <section className="stack">
          <StoryCard
            icon={ShieldPlus}
            title="Quick injury intake"
            copy="A short, guided check-in with big tap targets and only the details that matter."
          />
          <StoryCard
            icon={ChartSpline}
            title="Clear recovery roadmap"
            copy="See the current phase, today's tasks, and what unlocks return to training."
          />
        </section>

        <section className="score-strip">
          <div>
            <p className="hero-label">Current readiness</p>
            <strong>{readiness.score}%</strong>
          </div>
          <span className={`status-pill status-${readiness.status.tone}`}>
            {readiness.status.label}
          </span>
        </section>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
