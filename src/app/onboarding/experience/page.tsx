"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import { sampleData } from "@/data";

export default function OnboardingExperiencePage() {
  const { experienceLevels } = sampleData.onboarding;
  const [selectedLevel, setSelectedLevel] = useState("moderate");
  const [selectedFitness, setSelectedFitness] = useState("runner");

  const activeLevelObj =
    experienceLevels.find((l) => l.id === selectedLevel) ?? experienceLevels[1];

  const fitnessOptions = [
    { id: "walker", label: "Casual Walker", icon: "directions_walk" },
    { id: "runner", label: "Regular Runner (5-10k)", icon: "directions_run" },
    { id: "gym", label: "Gym & Strength", icon: "fitness_center" },
    { id: "athlete", label: "Marathon / Athlete", icon: "sprint" },
  ];

  return (
    <>
      <Header variant="onboarding" onboardingStep={2} />
      <main className="flex flex-col flex-1 relative w-full pt-16 pb-28 px-gutter bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-6">
          <div className="flex flex-col gap-space-lg">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center justify-between mb-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  <span>STEP 2 OF 3</span>
                </div>
                <span className="font-label-sm text-label-sm text-primary font-semibold">
                  Trek Calibration
                </span>
              </div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight">
                What&apos;s your trekking experience?
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We calibrate trail grade recommendations, daily altitude ascent
                limits, and gear packing checklists to your current endurance
                level.
              </p>
            </div>

            <div
              aria-label="Select your trekking experience level"
              className="flex flex-col gap-space-md"
              role="radiogroup"
            >
              {experienceLevels.map((lvl) => {
                const active = selectedLevel === lvl.id;
                return (
                  <div
                    key={lvl.id}
                    aria-checked={active}
                    role="radio"
                    tabIndex={0}
                    onClick={() => setSelectedLevel(lvl.id)}
                    onKeyDown={(e) => {
                      if (e.key === " " || e.key === "Enter") {
                        e.preventDefault();
                        setSelectedLevel(lvl.id);
                      }
                    }}
                    className={`experience-card relative p-space-md rounded-xl cursor-pointer transition-all duration-200 select-none ${
                      active
                        ? "bg-primary text-on-primary shadow-md ring-2 ring-primary ring-offset-2 ring-offset-surface"
                        : "bg-surface-container-lowest shadow-sm hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-start gap-space-md">
                      <div
                        className={`icon-box w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? "bg-primary-container text-on-primary-fixed shadow-inner"
                            : "bg-surface-container text-primary"
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-[24px]"
                          style={
                            active
                              ? { fontVariationSettings: "'FILL' 1" }
                              : undefined
                          }
                        >
                          {lvl.icon}
                        </span>
                      </div>
                      <div className="flex flex-col flex-1 min-w-0 pr-6">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span
                            className={`font-title-md text-title-md ${
                              active ? "text-on-primary" : "text-on-surface"
                            }`}
                          >
                            {lvl.title}
                          </span>
                          {lvl.badge && (
                            <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm tracking-wide">
                              {lvl.badge}
                            </span>
                          )}
                        </div>
                        <p
                          className={`font-body-sm text-body-sm mb-2 ${
                            active
                              ? "text-on-primary-container"
                              : "text-on-surface-variant"
                          }`}
                        >
                          {lvl.description}
                        </p>
                        <div
                          className={`flex items-center gap-1.5 ${
                            active
                              ? "text-primary-fixed"
                              : "text-on-surface-variant/80"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            {lvl.subIcon}
                          </span>
                          <span className="font-label-sm text-label-sm">
                            {lvl.subText}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`check-indicator absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                        active
                          ? "bg-on-primary shadow-sm"
                          : "bg-surface-container-high"
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[14px] font-bold check-icon ${
                          active
                            ? "text-primary opacity-100"
                            : "text-surface-container-highest opacity-0"
                        }`}
                      >
                        check
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl bg-surface-container-low p-space-md flex flex-col gap-space-sm relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-surface-tint text-[20px]">
                    psychology_alt
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Calibrated Safety Profile
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                  {activeLevelObj.metrics.badge}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="p-2 rounded-lg bg-surface-container-lowest">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    Max Asc/Day
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary">
                    {activeLevelObj.metrics.alt}
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-surface-container-lowest">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    Rucksack
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary">
                    {activeLevelObj.metrics.weight}
                  </span>
                </div>
                <div className="p-2 rounded-lg bg-surface-container-lowest">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    Rest Stop
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary">
                    {activeLevelObj.metrics.rest}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-space-sm">
              <div className="flex items-baseline justify-between">
                <label className="font-label-lg text-label-lg text-on-surface">
                  Weekly Cardio / Fitness Routine
                </label>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Tap to select
                </span>
              </div>
              <div
                aria-label="Weekly Cardio Activity Routine"
                className="flex flex-wrap gap-2"
                role="group"
              >
                {fitnessOptions.map((opt) => {
                  const active = selectedFitness === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedFitness(opt.id)}
                      className={`fitness-chip px-3.5 py-2 rounded-full font-label-md text-label-md transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                        active
                          ? "bg-primary text-on-primary shadow-sm ring-1 ring-primary"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        style={
                          active
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        {opt.icon}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Link
                href="/onboarding/location"
                aria-label="Go back to step 1"
                className="min-h-[44px] px-3 flex items-center gap-1.5 rounded-lg text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:scale-95"
              >
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
                <span>Back to Basics</span>
              </Link>
              <div className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  verified_user
                </span>
                <span>UIAA Guidance Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="fixed bottom-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_16px_rgba(27,67,50,0.06)]">
        <div className="px-gutter py-space-md flex flex-col items-center">
          <Link
            href="/onboarding/regions"
            aria-label="Continue to next step"
            className="w-full min-h-[48px] h-12 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-space-xs shadow-[0_4px_12px_rgba(1,45,29,0.15)] active:scale-[0.99] transition-all"
          >
            <span>Continue</span>
            <span className="material-symbols-outlined text-[20px]">
              arrow_forward
            </span>
          </Link>
        </div>
      </footer>
    </>
  );
}
