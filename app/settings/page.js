"use client";

import { Check, Languages } from "lucide-react";
import { BottomNavigation } from "@/components/bottom-navigation";
import { PhoneFrame } from "@/components/phone-frame";
import { ScreenHeader } from "@/components/screen-header";
import { useRebound } from "@/components/rebound-provider";

const languageOptions = [
  { key: "en", labelKey: "english" },
  { key: "th", labelKey: "thai" },
];

export default function SettingsPage() {
  const { language, setLanguage, copy } = useRebound();

  return (
    <PhoneFrame>
      <div className="screen">
        <ScreenHeader
          eyebrow={copy.settings.eyebrow}
          title={copy.settings.title}
          subtitle={copy.settings.subtitle}
          actionIcon={Languages}
          actionLabel={copy.common.language}
        />

        <section className="settings-card">
          <p className="hero-label">{copy.settings.segmentedLabel}</p>
          <div className="language-toggle">
            {languageOptions.map((option) => {
              const isActive = language === option.key;
              return (
                <button
                  className={`language-option ${isActive ? "is-active" : ""}`}
                  key={option.key}
                  onClick={() => setLanguage(option.key)}
                  type="button"
                >
                  <span>{copy.common[option.labelKey]}</span>
                  {isActive ? <Check size={16} /> : null}
                </button>
              );
            })}
          </div>
        </section>

        <section className="settings-card">
          <div className="section-title-row">
            <h3>{copy.settings.previewTitle}</h3>
            <span>{copy.common.language}</span>
          </div>
          <div className="settings-preview-grid">
            <article className="mini-card">
              <Languages size={18} />
              <div>
                <p className="hero-label">{copy.nav.home}</p>
                <strong>{copy.settings.previewHome}</strong>
              </div>
            </article>
            <article className="mini-card">
              <Check size={18} />
              <div>
                <p className="hero-label">{copy.nav.ready}</p>
                <strong>{copy.settings.previewReady}</strong>
              </div>
            </article>
          </div>
          <p className="settings-note">{copy.settings.note}</p>
        </section>
      </div>
      <BottomNavigation />
    </PhoneFrame>
  );
}
