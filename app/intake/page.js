"use client";

import { ChevronRight, TimerReset } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { IntakeForm } from "@/components/intake-form";
import { PhoneFrame } from "@/components/phone-frame";
import { ProgressStepper } from "@/components/progress-stepper";
import { ScreenHeader } from "@/components/screen-header";
import { BodyFocusVisual } from "@/components/visuals";

export default function IntakePage() {
  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow="Quick intake"
          title="Tell us what happened"
          subtitle="A few simple answers are enough to build today&apos;s recovery plan."
          actionIcon={TimerReset}
          actionLabel="2 min"
        />

        <ProgressStepper
          current={1}
          steps={["Home", "Intake", "Plan", "Progress", "Ready"]}
        />

        <div className="inline-note">
          <ChevronRight size={16} />
          <span>Clean inputs, quick choices, and one clear next step.</span>
        </div>

        <BodyFocusVisual />

        <IntakeForm />
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
