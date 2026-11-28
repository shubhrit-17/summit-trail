"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

const chips = [
  { id: "all", label: "All Guides", icon: "auto_stories" },
  { id: "safety", label: "High-Altitude Safety", icon: "medical_services" },
  { id: "prep", label: "Preparation & Fitness", icon: "fitness_center" },
  { id: "permits", label: "Permits & Legal", icon: "verified_user" },
  { id: "ecology", label: "Himalayan Culture & Flora", icon: "park" },
];

export default function GuidesManualsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadState, setDownloadState] = useState<"idle" | "loading" | "done">("idle");
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({ hero: true });

  const toggleBookmark = (id: string) => {
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDownloadPack = () => {
    if (downloadState !== "idle") return;
    setDownloadState("loading");
    setTimeout(() => {
      setDownloadState("done");
    }, 1400);
  };

  const q = searchQuery.toLowerCase().trim();
  const matchesQuery = (text: string) => !q || text.toLowerCase().includes(q);
  const showSection = (cat: string) => activeCategory === "all" || activeCategory === cat;

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Guides" variant="brand" />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface flex-1">
        <div className="flex flex-col w-full pb-8">
          {/* Search & Filter Controls */}
          <section className="flex flex-col gap-space-sm pt-space-xs">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <span className="material-symbols-outlined text-[20px]">travel_explore</span>
              </div>
              <input
                className="w-full pl-10 pr-10 py-3 rounded-lg bg-surface-container-lowest border-0 focus:ring-0 text-on-surface placeholder:text-outline font-body-md text-body-md shadow-sm focus:outline-none transition-shadow"
                id="guideSearchInput"
                placeholder="Search 140+ mountain guides, safety protocols, gear..."
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <button
                  aria-label="Audio guide query"
                  className="p-1 rounded-full text-on-surface-variant hover:text-primary transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">mic</span>
                </button>
              </div>
            </div>

            {/* Filter Category Horizontal Carousel */}
            <div className="flex items-center gap-space-xs overflow-x-auto scrollbar-none py-1 -mx-margin px-margin">
              {chips.map((chip) => {
                const isActive = activeCategory === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setActiveCategory(chip.id)}
                    className={
                      isActive
                        ? "shrink-0 px-3.5 py-1.5 rounded-full font-label-md text-label-md bg-primary text-on-primary transition-all shadow-sm flex items-center gap-1.5"
                        : "shrink-0 px-3.5 py-1.5 rounded-full font-label-md text-label-md bg-surface-container text-on-surface-variant hover:bg-surface-container-high transition-all flex items-center gap-1.5"
                    }
                  >
                    <span className="material-symbols-outlined text-[14px]">{chip.icon}</span>
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Featured Emergency Field Guide Hero Card */}
          <section className="mt-space-md">
            <div className="relative overflow-hidden rounded-xl bg-primary text-on-primary p-space-lg shadow-md flex flex-col gap-space-md">
              <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none select-none text-on-primary">
                <svg
                  fill="none"
                  height="220"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  viewBox="0 0 200 200"
                  width="220"
                >
                  <path d="M10 180 C 40 140, 70 160, 100 110 C 130 60, 160 90, 190 30" />
                  <path d="M10 190 C 50 160, 90 170, 120 130 C 150 90, 175 110, 195 60" />
                  <path d="M25 195 C 65 175, 110 180, 140 150 C 170 120, 185 130, 198 90" />
                  <circle cx="100" cy="110" fill="currentColor" r="3" />
                  <circle cx="130" cy="60" fill="currentColor" r="3" />
                  <circle cx="190" cy="30" fill="currentColor" r="3" />
                </svg>
              </div>
              <div className="flex items-center justify-between gap-space-xs relative z-10">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label-sm text-label-sm uppercase bg-error text-on-error font-semibold">
                  <span
                    className="material-symbols-outlined text-[14px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    warning
                  </span>
                  Field Triage Manual
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-primary-container text-inverse-primary">
                  <span className="material-symbols-outlined text-[13px]">offline_pin</span>
                  15 min read • Cached
                </span>
              </div>
              <div className="flex flex-col gap-space-xs relative z-10">
                <span className="font-label-md text-label-md uppercase tracking-wider text-primary-fixed opacity-90">
                  Himalayan Altitude Protocol
                </span>
                <h2 className="font-headline-md text-headline-md leading-tight text-on-primary">
                  Acute Mountain Sickness (AMS) Field Management
                </h2>
                <p className="font-body-md text-body-md text-primary-fixed-dim line-clamp-2">
                  The golden rule: Golden Hour descent protocols, precise prophylactic Diamox dosing, Gamow bag operations, and direct SDRF emergency frequencies.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-space-sm relative z-10 pt-space-xs">
                <div className="flex items-center gap-space-xs p-2.5 rounded-lg bg-surface/10 backdrop-blur-sm">
                  <span className="material-symbols-outlined text-secondary-container text-[20px]">
                    medication
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-sm text-label-sm text-primary-fixed-dim">
                      Medication
                    </span>
                    <span className="font-label-md text-label-md truncate text-on-primary">
                      Diamox 125/250mg
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-space-xs p-2.5 rounded-lg bg-surface/10 backdrop-blur-sm">
                  <span className="material-symbols-outlined text-secondary-container text-[20px]">
                    sos
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-sm text-label-sm text-primary-fixed-dim">
                      SOS Dispatch
                    </span>
                    <span className="font-label-md text-label-md truncate text-on-primary">
                      SDRF VHF 149.85
                    </span>
                  </div>
                </div>
              </div>
              <div className="pt-space-xs flex items-center justify-between relative z-10">
                <Link
                  href="/guides/altitude-sickness"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg shadow-sm hover:bg-surface-container-low transition-colors"
                >
                  <span>Open Emergency Field Protocol</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <button
                  aria-label="Bookmark guide"
                  onClick={() => toggleBookmark("hero")}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-surface/10 hover:bg-surface/20 text-on-primary transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{
                      fontVariationSettings: bookmarked["hero"] ? "'FILL' 1" : "'FILL' 0",
                    }}
                  >
                    {bookmarked["hero"] ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Section 1: Preparation & Training */}
          {showSection("prep") && (
            <section className="mt-space-xl flex flex-col gap-space-md">
              <div className="flex items-end justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-semibold">
                    Phase 01 • Conditioning
                  </span>
                  <h2 className="font-title-lg text-title-lg text-on-surface">
                    Preparation &amp; Training
                  </h2>
                </div>
                <Link
                  className="font-label-md text-label-md text-primary flex items-center gap-0.5 hover:underline"
                  href="/guides/field-manuals"
                >
                  View all (24){" "}
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>

              <div className="flex flex-col gap-space-sm">
                {matchesQuery(
                  "Cardio Endurance Plan 12,000 ft Treks 8-Week Blueprint stair climbing"
                ) && (
                  <article className="flex flex-col sm:flex-row gap-space-md p-space-md rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full sm:w-28 h-36 sm:h-28 rounded-lg overflow-hidden shrink-0 relative bg-surface-container">
                      <img
                        alt="Cardio & Endurance Plan"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlDstBWchJhz57tOaLEmsDY6UgX1sypsl-pCLwVohExGIcbw3wqkxRXWFBDKrCtuqKnYEPl9EkIJ8YLS-FLniBK5BloIn8OCcnYppwbwRZAoJbeNgJJkB7vCaDcPE5yvgkrMBmcg2vv4E43LrqEIdO43qKQDQ5RFxa52Xd8YthiwetNSESvDDEqJQQ7_w_cjnqp2kXNDlhePe-yuFjjZYPQoKoP43s98BE5qV4Jjw"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-primary text-on-primary font-semibold">
                        8-Wk Plan
                      </span>
                    </div>
                    <div className="flex flex-col justify-between flex-1 min-w-0">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-space-xs">
                          <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-primary-fixed text-on-primary-fixed font-semibold">
                            Cardio Blueprint
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">
                              schedule
                            </span>{" "}
                            6 min read
                          </span>
                        </div>
                        <h3 className="font-title-md text-title-md text-on-surface line-clamp-2">
                          Cardio &amp; Endurance Plan for 12,000+ ft Treks: 8-Week Blueprint
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                          Stair climbing protocols, lactate threshold runs, and loaded stair intervals to prep your diaphragm for thin Himalayan air.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="font-label-sm text-label-sm text-secondary-container font-semibold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">
                            trending_up
                          </span>{" "}
                          Includes Weekly Mileage Chart
                        </span>
                        <button
                          aria-label="Save guide"
                          type="button"
                          onClick={() => toggleBookmark("prep1")}
                          className="text-on-surface-variant hover:text-primary p-1"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{
                              fontVariationSettings: bookmarked["prep1"]
                                ? "'FILL' 1"
                                : "'FILL' 0",
                            }}
                          >
                            {bookmarked["prep1"] ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {matchesQuery(
                  "Layering System Sub-Zero Himalayan Nights Down Synthetic Merino Kedarkantha"
                ) && (
                  <article className="flex flex-col sm:flex-row gap-space-md p-space-md rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full sm:w-28 h-36 sm:h-28 rounded-lg overflow-hidden shrink-0 relative bg-surface-container">
                      <img
                        alt="Layering System"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWmMBVV67H9NTExjMBkYL3Wc7v-8-KAhAsQHh8SceWoArYDee0S-R8KgAgMwM3DMnRzRXB4c-hr7J-dKdyQKzz64H-QqWm6glnYkowrPUIfC8yF7oM08O2G7Ah1rvKjZqtUxqwdMaaxVcu1MFYpTCUfcgV9FtR4xA1IprTM9IfNhegNlQUzD3LDHdTyEc4EFTdp6rp7NlsyQhdg5JUXuC1E5r4WYnk_aRb8lklI_Y"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-secondary text-on-secondary font-semibold">
                        Sub-Zero
                      </span>
                    </div>
                    <div className="flex flex-col justify-between flex-1 min-w-0">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-space-xs">
                          <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant font-semibold">
                            Gear Checklist
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">
                              schedule
                            </span>{" "}
                            8 min read
                          </span>
                        </div>
                        <h3 className="font-title-md text-title-md text-on-surface line-clamp-2">
                          Layering System for Sub-Zero Himalayan Nights: Down vs Synthetic vs Merino
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                          Preventing condensation freeze on high camps: how to trap warm dead air without trapping moisture in -15°C Kedarkantha camps.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="font-label-sm text-label-sm text-primary font-semibold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">
                            check_circle
                          </span>{" "}
                          Interactive Checklist
                        </span>
                        <button
                          aria-label="Save guide"
                          type="button"
                          onClick={() => toggleBookmark("prep2")}
                          className="text-on-surface-variant hover:text-primary p-1"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{
                              fontVariationSettings: bookmarked["prep2"]
                                ? "'FILL' 1"
                                : "'FILL' 0",
                            }}
                          >
                            {bookmarked["prep2"] ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {matchesQuery(
                  "Backpack Packing Matrix Base Weight Under 11 kg Weight Optimization"
                ) && (
                  <article className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-primary-fixed text-on-primary-fixed font-semibold">
                        Weight Optimization
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>{" "}
                        5 min read
                      </span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Backpack Packing Matrix: How to Keep Base Weight Under 11 kg
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Center of gravity distribution across technical ascents, ultralight dry-bag compression, and items you can safely leave behind in basecamp.
                    </p>
                    <div className="pt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 rounded-full bg-surface-container overflow-hidden">
                          <div
                            className="h-full bg-secondary-container"
                            style={{ width: "72%" }}
                          />
                        </div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          Ideal: 10.4 kg
                        </span>
                      </div>
                      <Link
                        className="font-label-md text-label-md text-primary font-semibold flex items-center gap-1"
                        href="/safety/sos"
                      >
                        Read Matrix{" "}
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </Link>
                    </div>
                  </article>
                )}
              </div>
            </section>
          )}

          {/* Section 2: Mountain Safety & Survival */}
          {showSection("safety") && (
            <section className="mt-space-xl flex flex-col gap-space-md">
              <div className="flex items-end justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-error uppercase tracking-wider font-semibold">
                    Phase 02 • Critical Survival
                  </span>
                  <h2 className="font-title-lg text-title-lg text-on-surface">
                    Mountain Safety &amp; Survival
                  </h2>
                </div>
                <Link
                  className="font-label-md text-label-md text-primary flex items-center gap-0.5 hover:underline"
                  href="/safety/sos"
                >
                  View all (18){" "}
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-space-sm">
                {matchesQuery("HAPE HACE Symptoms Checklist Descend Immediately") && (
                  <Link href="/guides/altitude-sickness">
                    <article className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-error-container text-on-error-container font-semibold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">
                            emergency
                          </span>{" "}
                          High Alert
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">
                            schedule
                          </span>{" "}
                          7 min read
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-surface">
                        HAPE &amp; HACE Symptoms Checklist: When to Descend Immediately
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Recognizing ataxia, pink sputum, and irrational behavior at 14,000 ft. Nighttime surveillance steps for trek leaders and tent mates.
                      </p>
                      <div className="mt-1 p-space-sm rounded-lg bg-surface-container flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-error text-[18px]">
                            priority_high
                          </span>
                          <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                            Tandem descent rule: Never send an AMS victim down alone.
                          </span>
                        </div>
                        <span className="material-symbols-outlined text-outline text-[18px]">
                          chevron_right
                        </span>
                      </div>
                    </article>
                  </Link>
                )}

                {matchesQuery("Glacial River Crossing Snow Bridge Western Himalayas") && (
                  <article className="flex flex-col sm:flex-row gap-space-md p-space-md rounded-xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full sm:w-28 h-36 sm:h-28 rounded-lg overflow-hidden shrink-0 relative bg-surface-container">
                      <img
                        alt="Glacial River Crossing"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqEneq8-8d14m8pZ6VX1fPxE_HU42jYZLMIXetFb-i0DVAb-q0XHyx7iGAu4rEcr9qgI9MdEsogw4vnJqlsxHInKKj3JgabB6aQNZCobVZB0n2GEjAK8ffiNmxj5gJrM6JRGNIQ1y0N5VyM5118UMhh_cyuppzHxtE45W5TzcgZSKRgeU_KI09n382yB_jxsOutOHjAjkqWuDm1YJ7xf0BVVZ24Ly2lfF4jmvN2pY"
                      />
                      <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded font-label-sm text-label-sm bg-primary/90 text-on-primary">
                        Technique
                      </span>
                    </div>
                    <div className="flex flex-col justify-between flex-1 min-w-0">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-space-xs">
                          <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant font-semibold">
                            River Hazards
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant">
                            10 min read
                          </span>
                        </div>
                        <h3 className="font-title-md text-title-md text-on-surface line-clamp-2">
                          Glacial River Crossing &amp; Snow Bridge Technique: Western Himalayas
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                          Why early morning crossings save lives: calculating diurnal melt pulses and unbuckling pack sternum straps before wading.
                        </p>
                      </div>
                      <div className="pt-2 flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-primary font-semibold">
                          5 Critical Steps
                        </span>
                        <button
                          aria-label="Save guide"
                          type="button"
                          onClick={() => toggleBookmark("safety2")}
                          className="text-on-surface-variant hover:text-primary p-1"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{
                              fontVariationSettings: bookmarked["safety2"]
                                ? "'FILL' 1"
                                : "'FILL' 0",
                            }}
                          >
                            {bookmarked["safety2"] ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {matchesQuery("Water Purification Alpine Heights Glacial Silt Micro-organisms") && (
                  <article className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-primary-fixed text-on-primary-fixed font-semibold">
                        Field Hygiene
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        4 min read
                      </span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Water Purification at Alpine Heights: Glacial Silt vs Micro-organisms
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Filtering turbid glacial runoff without clogging hollow fiber membranes, plus chemical neutralizers at sub-zero water temps.
                    </p>
                    <div className="pt-2 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 font-body-sm text-body-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-[16px] text-primary">
                            filter_alt
                          </span>{" "}
                          Millipore
                        </span>
                        <span className="inline-flex items-center gap-1 font-body-sm text-body-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-[16px] text-primary">
                            science
                          </span>{" "}
                          Chlorine Dioxide
                        </span>
                      </div>
                      <Link
                        className="font-label-md text-label-md text-primary font-semibold flex items-center gap-0.5"
                        href="/guides/altitude-sickness"
                      >
                        Details{" "}
                        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                      </Link>
                    </div>
                  </article>
                )}
              </div>
            </section>
          )}

          {/* Permits Quick Link if Permits filter selected */}
          {activeCategory === "permits" && (
            <section className="mt-space-xl flex flex-col gap-space-md">
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">
                    Clearance Portal
                  </span>
                  <h3 className="font-title-lg text-title-lg text-on-surface">
                    Forest Permits &amp; ILP Guide
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Interactive clearance checklist, Govind NP fee schedule &amp; transit hub timing.
                  </p>
                </div>
                <Link
                  href="/treks/kedarkantha/permits"
                  className="bg-primary text-on-primary px-4 py-2 rounded-lg font-label-md text-label-md shrink-0"
                >
                  Open
                </Link>
              </div>
            </section>
          )}

          {/* Section 3: Culture, Lore & Himalayan Ecology */}
          {showSection("ecology") && (
            <section className="mt-space-xl flex flex-col gap-space-md">
              <div className="flex items-end justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider font-semibold">
                    Phase 03 • Heritage &amp; Biome
                  </span>
                  <h2 className="font-title-lg text-title-lg text-on-surface">
                    Culture, Lore &amp; Himalayan Ecology
                  </h2>
                </div>
                <Link
                  className="font-label-md text-label-md text-primary flex items-center gap-0.5 hover:underline"
                  href="/treks/kedarkantha/dossier"
                >
                  View all (14){" "}
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                {matchesQuery("Sacred Peaks Bugyals Local Customs Garhwal Govind Pashu") && (
                  <article className="flex flex-col rounded-xl bg-surface-container-lowest overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full h-40 relative bg-surface-container">
                      <img
                        alt="Sacred Peaks & Bugyals"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTCrCQ-axSlFXJ5kaXRFD631MzfFMJmDVYDjrDV4NXbg1TF9sbKPCuXM6aIOW51IbD7GmdQrEYzorZPacUprmq6s9YOmcRpk7-SAWnz-MXaY76NHPMAt1jQ9mNUyQ7pDruwTadE7oARrsWJdK0PFXZE62ciQASS8UpTx874ICPlH6dTPBlFVxypofnxDpPrjvVxu_qdFAp1yruhXyLiJCNo2Z_AM5WSa0rZ4io79c"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-sm">
                        <span className="px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface text-on-surface font-semibold">
                          Garhwal &amp; Govind Pashu
                        </span>
                      </div>
                    </div>
                    <div className="p-space-md flex flex-col gap-space-xs flex-1 justify-between">
                      <div>
                        <span className="font-label-sm text-label-sm text-secondary font-semibold">
                          Mountain Lore &amp; Protocol
                        </span>
                        <h3 className="font-title-md text-title-md text-on-surface mt-1">
                          Sacred Peaks &amp; Bugyals: Local Customs of Garhwal
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">
                          Why footwear is removed on pristine alpine pastures, shepherd shrine etiquette, and respecting Devbhoomi folklore.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">schedule</span>{" "}
                          9 min read
                        </span>
                        <button
                          aria-label="Save guide"
                          type="button"
                          onClick={() => toggleBookmark("eco1")}
                          className="text-on-surface-variant hover:text-primary p-1"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{
                              fontVariationSettings: bookmarked["eco1"]
                                ? "'FILL' 1"
                                : "'FILL' 0",
                            }}
                          >
                            {bookmarked["eco1"] ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {matchesQuery("Himalayan Monal Flora Identification Rhododendron Brahma Kamal") && (
                  <article className="flex flex-col rounded-xl bg-surface-container-lowest overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-full h-40 relative bg-surface-container">
                      <img
                        alt="Himalayan Monal & Flora"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQlPPb3I7s0kuLqaJJb1v8KHg5aQX_UamO5UbnM_GLmcsPowAg1RWfbBFL2glayTdqO0EAes4P2eoYM-SbbyFj5hq0vstFGnBiANjZKMn_U1Af0fh7K4HUn376l3-AxaipCkXd8oWzdwMhqgYI9EGwaQFN5o9VTTvBte21PyYferCrfaoS1MDXvDL_pc6wfA11DfMjthu8th3BwqotGunFCe2NSJLmhsEKzunI0QM"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex items-end p-space-sm">
                        <span className="px-2 py-0.5 rounded font-label-sm text-label-sm bg-surface text-on-surface font-semibold">
                          Trailside Botany
                        </span>
                      </div>
                    </div>
                    <div className="p-space-md flex flex-col gap-space-xs flex-1 justify-between">
                      <div>
                        <span className="font-label-sm text-label-sm text-primary font-semibold">
                          Flora &amp; Aviary Guide
                        </span>
                        <h3 className="font-title-md text-title-md text-on-surface mt-1">
                          Himalayan Monal &amp; Flora Identification
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">
                          Identifying rhododendron arboreum, high-altitude medicinal herbs (Brahma Kamal), and birding vantage points along tree lines.
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">schedule</span>{" "}
                          6 min read
                        </span>
                        <button
                          aria-label="Save guide"
                          type="button"
                          onClick={() => toggleBookmark("eco2")}
                          className="text-on-surface-variant hover:text-primary p-1"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{
                              fontVariationSettings: bookmarked["eco2"]
                                ? "'FILL' 1"
                                : "'FILL' 0",
                            }}
                          >
                            {bookmarked["eco2"] ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}
              </div>
            </section>
          )}

          {/* Download All Guides Offline Floating Card Banner */}
          <section className="mt-space-xl">
            <div className="rounded-xl bg-surface-container p-space-md shadow-sm flex flex-col gap-space-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-start gap-space-sm relative z-10">
                <div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-[24px]">downloading</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface truncate">
                      Complete Field Handbook
                    </h3>
                    <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-on-surface font-semibold">
                      32 MB
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Store all 140+ safety protocols, topo charts, and botanical keys for zero-connectivity Himalayan zones.
                  </p>
                </div>
              </div>
              <div className="pt-1 flex items-center gap-space-sm relative z-10">
                <button
                  disabled={downloadState === "loading"}
                  onClick={handleDownloadPack}
                  className={`flex-1 py-3 px-space-md rounded-lg font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform ${
                    downloadState === "done"
                      ? "bg-primary-container text-inverse-primary"
                      : "bg-primary text-on-primary"
                  }`}
                  type="button"
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      downloadState === "loading" ? "animate-spin" : ""
                    }`}
                  >
                    {downloadState === "loading"
                      ? "sync"
                      : downloadState === "done"
                        ? "check_circle"
                        : "cloud_download"}
                  </span>
                  <span>
                    {downloadState === "loading"
                      ? "Caching 140 Guides (32MB)..."
                      : downloadState === "done"
                        ? "Ready for Offline Use"
                        : "Download All for Offline"}
                  </span>
                </button>
                <Link
                  aria-label="Storage details"
                  href="/downloads"
                  className="w-12 h-12 rounded-lg bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors shadow-sm shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]">tune</span>
                </Link>
              </div>
              <div className="w-full flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm pt-0.5">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary-container" /> Internal memory: 4.8 GB free
                </span>
                <span className="text-primary font-semibold">Version 4.2.8</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <BottomNav activeTab="guides" />
    </div>
  );
}
