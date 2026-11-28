"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import { sampleData } from "@/data";

export default function OnboardingRegionsPage() {
  const { regions } = sampleData.onboarding;
  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    regions.forEach((r) => {
      initial[r.id] = r.defaultSelected;
    });
    return initial;
  });

  const toggleRegion = (id: string) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCount = Object.values(selected).filter(Boolean).length;

  return (
    <>
      <Header variant="onboarding" onboardingStep={3} />
      <main className="flex flex-col flex-1 relative w-full pt-16 pb-28 px-gutter bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-6">
          <div className="flex items-center justify-between w-full py-2 mb-2">
            <Link
              href="/onboarding/experience"
              aria-label="Go back to previous step"
              className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center bg-surface-container-low hover:bg-surface-container-high active:scale-95 transition-all text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">
                arrow_back
              </span>
            </Link>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high/80">
              <span className="font-label-sm text-label-sm text-primary font-bold">
                Step 3 of 3
              </span>
              <span className="w-1 h-1 rounded-full bg-outline" />
              <span className="font-label-sm text-label-sm text-secondary font-bold">
                Final
              </span>
            </div>
            <div className="w-10" />
          </div>

          <div className="flex flex-col mb-5">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                <span
                  className="material-symbols-outlined text-[13px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  explore
                </span>
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                Trek Horizons
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-background tracking-tight">
              Where do you want to explore?
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1.5 leading-relaxed">
              Choose the Indian mountain ranges and trekking corridors
              you&apos;re interested in. You can change these anytime in
              Explore.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 w-full">
            {regions.map((reg) => {
              const isChecked = !!selected[reg.id];
              return (
                <div
                  key={reg.id}
                  aria-checked={isChecked}
                  role="checkbox"
                  tabIndex={0}
                  onClick={() => toggleRegion(reg.id)}
                  onKeyDown={(e) => {
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      toggleRegion(reg.id);
                    }
                  }}
                  className={`region-card group relative w-full rounded-xl p-4 transition-all duration-200 cursor-pointer select-none ring-0 ${
                    isChecked
                      ? "bg-surface-container-lowest shadow-md hover:shadow-lg"
                      : "bg-surface-container-lowest/70 hover:bg-surface-container-lowest shadow-sm hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 relative z-10">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`font-title-md text-title-md font-bold ${
                            isChecked ? "text-primary" : "text-on-surface"
                          }`}
                        >
                          {reg.name}
                        </span>
                        <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant">
                          {reg.sub}
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1 mb-2.5">
                        {reg.trails}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm font-semibold">
                          <span className="material-symbols-outlined text-[14px]">
                            {reg.tagIcon}
                          </span>
                          {reg.tag}
                        </span>
                        {reg.alt && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                            <span className="material-symbols-outlined text-[13px] text-surface-tint">
                              height
                            </span>
                            {reg.alt}
                          </span>
                        )}
                      </div>
                    </div>
                    <div
                      className={`card-check shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200 ${
                        isChecked
                          ? "bg-primary text-on-primary shadow-sm"
                          : "bg-surface-container-high text-transparent"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[17px] font-bold">
                        check
                      </span>
                    </div>
                  </div>
                  {isChecked && (
                    <div className="absolute right-0 bottom-0 top-0 w-36 pointer-events-none opacity-20 overflow-hidden rounded-r-xl">
                      <svg
                        className="w-full h-full text-surface-tint"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 140 100"
                      >
                        <path
                          d="M10,90 Q40,40 100,50 T140,20"
                          fill="none"
                          opacity="0.6"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M30,100 Q70,60 110,65 T150,40"
                          fill="none"
                          opacity="0.5"
                          stroke="currentColor"
                          strokeWidth="1"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 p-3 rounded-lg bg-surface-container flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant shrink-0">
              <span className="material-symbols-outlined text-[18px]">
                offline_pin
              </span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface font-bold">
                  {selectedCount === 1
                    ? "1 region selected"
                    : `${selectedCount} regions selected`}
                </span>
                <span className="font-label-sm text-label-sm text-surface-tint font-semibold">
                  Offline Ready
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                You can download offline topo maps immediately after setup.
              </p>
            </div>
          </div>
        </div>
      </main>
      <footer className="fixed bottom-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_16px_rgba(27,67,50,0.06)]">
        <div className="px-gutter py-space-md flex flex-col items-center">
          <Link
            href="/"
            aria-label="Continue to Explore"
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
