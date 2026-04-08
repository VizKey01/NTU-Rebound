"use client";

import Link from "next/link";
import { ArrowRight, ChartSpline, ClipboardPenLine, Languages, ShieldPlus, Sparkles } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { PhoneFrame } from "@/components/phone-frame";
import { ReboundLogo } from "@/components/rebound-logo";
import { ScreenHeader } from "@/components/screen-header";
import { StoryCard } from "@/components/story-card";
import { useRebound } from "@/components/rebound-provider";
import { HeroRecoveryVisual } from "@/components/visuals";

export default function HomePage() {
  const { athlete, intake, plan, copy } = useRebound();
  const goal = copy.content.goal[athlete.goalKey];
  const currentStage = copy.options.phases[plan.currentPhase];

  return (
    <PhoneFrame>
      <div className="screen screen-home">
        <div className="brand-lockup">
          <ReboundLogo />
        </div>

        <ScreenHeader
          eyebrow={copy.home.eyebrow}
          title={copy.home.greeting}
          subtitle={copy.home.subtitle}
          action={
            <Link className="header-icon-button" href="/settings">
              <Languages size={18} />
            </Link>
          }
        />

        <section className="hero-panel">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>{copy.home.caseBadge}</span>
          </div>

          <h1 className="hero-title">{copy.home.title}</h1>
          <p className="hero-subtitle">{copy.home.description}</p>
          <p className="hero-case-copy">{copy.home.currentCaseCopy}</p>

          <HeroRecoveryVisual
            copy={copy}
            goal={goal}
            intake={intake}
            stage={currentStage}
          />

          <div className="hero-highlight">
            <div>
              <p className="hero-label">{copy.home.currentStageLabel}</p>
              <strong>{currentStage}</strong>
            </div>
            <div>
              <p className="hero-label">{copy.home.goalLabel}</p>
              <strong>{goal}</strong>
            </div>
          </div>

          <div className="hero-actions">
            <Link className="btn btn-primary" href="/plan">
              {copy.common.continuePlan}
              <ArrowRight size={18} />
            </Link>
            <Link className="btn btn-secondary" href="/progress">
              {copy.common.viewProgress}
            </Link>
          </div>

          <Link className="hero-tertiary-link" href="/intake">
            <ClipboardPenLine size={16} />
            {copy.home.reviewIntake}
          </Link>
        </section>

        <section className="stack">
          <StoryCard
            icon={ShieldPlus}
            title={copy.home.supportCardOneTitle}
            copy={copy.home.supportCardOneCopy}
          />
          <StoryCard
            icon={ChartSpline}
            title={copy.home.supportCardTwoTitle}
            copy={copy.home.supportCardTwoCopy}
          />
        </section>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
