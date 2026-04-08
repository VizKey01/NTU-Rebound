"use client";

import { ChevronRight, TimerReset } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { IntakeForm } from "@/components/intake-form";
import { PhoneFrame } from "@/components/phone-frame";
import { ProgressStepper } from "@/components/progress-stepper";
import { ScreenHeader } from "@/components/screen-header";
import { useRebound } from "@/components/rebound-provider";
import { BodyFocusVisual } from "@/components/visuals";

export default function IntakePage() {
  const { copy, intake } = useRebound();

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow={copy.intake.eyebrow}
          title={copy.intake.title}
          subtitle={copy.intake.subtitle}
          actionIcon={TimerReset}
          actionLabel={`2 ${copy.common.minutes}`}
        />

        <ProgressStepper
          current={1}
          steps={[
            copy.nav.home,
            copy.nav.intake,
            copy.nav.plan,
            copy.nav.progress,
            copy.nav.ready,
          ]}
        />

        <div className="inline-note">
          <ChevronRight size={16} />
          <span>{copy.intake.helper}</span>
        </div>

        <BodyFocusVisual copy={copy} intake={intake} />

        <IntakeForm />
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
