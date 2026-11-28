"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TREK_CATALOG, sampleData } from "@/data";
import TrailMap from "@/components/TrailMap";
import { useAppState } from "@/context/AppStateContext";

type TrekKey = keyof typeof sampleData.maps.treks;

export default function IndiaTopoMapCanvas({
  showTrailGuideExtras = false,
}: {
  showTrailGuideExtras?: boolean;
}) {
  const { treks, curatedList } = sampleData.maps;
  const trekEntries = Object.values(treks);
  const { isTrekBookmarked, toggleTrekBookmark } = useAppState();

  const [activeId, setActiveId] = useState<TrekKey>("kedarkantha");
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [layerMode, setLayerMode] = useState<"topo" | "sat" | "relief">("topo");
  const [zoom, setZoom] = useState(1);
  const [useLiveMap, setUseLiveMap] = useState(true);
  const [showStreams, setShowStreams] = useState(true);
  const [showCamps, setShowCamps] = useState(false);

  const activeTrek = treks[activeId] ?? treks.kedarkantha;
  const bookmarked = isTrekBookmarked(activeTrek.id);

  const visibleCatalogTreks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TREK_CATALOG.filter((t) => {
      const matchesQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.region.toLowerCase().includes(q) ||
        t.state.toLowerCase().includes(q);
      if (!matchesQ) return false;
      if (filter === "all") return true;
      if (filter === "high-alt") return t.highAlt;
      return t.regionFilter === filter;
    });
  }, [searchQuery, filter]);

  const isPinVisible = (t: (typeof trekEntries)[number]) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.region.toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (filter === "all") return true;
    if (filter === "high-alt") return t.highAlt;
    return t.regionFilter === filter;
  };

  const regionFilters = [
    { id: "all", label: "All Treks (9)" },
    { id: "himalayas", label: "Himalayas" },
    { id: "western-ghats", label: "Western Ghats" },
    { id: "east", label: "Sikkim & East" },
    { id: "high-alt", label: "High Altitude (>14k ft)" },
  ];

  const layerModes = [
    { id: "topo" as const, label: "Topo", status: "Survey of India Topo Grid" },
    { id: "sat" as const, label: "Satellite", status: "Satellite Mode Active" },
    { id: "relief" as const, label: "Terrain", status: "Terrain Mode Active" },
  ];

  const activeModeObj =
    layerModes.find((m) => m.id === layerMode) ?? layerModes[0];

  return (
    <div className="flex flex-col w-full pb-8 select-none">
      {/* Top Search & Quick Filters Header */}
      <div className="flex flex-col gap-space-sm pt-space-xs mb-space-sm">
        <div className="relative w-full shadow-sm rounded-xl bg-surface-container-lowest">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
            <span className="material-symbols-outlined text-[20px]">
              search
            </span>
          </div>
          <input
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-transparent font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none border-0 focus:ring-0"
            placeholder="Search trek name, pass, or peak..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button
              aria-label="Clear filter"
              onClick={() => setSearchQuery("")}
              className="w-6 h-6 flex items-center justify-center rounded-full text-outline hover:text-on-surface hover:bg-surface-container transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]">tune</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-space-xs overflow-x-auto no-scrollbar py-0.5">
          {regionFilters.map((rf) => (
            <button
              key={rf.id}
              type="button"
              onClick={() => setFilter(rf.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-label-md text-label-md transition-all duration-200 ${
                filter === rf.id
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {rf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Topo Vector Map Sandbox / Live MapCN */}
      <div className="relative w-full rounded-2xl bg-surface-container-low shadow-sm overflow-hidden min-h-[380px] h-[477px] flex flex-col justify-between">
        {useLiveMap ? (
          <div className="absolute inset-0 z-0">
            <TrailMap
              activeTrekId={activeId}
              onSelectTrek={(id) => {
                if (id in treks) setActiveId(id as TrekKey);
              }}
              treks={visibleCatalogTreks}
              layerMode={layerMode}
              heightClass="h-[477px] rounded-2xl"
              showControls={false}
              showRoute={true}
              initialZoom={5}
            />
          </div>
        ) : (
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <svg
              className="w-full h-full text-surface-dim"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  height="28"
                  id="topo-grid"
                  patternUnits="userSpaceOnUse"
                  width="28"
                >
                  <path
                    d="M 28 0 L 0 0 0 28"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="1 3"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect fill="url(#topo-grid)" height="100%" width="100%" />
            </svg>
          </div>
        )}

        {/* Map Top Floating Status & Layer Switcher */}
        <div className="relative z-20 p-space-sm flex items-center justify-between gap-space-xs pointer-events-none">
          <button
            type="button"
            onClick={() => setUseLiveMap((v) => !v)}
            className="pointer-events-auto flex items-center gap-1.5 bg-surface-container-lowest/90 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm hover:bg-surface-container-lowest transition-colors"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            <span className="font-label-sm text-label-sm text-on-surface font-semibold">
              {useLiveMap ? `Live • ${activeModeObj.label}` : activeModeObj.status}
            </span>
          </button>
          <div className="pointer-events-auto flex items-center bg-surface-container-lowest/95 backdrop-blur-md p-0.5 rounded-xl shadow-sm">
            {layerModes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setLayerMode(m.id)}
                className={`px-2.5 py-1 rounded-lg font-label-sm text-label-sm transition-all ${
                  layerMode === m.id
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {showTrailGuideExtras && (
          <div className="relative z-20 px-space-sm pb-1 pointer-events-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setShowStreams((v) => !v)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label-sm backdrop-blur-md font-semibold border shadow-sm shrink-0 active:scale-95 transition-colors ${
                showStreams
                  ? "bg-primary text-on-primary border-transparent"
                  : "bg-surface-container-lowest/90 text-primary border-primary/20"
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">
                water_drop
              </span>{" "}
              Water Streams
            </button>
            <button
              type="button"
              onClick={() => setShowCamps((v) => !v)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label-sm backdrop-blur-md font-semibold shadow-sm shrink-0 transition-colors ${
                showCamps
                  ? "bg-secondary text-on-secondary"
                  : "bg-surface-container-lowest/90 text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">
                camping
              </span>{" "}
              Camps &amp; Dhabas
            </button>
            <Link
              href="/treks/kedarkantha/permits"
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label-sm bg-surface-container-lowest/90 backdrop-blur-md text-on-surface-variant font-semibold shadow-sm shrink-0 hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[14px] text-tertiary-container">
                shield_person
              </span>{" "}
              Permits (Forest/ITBP)
            </Link>
            <Link
              href="/maps/download-layers"
              className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label-sm bg-primary/10 backdrop-blur-md text-primary font-semibold shadow-sm shrink-0"
            >
              <span className="material-symbols-outlined text-[14px] text-primary">
                cloud_download
              </span>{" "}
              Cached: 42MB
            </Link>
          </div>
        )}

        {/* Floating Zoom & Compass Controls */}
        <div className="absolute right-3 top-16 z-20 flex flex-col gap-1.5 pointer-events-auto">
          <div className="bg-surface-container-lowest/95 backdrop-blur-md rounded-xl shadow-md p-1 flex flex-col gap-1">
            <button
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container text-on-surface transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
            <div className="w-full h-px bg-surface-variant" />
            <button
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container text-on-surface transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                remove
              </span>
            </button>
          </div>
          <button
            aria-label="Locate me"
            onClick={() => {
              setZoom(1);
              setActiveId("kedarkantha");
            }}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-md text-primary hover:bg-surface-container transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">
              near_me
            </span>
          </button>
          <div className="w-10 h-10 flex flex-col items-center justify-center rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-md text-on-surface">
            <span className="font-label-sm text-[9px] font-bold text-secondary">
              N
            </span>
            <span className="material-symbols-outlined text-[16px] text-primary -mt-1">
              navigation
            </span>
          </div>
        </div>

        {/* Interactive Topographic SVG India Canvas (Offline Fallback Mode) */}
        {!useLiveMap ? (
        <div className="relative w-full h-full flex-1 flex items-center justify-center overflow-hidden">
          <svg
            className="w-full h-full max-w-[440px] drop-shadow-sm select-none transition-transform duration-200 ease-out"
            style={{
              transform: `scale(${zoom})`,
              filter:
                layerMode === "sat"
                  ? "contrast(1.1) brightness(0.94)"
                  : layerMode === "relief"
                  ? "saturate(1.2)"
                  : "none",
            }}
            viewBox="0 0 540 620"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="himalaya-gradient"
                x1="0%"
                x2="100%"
                y1="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1b4332" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#3f6653" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient
                id="ghats-gradient"
                x1="0%"
                x2="100%"
                y1="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1b4332" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#86af99" stopOpacity="0.08" />
              </linearGradient>
              <filter height="140%" id="trail-glow" width="140%" x="-20%" y="-20%">
                <feGaussianBlur result="blur" stdDeviation="2.5" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <path
              d="M 235 38 C 255 35, 290 55, 305 75 C 320 95, 310 115, 335 125 C 365 140, 395 130, 425 155 C 455 178, 470 210, 495 220 C 485 245, 450 255, 430 250 C 410 245, 400 270, 375 285 C 350 300, 345 330, 320 375 C 300 410, 275 450, 255 510 C 245 540, 238 580, 232 590 C 220 580, 210 520, 190 470 C 170 420, 155 370, 150 320 C 145 280, 130 250, 115 240 C 90 230, 95 200, 125 185 C 150 170, 175 140, 185 110 C 195 80, 215 45, 235 38 Z"
              fill="#efeeeb"
              stroke="#c1c8c2"
              strokeLinejoin="round"
              strokeWidth="1.2"
            />
            <path
              d="M 185 105 Q 260 70 335 120 T 435 160"
              fill="none"
              opacity="0.15"
              stroke="#1b4332"
              strokeLinecap="round"
              strokeWidth="8"
            />
            <path
              d="M 195 115 C 240 90, 295 90, 345 130 C 375 150, 410 160, 440 170"
              fill="none"
              opacity="0.35"
              stroke="#1b4332"
              strokeLinecap="round"
              strokeWidth="3.5"
            />
            <path
              d="M 160 275 C 165 330, 180 395, 205 460 C 220 495, 235 535, 240 565"
              fill="none"
              opacity="0.16"
              stroke="#1b4332"
              strokeLinecap="round"
              strokeWidth="6"
            />
            <path
              d="M 162 285 Q 175 375 210 465 T 238 555"
              fill="none"
              opacity="0.35"
              stroke="#274e3d"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <ellipse
              cx="385"
              cy="180"
              fill="url(#himalaya-gradient)"
              rx="35"
              ry="18"
            />
            <ellipse
              cx="270"
              cy="100"
              fill="url(#himalaya-gradient)"
              rx="42"
              ry="24"
            />
            <ellipse
              cx="185"
              cy="380"
              fill="url(#ghats-gradient)"
              rx="20"
              ry="60"
            />
            <text
              className="fill-outline font-label-sm text-[9px] tracking-widest uppercase font-semibold"
              x="215"
              y="80"
            >
              Pir Panjal / Ladakh
            </text>
            <text
              className="fill-outline font-label-sm text-[8px] tracking-wider uppercase font-semibold"
              x="280"
              y="115"
            >
              Garhwal Himalayas
            </text>
            <text
              className="fill-outline font-label-sm text-[8px] tracking-widest uppercase font-semibold"
              x="375"
              y="165"
            >
              Kanchenjunga
            </text>
            <text
              className="fill-outline font-label-sm text-[9px] tracking-wider uppercase font-semibold"
              transform="rotate(-78 110,380)"
              x="110"
              y="380"
            >
              Western Ghats
            </text>

            {/* Dynamic Active Trail Route Overlay */}
            <g>
              <path
                d={activeTrek.pathD}
                fill="none"
                filter="url(#trail-glow)"
                stroke="#fe932c"
                strokeDasharray="4 2"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <g
                transform={`translate(${activeTrek.wp1.x}, ${activeTrek.wp1.y})`}
              >
                <circle
                  fill="#ffffff"
                  r="4"
                  stroke="#1b4332"
                  strokeWidth="2"
                />
                <circle fill="#1b4332" r="1.5" />
              </g>
              <g
                transform={`translate(${activeTrek.wp2.x}, ${activeTrek.wp2.y})`}
              >
                <circle
                  fill="#ffffff"
                  r="3.5"
                  stroke="#fe932c"
                  strokeWidth="2"
                />
                <circle fill="#fe932c" r="1.2" />
              </g>
              <g
                transform={`translate(${activeTrek.wp3.x}, ${activeTrek.wp3.y})`}
              >
                <polygon fill="#ba1a1a" points="0,-7 5,3 -5,3" />
                <circle cy="-1" fill="#ffffff" r="1" />
              </g>
            </g>

            {/* Trek Pins */}
            <g>
              {trekEntries.map((t) => {
                if (!isPinVisible(t)) return null;
                const isActive = activeId === t.id;
                return (
                  <g
                    key={t.id}
                    onClick={() => setActiveId(t.id as TrekKey)}
                    className="trek-pin-node cursor-pointer group"
                    transform={`translate(${t.pinPos.x}, ${t.pinPos.y})`}
                  >
                    {isActive && (
                      <circle
                        className="fill-secondary-container/30 animate-ping"
                        r="14"
                      />
                    )}
                    <circle
                      className="fill-primary-fixed-dim/40 group-hover:scale-125 transition-transform"
                      r="11"
                    />
                    <circle
                      className={`pin-dot ${t.pinColor} stroke-surface ${
                        isActive ? "stroke-[2.5] shadow-md" : "stroke-2 shadow-sm"
                      }`}
                      r={isActive ? 8 : 6}
                    />
                    <text
                      className={`${
                        isActive
                          ? "fill-primary text-[10px] font-extrabold tracking-tight"
                          : "fill-on-surface text-[9px] font-bold"
                      } font-label-sm`}
                      x={isActive ? 11 : 9}
                      y={isActive ? 4 : 3}
                    >
                      {t.pinLabel}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
        ) : (
          <div className="flex-1 pointer-events-none" />
        )}

        {/* Map Legend Bar */}
        <div className="relative z-10 px-space-sm py-2 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <span className="font-label-sm text-[10px] text-on-surface-variant">
                Easy/Mod
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary-container" />
              <span className="font-label-sm text-[10px] text-on-surface-variant">
                Moderate
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-error" />
              <span className="font-label-sm text-[10px] text-on-surface-variant">
                Challenging
              </span>
            </div>
          </div>
          <span className="font-label-sm text-[10px] text-primary font-semibold flex items-center gap-0.5">
            <span className="material-symbols-outlined text-[13px]">
              touch_app
            </span>{" "}
            Tap pin to inspect
          </span>
        </div>
      </div>

      {/* Bottom Dynamic Trail Detail Sheet */}
      <div
        className="mt-space-md flex flex-col gap-space-sm bg-surface-container-lowest rounded-2xl p-space-md shadow-md transition-all duration-300"
        id="trek-detail-card"
      >
        <div className="flex items-start justify-between gap-space-sm">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider font-semibold">
                {activeTrek.region}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full font-label-sm text-[10px] ${activeTrek.diffClass}`}
              >
                {activeTrek.difficulty}
              </span>
            </div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface tracking-tight truncate">
              {activeTrek.title}
            </h2>
          </div>
          <button
            aria-label="Bookmark trail"
            onClick={() => toggleTrekBookmark(activeTrek.id, activeTrek.title)}
            className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-xl transition-colors ${
              bookmarked
                ? "bg-primary-fixed text-primary"
                : "bg-surface-container text-on-surface-variant hover:text-primary"
            }`}
            type="button"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={
                bookmarked
                  ? { fontVariationSettings: "'FILL' 1" }
                  : undefined
              }
            >
              bookmark
            </span>
          </button>
        </div>

        {showTrailGuideExtras && (
          <div className="mt-space-xs flex items-center justify-between gap-2 p-2.5 rounded-xl bg-secondary-fixed/50 border border-secondary/20 shadow-sm">
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-secondary shrink-0 text-[18px]">
                warning
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label-sm text-[11px] font-bold text-on-secondary-fixed">
                  Trail Advisory • Rohtang &amp; Hampta Pass
                </span>
                <span className="font-body-sm text-[11px] text-on-surface-variant truncate">
                  Active snowfall advisory above 11,500 ft (BRO clearing in
                  progress)
                </span>
              </div>
            </div>
            <Link
              href="/safety/sos"
              className="px-2 py-1 rounded-lg bg-surface-container-lowest font-label-sm text-[10px] font-bold text-secondary shrink-0 shadow-sm"
            >
              Details
            </Link>
          </div>
        )}

        <div className="grid grid-cols-3 gap-2 py-1">
          <div className="bg-surface-container-low rounded-xl p-2.5 flex flex-col">
            <span className="font-label-sm text-[11px] text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-primary">
                straighten
              </span>{" "}
              Dist.
            </span>
            <span className="font-title-md text-title-md text-on-surface font-bold mt-0.5">
              {activeTrek.distance}
            </span>
            <span className="font-label-sm text-[10px] text-outline">
              Roundtrip
            </span>
          </div>
          <div className="bg-surface-container-low rounded-xl p-2.5 flex flex-col">
            <span className="font-label-sm text-[11px] text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-secondary">
                altitude
              </span>{" "}
              Peak
            </span>
            <span className="font-title-md text-title-md text-on-surface font-bold mt-0.5">
              {activeTrek.elevation}
            </span>
            <span className="font-label-sm text-[10px] text-outline">
              {activeTrek.gain}
            </span>
          </div>
          <div className="bg-surface-container-low rounded-xl p-2.5 flex flex-col">
            <span className="font-label-sm text-[11px] text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-primary-container">
                timer
              </span>{" "}
              Time
            </span>
            <span className="font-title-md text-title-md text-on-surface font-bold mt-0.5">
              {activeTrek.days}
            </span>
            <span className="font-label-sm text-[10px] text-outline">
              Winter / Spring
            </span>
          </div>
        </div>

        {showTrailGuideExtras && (
          <>
            <div className="bg-surface-container-low rounded-xl p-3 flex flex-col gap-2 border border-outline-variant/30">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    ac_unit
                  </span>{" "}
                  Live Mountain Weather &amp; Conditions
                </span>
                <span className="font-label-sm text-[10px] text-primary font-bold px-1.5 py-0.5 rounded bg-primary-fixed">
                  IMD High Alt Sync
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-left">
                <div className="bg-surface-container-lowest p-2 rounded-lg flex flex-col gap-0.5">
                  <span className="font-label-sm text-[10px] text-outline uppercase font-semibold">
                    Base (Sankri, 6.4k ft)
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-bold flex items-center gap-1">
                    8°C{" "}
                    <span className="font-label-sm text-[11px] text-secondary font-normal">
                      Sunny
                    </span>
                  </span>
                  <span className="font-body-sm text-[10px] text-on-surface-variant">
                    Gentle breeze • Dry track
                  </span>
                </div>
                <div className="bg-surface-container-lowest p-2 rounded-lg flex flex-col gap-0.5">
                  <span className="font-label-sm text-[10px] text-outline uppercase font-semibold">
                    Summit (12,500 ft)
                  </span>
                  <span className="font-title-md text-title-md text-error font-bold flex items-center gap-1">
                    -4°C{" "}
                    <span className="font-label-sm text-[11px] text-error font-normal">
                      Wind 28 km/h
                    </span>
                  </span>
                  <span className="font-body-sm text-[10px] text-error">
                    Snow line: Juda Ka Talab+
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-outline-variant/30 text-on-surface-variant text-[11px] font-label-sm">
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-secondary">
                    sunny
                  </span>
                  <span>
                    UV Index: <strong className="text-on-surface">8 (High)</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-outline">
                    wb_twilight
                  </span>
                  <span>
                    Sunset: <strong className="text-on-surface">17:42 IST</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px] text-primary">
                    snowing
                  </span>
                  <span>
                    Crampons:{" "}
                    <strong className="text-primary">Required</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-3 flex flex-col gap-2">
              <span className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-primary-container">
                  domain_verification
                </span>{" "}
                Trail Amenities &amp; Facilities Breakdown
              </span>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-start gap-2.5 p-2 rounded-lg bg-surface-container-low">
                  <span className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">
                    fact_check
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-[11px] font-bold text-on-surface">
                      Forest Checkpost &amp; Fees
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      Govind Pashu Vihar NP Post: ₹150 Indian / ₹600 Foreigner +
                      ₹50/day tent tariff.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2 rounded-lg bg-surface-container-low">
                  <span className="material-symbols-outlined text-outline text-[18px] mt-0.5 shrink-0">
                    signal_cellular_alt_1_bar
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-[11px] font-bold text-on-surface">
                      Cellular Connectivity
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      Jio &amp; Airtel 4G steady at Sankri village. Zero
                      cellular signal past Juda Ka Talab base.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Active Trail Waypoint Path Preview */}
        <div className="bg-surface-container-low rounded-xl p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary-container">
                route
              </span>
              Topographic Waypoints
            </span>
            <span className="font-label-sm text-[11px] text-on-surface-variant">
              Live Route
            </span>
          </div>
          <div className="flex items-center justify-between text-left relative pt-1">
            <div className="absolute left-3 right-3 top-3.5 h-[2px] bg-outline-variant -z-0" />
            <div className="flex flex-col items-center text-center relative z-10 w-1/3">
              <span className="w-5 h-5 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-[10px] font-bold">
                1
              </span>
              <span className="font-label-sm text-[11px] font-semibold text-on-surface mt-1 truncate max-w-full">
                {activeTrek.w1}
              </span>
              <span className="font-body-sm text-[10px] text-outline">
                {activeTrek.w1Alt}
              </span>
            </div>
            <div className="flex flex-col items-center text-center relative z-10 w-1/3">
              <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary flex items-center justify-center font-label-sm text-[10px] font-bold">
                2
              </span>
              <span className="font-label-sm text-[11px] font-semibold text-on-surface mt-1 truncate max-w-full">
                {activeTrek.w2}
              </span>
              <span className="font-body-sm text-[10px] text-outline">
                {activeTrek.w2Alt}
              </span>
            </div>
            <div className="flex flex-col items-center text-center relative z-10 w-1/3">
              <span className="w-5 h-5 rounded-full bg-error text-on-error flex items-center justify-center font-label-sm text-[10px] font-bold">
                3
              </span>
              <span className="font-label-sm text-[11px] font-semibold text-on-surface mt-1 truncate max-w-full">
                {activeTrek.w3}
              </span>
              <span className="font-body-sm text-[10px] text-outline">
                {activeTrek.w3Alt}
              </span>
            </div>
          </div>
        </div>

        {/* Elevation Sparkline Visualization */}
        <div className="flex flex-col gap-1.5 pt-1">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-on-surface font-semibold">
              Ascent Profile
            </span>
            <span className="font-label-sm text-[11px] text-primary font-bold">
              {activeTrek.peakGain}
            </span>
          </div>
          <div className="w-full h-14 bg-surface-container-low rounded-xl px-2.5 py-1.5 flex items-end">
            <svg
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
              viewBox="0 0 300 48"
            >
              <defs>
                <linearGradient
                  id="elevation-fill-grad"
                  x1="0"
                  x2="0"
                  y1="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#1b4332" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#1b4332" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d={activeTrek.sparkAreaD}
                fill="url(#elevation-fill-grad)"
              />
              <path
                d={activeTrek.sparkLineD}
                fill="none"
                stroke="#1b4332"
                strokeLinecap="round"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex items-center gap-space-xs pt-1">
          <Link
            href="/maps/download-layers"
            className="flex-1 py-3 px-space-sm bg-primary text-on-primary rounded-xl font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
          >
            <span className="material-symbols-outlined text-[18px]">
              download_for_offline
            </span>
            <span>Download Offline GPX</span>
          </Link>
          <Link
            href="/maps/navigation"
            className="py-3 px-3.5 bg-surface-container text-primary rounded-xl font-label-lg text-label-lg flex items-center justify-center hover:bg-surface-container-high active:scale-[0.99] transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">
              explore
            </span>
          </Link>
        </div>
      </div>

      {showTrailGuideExtras && (
        <div className="mt-space-md flex flex-col gap-space-sm">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">
                Indian Trail Utilities
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Safety, Permits &amp; Helplines
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded-full font-label-sm text-[10px] bg-primary-fixed text-on-primary-fixed-variant font-bold">
              Official Sync
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5">
            <div className="p-3.5 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    verified_user
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title-md text-[14px] font-bold text-on-surface">
                      Mandatory Forest Clearances
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      Uttarakhand Forest Dept e-Pass &amp; Medical Decl.
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-label-sm text-[11px] font-bold">
                  Verified
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/treks/kedarkantha/permits"
                  className="flex-1 py-2 px-3 rounded-lg bg-surface-container text-primary font-label-sm text-[11px] font-semibold flex items-center justify-center gap-1.5 hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    file_download
                  </span>{" "}
                  Download Permit PDF
                </Link>
                <Link
                  href="/treks/kedarkantha/permits"
                  className="py-2 px-3 rounded-lg bg-surface-container text-on-surface font-label-sm text-[11px] font-semibold hover:bg-surface-container-high transition-colors"
                >
                  Check Rules
                </Link>
              </div>
            </div>
            <div className="p-3.5 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-error text-[20px]">
                    sos
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title-md text-[14px] font-bold text-on-surface">
                      Emergency Helplines &amp; SDRF
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant">
                      Himalayan Search &amp; Rescue / Base Dispatch
                    </span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  className="p-2 rounded-lg bg-error-container/30 border border-error/20 flex flex-col gap-0.5"
                  href="tel:1070"
                >
                  <span className="font-label-sm text-[10px] text-error font-bold uppercase">
                    Uttarakhand SDRF
                  </span>
                  <span className="font-title-md text-[13px] font-bold text-on-surface flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-error">
                      call
                    </span>{" "}
                    1070 / 112
                  </span>
                  <span className="font-body-sm text-[9px] text-on-surface-variant">
                    24x7 State Disaster Force
                  </span>
                </a>
                <a
                  className="p-2 rounded-lg bg-surface-container-low flex flex-col gap-0.5"
                  href="tel:+911352740408"
                >
                  <span className="font-label-sm text-[10px] text-secondary font-bold uppercase">
                    Sankri Forest Outpost
                  </span>
                  <span className="font-title-md text-[13px] font-bold text-on-surface flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-secondary">
                      call
                    </span>{" "}
                    +91 135-2740408
                  </span>
                  <span className="font-body-sm text-[9px] text-on-surface-variant">
                    Govind Park Range Office
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Curated Indian Trails List */}
      <div className="mt-space-lg flex flex-col gap-space-sm">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">
              Trek Dossiers
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Curated Indian Trails
            </h3>
          </div>
          <Link
            href="/explore/discover"
            className="font-label-sm text-label-sm text-primary font-semibold hover:underline"
          >
            View All (24)
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-space-sm">
          {curatedList.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id as TrekKey)}
              className="trek-list-item flex items-center gap-space-sm p-space-sm bg-surface-container-lowest rounded-xl shadow-sm cursor-pointer hover:bg-surface-container-low transition-colors text-left"
            >
              <div className="w-16 h-16 rounded-lg bg-surface-variant relative overflow-hidden shrink-0">
                <img
                  alt={item.title}
                  className="w-full h-full object-cover"
                  src={item.imageUrl}
                />
                <span className="absolute bottom-1 right-1 px-1 rounded bg-surface/90 font-label-sm text-[9px] font-bold text-on-surface">
                  {item.altBadge}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-label-sm text-[10px] text-secondary font-semibold uppercase">
                    {item.tag}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-outline" />
                  <span className="font-label-sm text-[10px] text-on-surface-variant">
                    {item.difficulty}
                  </span>
                </div>
                <h4 className="font-title-md text-title-md text-on-surface font-semibold truncate">
                  {item.title}
                </h4>
                <span className="font-body-sm text-body-sm text-outline truncate block">
                  {item.subtitle}
                </span>
              </div>
              <span className="material-symbols-outlined text-outline text-[20px] shrink-0">
                chevron_right
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
