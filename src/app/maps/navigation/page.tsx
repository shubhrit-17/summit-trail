"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useAppState } from "@/context/AppStateContext";

export default function TrailNavigationTopoPage() {
  const { isTrekBookmarked, toggleTrekBookmark, showToast } = useAppState();
  const [mode, setMode] = useState<"normal" | "satellite" | "terrain">(
    "terrain"
  );
  const [zoom, setZoom] = useState(1);
  const [is3D, setIs3D] = useState(false);
  const [chips, setChips] = useState<Record<string, boolean>>({
    water: true,
    camps: true,
    evac: false,
    dhabas: false,
  });

  const bookmarked = isTrekBookmarked("kedarkantha");

  const toggleChip = (id: string) =>
    setChips((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleShareMap = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(
          "Kedarkantha Summit GPX • 31.0234° N, 78.1729° E"
        );
      }
      showToast("Trail coordinates copied to clipboard");
    } catch {
      showToast("Trail coordinates ready to share");
    }
  };

  return (
    <>
      <Header title="Explore" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full pb-6 gap-space-md">
          {/* Active Route Header Card */}
          <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-md flex flex-col gap-space-sm relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary-fixed/30 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between gap-space-sm relative z-10">
              <div className="flex items-center gap-space-xs">
                <Link
                  href="/"
                  aria-label="Go back to explore"
                  className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    arrow_back
                  </span>
                </Link>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant">
                  <span
                    className="material-symbols-outlined text-[14px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    cloud_done
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold">
                    Offline Topo Cached
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-xs">
                <button
                  aria-label="Share Trail Map"
                  onClick={handleShareMap}
                  className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    share
                  </span>
                </button>
                <button
                  aria-label="Bookmark Trail"
                  onClick={() =>
                    toggleTrekBookmark("kedarkantha", "Kedarkantha Summit")
                  }
                  className={`w-9 h-9 rounded-full bg-surface-container flex items-center justify-center hover:bg-surface-container-high transition-colors ${
                    bookmarked ? "text-primary" : "text-on-surface-variant"
                  }`}
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{
                      fontVariationSettings: bookmarked ? "'FILL' 1" : "'FILL' 0",
                    }}
                  >
                    {bookmarked ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-col pt-1">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
                  Kedarkantha Summit
                </h2>
                <span className="font-label-lg text-label-lg font-bold text-secondary">
                  12,500 ft
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-2 mt-0.5">
                <span>Govind Wildlife Sanctuary, Uttarakhand</span>
                <span>•</span>
                <span className="font-semibold text-primary">20.4 km round</span>
              </p>
            </div>

            <div className="flex flex-col gap-space-xs pt-1">
              <div className="grid grid-cols-3 p-1 bg-surface-container rounded-lg gap-1">
                {[
                  { id: "normal" as const, label: "Standard" },
                  { id: "satellite" as const, label: "Satellite" },
                  { id: "terrain" as const, label: "Topo 3D" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`py-1.5 rounded-md font-label-md text-label-md transition-all ${
                      mode === m.id
                        ? "bg-surface-container-lowest text-primary font-bold shadow-sm"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-space-xs overflow-x-auto py-1 scrollbar-none">
                {[
                  { id: "water", label: "Water (4)", icon: "water_drop", iconClass: "" },
                  { id: "camps", label: "Camps (3)", icon: "camping", iconClass: "" },
                  { id: "evac", label: "Evac Exits", icon: "emergency", iconClass: "text-error" },
                  { id: "dhabas", label: "Dhabas", icon: "storefront", iconClass: "" },
                ].map((c) => {
                  const active = !!chips[c.id];
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleChip(c.id)}
                      className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label-sm text-label-sm transition-all ${
                        active
                          ? "bg-primary-container text-on-primary shadow-sm"
                          : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[15px] ${
                          active ? "" : c.iconClass
                        }`}
                        style={
                          active
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                      >
                        {c.icon}
                      </span>
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive Topographic Canvas Map Section */}
          <section className="relative w-full h-[390px] rounded-xl overflow-hidden shadow-md bg-surface-container-low select-none">
            <svg
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300"
              style={{
                transform: is3D
                  ? `perspective(520px) rotateX(22deg) scale(${zoom})`
                  : `scale(${zoom})`,
                filter:
                  mode === "satellite"
                    ? "contrast(1.15) brightness(0.9) saturate(1.2)"
                    : mode === "normal"
                    ? "saturate(0.85)"
                    : "none",
              }}
              preserveAspectRatio="xMidYMid slice"
              viewBox="0 0 400 420"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient cx="80%" cy="18%" id="topo-peak-glow" r="65%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="35%" stopColor="#e2e8df" stopOpacity="0.75" />
                  <stop offset="70%" stopColor="#cfd8cb" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#b6c3b1" stopOpacity="0.95" />
                </radialGradient>
                <linearGradient
                  id="ridge-shade"
                  x1="0%"
                  x2="100%"
                  y1="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#012d1d" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#012d1d" stopOpacity="0.22" />
                </linearGradient>
                <filter
                  height="140%"
                  id="nav-trail-glow"
                  width="140%"
                  x="-20%"
                  y="-20%"
                >
                  <feDropShadow
                    dx="0"
                    dy="1"
                    floodColor="#fe932c"
                    floodOpacity="0.6"
                    stdDeviation="2.5"
                  />
                </filter>
                <filter
                  height="160%"
                  id="marker-shadow"
                  width="160%"
                  x="-30%"
                  y="-30%"
                >
                  <feDropShadow
                    dx="0"
                    dy="2"
                    floodColor="#1b4332"
                    floodOpacity="0.25"
                    stdDeviation="2"
                  />
                </filter>
              </defs>
              <rect fill="url(#topo-peak-glow)" height="100%" width="100%" />
              <path
                d="M 0,0 L 400,0 L 400,260 Q 240,160 0,380 Z"
                fill="url(#ridge-shade)"
              />
              <g
                fill="none"
                stroke="#717973"
                strokeOpacity="0.32"
                strokeWidth="0.8"
              >
                <path
                  d="M-20,440 C80,410 140,430 220,380 S340,370 420,360"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path d="M-20,415 C75,385 130,405 210,355 S330,345 420,335" />
                <path d="M-20,390 C70,360 120,380 200,330 S320,320 420,310" />
                <path
                  d="M-20,365 C65,335 110,355 190,305 S310,295 420,285"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path d="M 40,320 C 110,290 140,260 210,270 C 260,278 300,240 370,250" />
                <ellipse
                  cx="205"
                  cy="255"
                  rx="58"
                  ry="34"
                  stroke="#3f6653"
                  strokeDasharray="2 2"
                  strokeOpacity="0.45"
                />
                <ellipse cx="205" cy="255" rx="38" ry="22" />
                <ellipse
                  cx="205"
                  cy="255"
                  rx="18"
                  ry="10"
                  strokeWidth="1.2"
                />
                <path
                  d="M 90,260 C 140,220 180,210 240,195 C 290,180 340,170 420,185"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <path d="M 120,230 C 170,190 210,180 260,165 C 310,150 360,140 420,155" />
                <path d="M 150,200 C 190,165 235,150 280,135 C 330,120 375,110 420,125" />
                <path
                  d="M 200,160 C 230,135 260,118 300,105 C 340,92 370,85 410,95"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />
                <circle cx="318" cy="85" r="42" />
                <circle cx="318" cy="85" r="26" />
                <circle cx="318" cy="85" r="14" strokeWidth="1.2" />
                <circle cx="318" cy="85" r="4" />
              </g>
              <text
                fill="#414844"
                fontFamily="Inter"
                fontSize="9"
                fontWeight="600"
                opacity="0.65"
                x="25"
                y="398"
              >
                6,500 ft
              </text>
              <text
                fill="#414844"
                fontFamily="Inter"
                fontSize="9"
                fontWeight="600"
                opacity="0.65"
                x="245"
                y="278"
              >
                9,100 ft
              </text>
              <text
                fill="#414844"
                fontFamily="Inter"
                fontSize="9"
                fontWeight="600"
                opacity="0.65"
                x="135"
                y="218"
              >
                11,250 ft
              </text>
              <text
                fill="#414844"
                fontFamily="Inter"
                fontSize="9"
                fontWeight="700"
                opacity="0.75"
                x="328"
                y="112"
              >
                12,500 ft
              </text>
              <path
                d="M-10,340 Q 60,310 130,330 T 260,290 T 410,310"
                fill="none"
                stroke="#1b4332"
                strokeDasharray="4 3"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
              <text
                fill="#1b4332"
                fontFamily="Inter"
                fontSize="8"
                fontWeight="600"
                opacity="0.55"
                x="280"
                y="325"
              >
                TREELINE (10,500 ft)
              </text>
              <path
                d="M 45,410 C 65,370 95,355 120,335 C 145,315 170,300 205,255 C 220,235 200,205 235,175 C 265,148 290,120 318,85"
                fill="none"
                opacity="0.95"
                stroke="#ffffff"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="7"
              />
              <path
                d="M 45,410 C 65,370 95,355 120,335 C 145,315 170,300 205,255 C 220,235 200,205 235,175 C 265,148 290,120 318,85"
                fill="none"
                filter="url(#nav-trail-glow)"
                stroke="#fe932c"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="4.5"
              />
              <path
                d="M 45,410 C 65,370 95,355 120,335 C 145,315 170,300 205,255"
                fill="none"
                stroke="#1b4332"
                strokeDasharray="2 3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
              />
              {chips.evac && (
                <>
                  <path
                    d="M 205,255 C 255,270 310,295 375,320"
                    fill="none"
                    opacity="0.8"
                    stroke="#ba1a1a"
                    strokeDasharray="3 3"
                    strokeWidth="2.2"
                  />
                  <text
                    fill="#ba1a1a"
                    fontFamily="Inter"
                    fontSize="8"
                    fontWeight="700"
                    x="300"
                    y="300"
                  >
                    EVAC: JEEP TRAIL
                  </text>
                </>
              )}
              <g filter="url(#marker-shadow)" transform="translate(45, 410)">
                <circle fill="#1b4332" r="7" />
                <circle fill="#ffffff" r="3" />
              </g>
              {chips.water && (
                <g filter="url(#marker-shadow)" transform="translate(120, 335)">
                  <circle fill="#ffffff" r="9" />
                  <circle fill="#0284c7" r="7.5" />
                  <path
                    d="M0 -3.5 C1.5 -1.5 2.5 0 2.5 1.5 A2.5 2.5 0 0 1 -2.5 1.5 C-2.5 0 -1.5 -1.5 0 -3.5 Z"
                    fill="#ffffff"
                  />
                </g>
              )}
              {chips.camps && (
                <g filter="url(#marker-shadow)" transform="translate(205, 255)">
                  <circle fill="#ffffff" r="11" />
                  <circle fill="#1b4332" r="9.5" />
                  <path
                    d="M-4.5 4 L0 -4 L4.5 4 Z M-2 4 L0 -1 L2 4"
                    fill="none"
                    stroke="#ffffff"
                    strokeLinejoin="round"
                    strokeWidth="1.2"
                  />
                </g>
              )}
              <g transform="translate(205, 255)">
                <path
                  d="M 0,0 L -14,-34 A 36 36 0 0 1 14,-34 Z"
                  fill="#0284c7"
                  opacity="0.22"
                />
                <circle fill="#0284c7" opacity="0.25" r="18" />
                <circle fill="#ffffff" r="7" />
                <circle fill="#0284c7" r="5" />
              </g>
              {chips.camps && (
                <g filter="url(#marker-shadow)" transform="translate(235, 175)">
                  <circle fill="#ffffff" r="10" />
                  <circle fill="#1b4332" r="8.5" />
                  <path
                    d="M-4 3.5 L0 -3.5 L4 3.5 Z"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.1"
                  />
                </g>
              )}
              {chips.dhabas && (
                <g filter="url(#marker-shadow)" transform="translate(88, 362)">
                  <circle fill="#ffffff" r="9" />
                  <circle fill="#904d00" r="7.5" />
                  <rect x="-3" y="-2" width="6" height="4" fill="#ffffff" rx="0.8" />
                </g>
              )}
              <g filter="url(#marker-shadow)" transform="translate(318, 85)">
                <circle fill="#ffffff" r="13" />
                <circle fill="#904d00" r="11.5" />
                <path
                  d="M-3 5 L-3 -5 L4 -2 L-3 1"
                  fill="#ffffff"
                  stroke="#ffffff"
                  strokeLinejoin="round"
                  strokeWidth="0.8"
                />
              </g>
            </svg>

            <div className="absolute bottom-16 left-3 bg-surface-container-lowest/95 backdrop-blur-md px-2.5 py-1.5 rounded-lg shadow-md flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
                <span className="font-label-sm text-label-sm text-primary font-bold">
                  You are at Juda Ka Talab
                </span>
              </div>
              <span className="font-body-sm text-[11px] text-on-surface-variant">
                Elev: 9,100 ft • 4.2 km completed
              </span>
            </div>

            <div className="absolute top-8 right-3 bg-surface-container-lowest/95 backdrop-blur-md px-2.5 py-1.5 rounded-lg shadow-md flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-secondary text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                flag
              </span>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm font-bold text-on-surface">
                  Summit Peak
                </span>
                <span className="font-body-sm text-[10px] text-on-surface-variant font-medium">
                  12,500 ft (5.8 km left)
                </span>
              </div>
            </div>

            <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
              <button
                aria-label="Orient to North"
                onClick={() => {
                  setZoom(1);
                  setIs3D(false);
                  showToast("Compass aligned North");
                }}
                className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-on-surface hover:bg-surface-container transition-all"
                type="button"
              >
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <span className="absolute top-0 font-label-sm text-[9px] font-bold text-error">
                    N
                  </span>
                  <span className="material-symbols-outlined text-[20px] text-primary">
                    explore
                  </span>
                </div>
              </button>
              <button
                aria-label="Center on my location"
                onClick={() => {
                  setZoom(1.15);
                  showToast("Centered on Juda Ka Talab GPS lock");
                }}
                className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md flex items-center justify-center text-primary hover:bg-surface-container transition-all"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  my_location
                </span>
              </button>
              <div className="flex flex-col rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md overflow-hidden">
                <button
                  aria-label="Zoom in"
                  onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
                  className="w-10 h-9 flex items-center justify-center text-on-surface hover:bg-surface-container active:bg-surface-container-high transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    add
                  </span>
                </button>
                <button
                  aria-label="Zoom out"
                  onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
                  className="w-10 h-9 flex items-center justify-center text-on-surface hover:bg-surface-container active:bg-surface-container-high transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    remove
                  </span>
                </button>
              </div>
              <button
                aria-label="Toggle 3D View angle"
                onClick={() => setIs3D((v) => !v)}
                className={`w-10 h-10 rounded-full backdrop-blur-md shadow-md flex items-center justify-center transition-all ${
                  is3D
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-lowest/90 text-primary hover:bg-surface-container"
                }`}
                type="button"
              >
                <span className="font-label-sm text-label-sm font-bold">
                  3D
                </span>
              </button>
            </div>

            <div className="absolute bottom-3 left-3 bg-surface-container-lowest/80 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-label-sm text-on-surface-variant flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="w-8 h-[2px] bg-on-surface block" />
                <span>500 m</span>
              </div>
              <span>•</span>
              <span className="flex items-center gap-1 text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed-dim" />
                GPS ±3m
              </span>
            </div>
          </section>

          {/* Interactive Elevation Graph & Live Profile Card */}
          <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-md flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  show_chart
                </span>
                <h3 className="font-title-lg text-title-lg text-on-surface">
                  Elevation Profile
                </h3>
              </div>
              <span className="font-label-sm text-label-sm px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-semibold">
                Live Progress
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 p-2 bg-surface-container-low rounded-lg text-center">
              <div className="flex flex-col">
                <span className="font-label-sm text-[11px] text-on-surface-variant">
                  Net Gain
                </span>
                <span className="font-title-md text-title-md text-primary font-bold">
                  +6,100 ft
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-[11px] text-on-surface-variant">
                  Remaining
                </span>
                <span className="font-title-md text-title-md text-secondary font-bold">
                  +3,400 ft
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-[11px] text-on-surface-variant">
                  Est. to Peak
                </span>
                <span className="font-title-md text-title-md text-on-surface font-bold">
                  3h 45m
                </span>
              </div>
            </div>

            <div className="relative w-full h-32 mt-1">
              <svg
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
                viewBox="0 0 340 100"
              >
                <defs>
                  <linearGradient
                    id="elev-gradient-nav"
                    x1="0%"
                    x2="0%"
                    y1="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fe932c" stopOpacity="0.5" />
                    <stop offset="60%" stopColor="#1b4332" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#1b4332" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient
                    id="elev-passed-nav"
                    x1="0%"
                    x2="0%"
                    y1="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#1b4332" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#1b4332" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
                <line
                  stroke="#c1c8c2"
                  strokeDasharray="2 3"
                  strokeOpacity="0.3"
                  x1="0"
                  x2="340"
                  y1="20"
                  y2="20"
                />
                <line
                  stroke="#c1c8c2"
                  strokeDasharray="2 3"
                  strokeOpacity="0.3"
                  x1="0"
                  x2="340"
                  y1="55"
                  y2="55"
                />
                <line
                  stroke="#c1c8c2"
                  strokeOpacity="0.3"
                  x1="0"
                  x2="340"
                  y1="88"
                  y2="88"
                />
                <text fill="#717973" fontFamily="Inter" fontSize="8" x="2" y="17">
                  12.5k ft
                </text>
                <text fill="#717973" fontFamily="Inter" fontSize="8" x="2" y="52">
                  9.5k ft
                </text>
                <text fill="#717973" fontFamily="Inter" fontSize="8" x="2" y="85">
                  6.4k ft
                </text>
                <path
                  d="M 0,90 C 40,88 65,75 120,54 C 150,42 190,36 240,24 C 280,15 315,10 338,8 L 338,98 L 0,98 Z"
                  fill="url(#elev-gradient-nav)"
                />
                <path
                  d="M 0,90 C 40,88 65,75 120,54 L 120,98 L 0,98 Z"
                  fill="url(#elev-passed-nav)"
                />
                <path
                  d="M 0,90 C 40,88 65,75 120,54 C 150,42 190,36 240,24 C 280,15 315,10 338,8"
                  fill="none"
                  stroke="#fe932c"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
                <path
                  d="M 0,90 C 40,88 65,75 120,54"
                  fill="none"
                  stroke="#1b4332"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
                <circle cx="2" cy="90" fill="#1b4332" r="3.5" />
                <circle
                  cx="120"
                  cy="54"
                  fill="#0284c7"
                  r="5"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle
                  cx="240"
                  cy="24"
                  fill="#1b4332"
                  r="3.5"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <circle
                  cx="336"
                  cy="8"
                  fill="#904d00"
                  r="4"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <line
                  stroke="#0284c7"
                  strokeDasharray="2 2"
                  strokeWidth="1"
                  x1="120"
                  x2="120"
                  y1="10"
                  y2="95"
                />
              </svg>
            </div>

            <div className="flex justify-between items-center text-[10px] font-label-sm text-on-surface-variant pt-1 px-1">
              <div className="flex flex-col">
                <span className="font-bold text-on-surface">Sankri Base</span>
                <span>0 km • 6,400 ft</span>
              </div>
              <div className="flex flex-col text-center">
                <span className="font-bold text-primary">
                  Juda Ka Talab (Now)
                </span>
                <span>4.2 km • 9,100 ft</span>
              </div>
              <div className="flex flex-col text-center">
                <span className="font-bold text-on-surface">Basecamp</span>
                <span>7.1 km • 11.2k ft</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="font-bold text-secondary">Summit</span>
                <span>10.2 km • 12.5k ft</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-space-sm pt-2">
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[18px] text-on-primary-fixed-variant"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    water_drop
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-sm text-label-sm font-semibold text-on-surface truncate">
                    Next Water Source
                  </span>
                  <span className="font-body-sm text-[11px] text-on-surface-variant">
                    1.8 km ahead (Spring)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-container">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[18px] text-on-primary-fixed-variant"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    camping
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-sm text-label-sm font-semibold text-on-surface truncate">
                    Next Shelter / Camp
                  </span>
                  <span className="font-body-sm text-[11px] text-on-surface-variant">
                    2.9 km (Kedarkantha BC)
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-secondary-fixed/50 rounded-xl p-space-md flex items-start gap-space-sm">
            <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-on-secondary-container">
              <span className="material-symbols-outlined text-[18px]">
                ac_unit
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm font-bold text-on-secondary-container">
                Summit Snow Ridge Advisory
              </span>
              <p className="font-body-sm text-[12px] text-on-secondary-fixed-variant mt-0.5">
                Hard-packed snow between Basecamp and Summit ridge. Microspikes
                and trekking poles strongly advised past 11,000 ft. High winds
                after 1:00 PM.
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-space-xs pt-1">
            <Link
              href="/treks/kedarkantha/itinerary"
              className="w-full h-14 bg-primary text-on-primary rounded-xl flex items-center justify-center gap-space-sm shadow-md active:scale-[0.99] transition-all hover:bg-primary-container"
            >
              <span className="material-symbols-outlined text-[24px]">
                navigation
              </span>
              <span className="font-title-md text-title-md font-semibold tracking-wide">
                Start Trail Navigation
              </span>
            </Link>
            <div className="grid grid-cols-2 gap-space-sm pt-1">
              <Link
                href="/maps/download-layers"
                className="h-11 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg flex items-center justify-center gap-1.5 shadow-sm hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  download_for_offline
                </span>
                <span>Download GPX</span>
              </Link>
              <Link
                href="/safety/sos"
                className="h-11 rounded-lg bg-error-container text-on-error-container font-label-lg text-label-lg flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90 transition-opacity"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  sos
                </span>
                <span>Trail SOS / Evac</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <BottomNav activeTab="explore" />
    </>
  );
}
