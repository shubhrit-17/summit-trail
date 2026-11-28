"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";

export default function OnboardingLocationPage() {
  const [status, setStatus] = useState<"idle" | "securing" | "granted">("idle");
  const [deferred, setDeferred] = useState(false);

  const handleGrant = () => {
    if (status !== "idle") return;
    setStatus("securing");
    setTimeout(() => setStatus("granted"), 900);
  };

  return (
    <>
      <Header variant="onboarding" onboardingStep={1} />
      <main className="flex flex-col flex-1 relative w-full pt-16 pb-28 px-gutter bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between mb-space-md">
            <div className="inline-flex items-center gap-space-xs px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed shadow-sm">
              <span
                className="material-symbols-outlined text-[16px] text-secondary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                shield
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider">
                Step 1 of 3 • Critical Safety
              </span>
            </div>
            <div className="inline-flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container animate-pulse" />
              <span>Topo Offline Ready</span>
            </div>
          </div>

          <div className="relative w-full rounded-xl bg-surface-container-lowest p-space-md shadow-md overflow-hidden mb-space-lg">
            <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
              <svg
                className="w-full h-full"
                fill="none"
                viewBox="0 0 400 240"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M-20 60C60 40 140 90 220 50C300 10 380 70 440 40"
                  stroke="#012d1d"
                  strokeWidth="1.5"
                />
                <path
                  d="M-10 110C70 80 150 140 230 100C310 60 370 120 430 90"
                  stroke="#012d1d"
                  strokeWidth="1.5"
                />
                <path
                  d="M-30 170C50 130 130 190 210 140C290 90 390 170 450 130"
                  stroke="#012d1d"
                  strokeWidth="1.5"
                />
                <path
                  d="M-10 220C80 180 160 230 240 190C320 150 380 210 440 180"
                  stroke="#012d1d"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div className="relative w-full h-44 rounded-lg overflow-hidden mb-space-md shadow-inner bg-surface-container">
              <img
                alt="Kedarkantha ridge"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHe33dUgz5AiwZE-EkdaU1jy09ABZTZa9T1JfZmATkC_FblUh6qWH55yxo1w-B8Xx80C1dD6fzCJgTfKLkMTmYJihKUL3FSVTWhzpY0Da3Rl75G88SCH6IDZ_wtOssywPvGJ2AFH8TB2IXIx0V2KdY5eGT4xEjq6Ul6u5XhC1eTEkNRYcXzAvG2_NblcFzI9egDBbH9ET1H8X7vdSBu160cSFrXUB_ntElVLD3h6M"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-sm">
                <span className="material-symbols-outlined text-secondary text-[16px]">
                  landscape
                </span>
                <span className="font-label-sm text-label-sm text-on-surface">
                  Kedarkantha Summit • 12,500 ft
                </span>
              </div>
              <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined text-[14px]">
                  offline_bolt
                </span>
                <span>GPX Cached</span>
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  <span className="absolute w-12 h-12 rounded-full bg-secondary-container/30 animate-ping" />
                  <span className="absolute w-8 h-8 rounded-full bg-secondary/40 animate-pulse" />
                  <div className="w-7 h-7 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-md z-10">
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      near_me
                    </span>
                  </div>
                </div>
                <div className="mt-1 px-2 py-0.5 rounded-full bg-surface-container-lowest/95 backdrop-blur shadow-sm text-on-surface font-label-sm text-label-sm">
                  31.0234° N, 78.1729° E
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between px-1 text-on-surface-variant font-label-sm text-label-sm">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-primary">
                  satellite_alt
                </span>
                <span>NavIC • GPS Triangulation</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface font-label-md text-label-md">
                <span className="material-symbols-outlined text-[16px] text-surface-tint">
                  check_circle
                </span>
                <span>Active 0m Drift</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-space-xs mb-space-lg">
            <div className="inline-flex items-center gap-1.5 self-start px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px]">
                cell_tower
              </span>
              <span>Zero Cellular Zones</span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface tracking-tight">
              Enable Location for Offline Mountain Safety
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              High-altitude passes in the Himalayas and misty Western Ghats
              ridges operate with zero network bars. Summit Trail reads
              background satellite signals to safeguard your trail route and
              coordinate rapid emergency rescue.
            </p>
          </div>

          <div className="flex flex-col gap-space-sm mb-space-lg">
            <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  route
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <h2 className="font-title-md text-title-md text-on-surface mb-0.5">
                  Offline GPX Waypoints
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Pinpoint your exact contour coordinates across 500+ verified
                  Indian expedition routes without data connectivity.
                </p>
              </div>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-secondary flex items-center justify-center shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  cyclone
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <h2 className="font-title-md text-title-md text-on-surface mb-0.5">
                  Severe Weather &amp; Snowline Warnings
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Trigger auto-alerts before crossing dangerous scree or
                  blizzards as your elevation approaches volatile threshold
                  lines.
                </p>
              </div>
            </div>
            <div className="p-space-md rounded-xl bg-surface-container-low flex items-start gap-space-md transition-all">
              <div className="w-10 h-10 rounded-lg bg-surface-container-lowest text-tertiary-container flex items-center justify-center shadow-sm shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  emergency
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <h2 className="font-title-md text-title-md text-on-surface mb-0.5">
                  Automated SDRF SOS Dispatch
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Instantly transmit encrypted lat-long coordinates to nearby
                  State Disaster Response Force basecamps if a fall or halt is
                  detected.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full rounded-xl bg-surface-container p-space-md shadow-sm mb-space-lg">
            <div className="flex items-center gap-space-xs mb-space-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">
                verified_user
              </span>
              <span className="font-label-md text-label-md uppercase tracking-wide">
                Device Permission Preview
              </span>
            </div>
            <div className="w-full rounded-lg bg-surface-container-lowest p-space-md shadow-sm flex flex-col gap-space-sm">
              <div className="flex items-start gap-space-sm">
                <div className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    location_on
                  </span>
                </div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Allow Summit Trail to access this device&apos;s location?
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Required for continuous trail topography tracking and
                    emergency SDRF dispatch.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 pt-1">
                <div className="w-full px-3 py-2.5 rounded-lg bg-primary-fixed/40 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-primary text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                    <span className="font-label-lg text-label-lg text-on-primary-fixed-variant">
                      Always for Offline Tracking
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                    Recommended
                  </span>
                </div>
                <div className="w-full px-3 py-2 rounded-lg bg-surface-container-low flex items-center justify-between opacity-80">
                  <span className="font-label-md text-label-md text-on-surface">
                    While using the app
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Trail-only
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-space-sm flex items-center justify-center gap-1.5 text-center text-on-surface-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              <span>
                Encrypted strictly on-device. Zero advertising tracking or data
                resale.
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-space-sm">
            <button
              onClick={handleGrant}
              className={`w-full min-h-[52px] px-space-md rounded-lg ${
                status === "granted" ? "bg-primary-container" : "bg-primary"
              } text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-space-xs shadow-md active:scale-[0.98] transition-all`}
              type="button"
            >
              {status === "securing" ? (
                <>
                  <span className="material-symbols-outlined text-[20px] animate-spin">
                    progress_activity
                  </span>
                  <span>Securing Topo Signals...</span>
                </>
              ) : status === "granted" ? (
                <>
                  <span className="material-symbols-outlined text-[20px]">
                    check_circle
                  </span>
                  <span>Location Granted • Ready</span>
                </>
              ) : (
                <>
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    location_on
                  </span>
                  <span>Allow Location Access</span>
                </>
              )}
            </button>
            <button
              onClick={() => setDeferred(true)}
              className={`w-full min-h-[44px] px-space-md rounded-lg font-label-md text-label-md flex items-center justify-center transition-colors ${
                deferred
                  ? "text-secondary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
              type="button"
            >
              <span>Maybe Later (Limited Offline Features)</span>
            </button>
          </div>
        </div>
      </main>
      <footer className="fixed bottom-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_16px_rgba(27,67,50,0.06)]">
        <div className="px-gutter py-space-md flex flex-col items-center">
          <Link
            href="/onboarding/experience"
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
