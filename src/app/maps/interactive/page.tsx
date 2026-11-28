"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import TrailMap from "@/components/TrailMap";
import { TREK_CATALOG, sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

type MapTrekId = keyof typeof sampleData.maps.treks;

export default function InteractiveMapFullscreenPage() {
  const { treks } = sampleData.maps;
  const { isTrekBookmarked, toggleTrekBookmark } = useAppState();
  const [activeId, setActiveId] = useState<MapTrekId>("kedarkantha");
  const [mapMode, setMapMode] = useState<"normal" | "satellite" | "terrain">(
    "normal"
  );
  const [activeLayers, setActiveLayers] = useState<Record<string, boolean>>({
    streams: true,
    camps: false,
    checkposts: false,
    passes: false,
  });
  const [zoom, setZoom] = useState(1);
  const [is3D, setIs3D] = useState(false);
  const [useLiveMap, setUseLiveMap] = useState(true);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const param = new URLSearchParams(window.location.search).get("trek");
    if (param && param in treks) {
      setActiveId(param as MapTrekId);
    }
  }, [treks]);

  const current = treks[activeId] ?? treks.kedarkantha;
  const bookmarked = isTrekBookmarked(current.id);

  const filteredCatalog = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return TREK_CATALOG;
    return TREK_CATALOG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.region.toLowerCase().includes(q) ||
        t.state.toLowerCase().includes(q)
    );
  }, [searchText]);

  const pins = [
    { id: "chadar", label: "Chadar · 11k", x: 215, y: 72, color: "fill-error", badgeW: 48 },
    { id: "hampta", label: "Hampta · 14k", x: 245, y: 112, color: "fill-secondary-container", badgeW: 54 },
    { id: "kedarkantha", label: "Kedarkantha · 12.5k", x: 270, y: 130, color: "fill-primary-container", badgeW: 70 },
    { id: "roopkund", label: "VoF Valley · 12k", x: 294, y: 140, color: "fill-primary-container", badgeW: 60 },
    { id: "goechala", label: "Goechala · 16k", x: 395, y: 185, color: "fill-error", badgeW: 58 },
    { id: "sandakphu", label: "Sandakphu", x: 378, y: 202, color: "fill-primary-container", badgeW: 0 },
    { id: "rajmachi", label: "Rajmachi", x: 162, y: 342, color: "fill-primary-container", badgeW: 0 },
    { id: "kudremukh", label: "Kudremukh · 6.2k", x: 188, y: 452, color: "fill-secondary-container", badgeW: 62 },
  ];

  const layerChips = [
    { id: "streams", label: "Water Streams", icon: "water_drop", iconColor: "" },
    { id: "camps", label: "Campsites & Dhabas", icon: "camping", iconColor: "text-secondary" },
    { id: "checkposts", label: "Forest Checkposts", icon: "verified_user", iconColor: "text-primary" },
    { id: "passes", label: "Mountain Passes", icon: "landscape", iconColor: "text-error" },
  ];

  const toggleLayer = (id: string) =>
    setActiveLayers((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col relative select-none">
      <Header title="Topographic Maps" variant="brand" compact={true} />

      <main className="relative w-full h-full flex-1 overflow-hidden bg-[#e8eae6]">
        {useLiveMap ? (
          <div className="absolute inset-0 w-full h-full">
            <TrailMap
              activeTrekId={activeId}
              onSelectTrek={(id) => {
                if (id in treks) setActiveId(id as MapTrekId);
              }}
              treks={filteredCatalog}
              layerMode={
                mapMode === "satellite"
                  ? "sat"
                  : mapMode === "terrain"
                  ? "relief"
                  : "topo"
              }
              is3D={is3D}
              heightClass="h-full rounded-none"
              showControls={false}
              showRoute={true}
              initialZoom={6}
            />
          </div>
        ) : (
        <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing">
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <svg
              className="w-full h-full text-[#c8cec9]"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  height="32"
                  id="full-topo-grid"
                  patternUnits="userSpaceOnUse"
                  width="32"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="1 3"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect fill="url(#full-topo-grid)" height="100%" width="100%" />
            </svg>
          </div>

          <svg
            className="w-full h-full max-w-[560px] drop-shadow-md select-none transition-transform duration-300"
            style={{
              transform: is3D
                ? `perspective(600px) rotateX(25deg) scale(${zoom})`
                : `scale(${zoom})`,
              filter:
                mapMode === "satellite"
                  ? "contrast(1.15) brightness(0.9) hue-rotate(15deg)"
                  : mapMode === "terrain"
                  ? "contrast(1.05) saturate(1.2)"
                  : "none",
            }}
            viewBox="0 0 540 680"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="himalaya-gradient-fs"
                x1="0%"
                x2="100%"
                y1="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1b4332" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3f6653" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient
                id="ghats-gradient-fs"
                x1="0%"
                x2="100%"
                y1="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#1b4332" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#86af99" stopOpacity="0.1" />
              </linearGradient>
              <filter
                height="160%"
                id="trail-glow-fs"
                width="160%"
                x="-30%"
                y="-30%"
              >
                <feGaussianBlur result="blur" stdDeviation="3" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <g
              opacity="0.45"
              stroke="#9ba89f"
              strokeDasharray="2 3"
              strokeWidth="0.8"
            >
              <path
                d="M 170 95 C 230 65, 300 70, 360 115 C 410 145, 430 160, 460 175"
                fill="none"
              />
              <path
                d="M 180 110 C 235 80, 310 85, 370 130 C 405 155, 425 170, 450 185"
                fill="none"
              />
              <path
                d="M 195 125 C 245 95, 315 100, 375 145 C 400 165, 420 180, 440 195"
                fill="none"
              />
              <path d="M 152 280 Q 170 370 200 455 T 235 550" fill="none" />
              <path d="M 160 290 Q 178 380 208 465 T 242 560" fill="none" />
              <path d="M 168 300 Q 186 390 216 475 T 250 570" fill="none" />
            </g>
            <path
              d="M 235 48 C 255 45, 290 65, 305 85 C 320 105, 310 125, 335 135 C 365 150, 395 140, 425 165 C 455 188, 470 220, 495 230 C 485 255, 450 265, 430 260 C 410 255, 400 280, 375 295 C 350 310, 345 340, 320 385 C 300 420, 275 460, 255 520 C 245 550, 238 590, 232 600 C 220 590, 210 530, 190 480 C 170 430, 155 380, 150 330 C 145 290, 130 260, 115 250 C 90 240, 95 210, 125 195 C 150 180, 175 150, 185 120 C 195 90, 215 55, 235 48 Z"
              fill="#f4f5f2"
              stroke="#b4beb6"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
            <path
              d="M 185 115 Q 260 80 335 130 T 435 170"
              fill="none"
              opacity="0.2"
              stroke="#1b4332"
              strokeLinecap="round"
              strokeWidth="9"
            />
            <path
              d="M 195 125 C 240 100, 295 100, 345 140 C 375 160, 410 170, 440 180"
              fill="none"
              opacity="0.4"
              stroke="#1b4332"
              strokeLinecap="round"
              strokeWidth="4"
            />
            <path
              d="M 160 285 C 165 340, 180 405, 205 470 C 220 505, 235 545, 240 575"
              fill="none"
              opacity="0.2"
              stroke="#1b4332"
              strokeLinecap="round"
              strokeWidth="7"
            />
            <path
              d="M 162 295 Q 175 385 210 475 T 238 565"
              fill="none"
              opacity="0.4"
              stroke="#274e3d"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
            <ellipse
              cx="385"
              cy="190"
              fill="url(#himalaya-gradient-fs)"
              rx="38"
              ry="20"
            />
            <ellipse
              cx="270"
              cy="110"
              fill="url(#himalaya-gradient-fs)"
              rx="45"
              ry="26"
            />
            <ellipse
              cx="185"
              cy="390"
              fill="url(#ghats-gradient-fs)"
              rx="22"
              ry="65"
            />
            <text
              className="fill-outline/80 font-label-sm text-[9px] tracking-widest uppercase font-semibold"
              x="215"
              y="88"
            >
              Ladakh • Karakoram
            </text>
            <text
              className="fill-outline/80 font-label-sm text-[8px] tracking-wider uppercase font-semibold"
              x="280"
              y="125"
            >
              Garhwal Himalayas
            </text>
            <text
              className="fill-outline/80 font-label-sm text-[8px] tracking-widest uppercase font-semibold"
              x="375"
              y="175"
            >
              Kanchenjunga Massif
            </text>
            <text
              className="fill-outline/80 font-label-sm text-[9px] tracking-wider uppercase font-semibold"
              transform="rotate(-78 110,390)"
              x="110"
              y="390"
            >
              Western Ghats
            </text>

            {/* Dynamic Trail Route Overlay */}
            <g>
              <path
                d={current.pathD}
                fill="none"
                filter="url(#trail-glow-fs)"
                stroke="#fe932c"
                strokeDasharray="4 2"
                strokeLinecap="round"
                strokeWidth="3.5"
              />
              <g transform={`translate(${current.wp1.x}, ${current.wp1.y})`}>
                <circle
                  fill="#ffffff"
                  r="4.5"
                  stroke="#1b4332"
                  strokeWidth="2.2"
                />
                <circle fill="#1b4332" r="1.8" />
              </g>
              <g transform={`translate(${current.wp2.x}, ${current.wp2.y})`}>
                <circle
                  fill="#ffffff"
                  r="4"
                  stroke="#fe932c"
                  strokeWidth="2.2"
                />
                <circle fill="#fe932c" r="1.5" />
              </g>
              <g transform={`translate(${current.wp3.x}, ${current.wp3.y})`}>
                <polygon fill="#ba1a1a" points="0,-8 6,4 -6,4" />
                <circle cy="-1" fill="#ffffff" r="1.2" />
              </g>
            </g>

            {/* Pins */}
            <g>
              {pins.map((p) => {
                const isActive = activeId === p.id;
                const match =
                  !searchText.trim() ||
                  p.label.toLowerCase().includes(searchText.toLowerCase());
                if (!match) return null;
                return (
                  <g
                    key={p.id}
                    onClick={() => setActiveId(p.id as MapTrekId)}
                    className="cursor-pointer group"
                    transform={`translate(${p.x}, ${p.y})`}
                  >
                    {isActive && (
                      <circle
                        className="fill-secondary-container/30 animate-ping"
                        r="15"
                      />
                    )}
                    <circle
                      className="fill-primary-container/20 group-hover:scale-125 transition-transform"
                      r="12"
                    />
                    <circle
                      className={`pin-dot ${p.color} stroke-white stroke-2 shadow-md`}
                      r={isActive ? 8 : 6.5}
                    />
                    {p.badgeW > 0 ? (
                      <>
                        <rect
                          className={
                            isActive
                              ? "fill-primary"
                              : "fill-surface/90 stroke-outline-variant/40"
                          }
                          height="15"
                          rx="3"
                          width={p.badgeW}
                          x="11"
                          y="-8"
                        />
                        <text
                          className={`font-label-sm text-[8.5px] font-bold ${
                            isActive ? "fill-on-primary" : "fill-on-surface"
                          }`}
                          x="15"
                          y="3"
                        >
                          {p.label}
                        </text>
                      </>
                    ) : (
                      <text
                        className="fill-on-surface font-label-sm text-[8.5px] font-bold"
                        x="11"
                        y="3"
                      >
                        {p.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
        )}

        {/* TOP FLOATING HUD */}
        <div className="absolute top-16 left-0 right-0 z-30 px-3 flex flex-col gap-2 pointer-events-none">
          <div className="pointer-events-auto w-full shadow-lg rounded-2xl bg-surface-container-lowest/95 backdrop-blur-xl border border-outline-variant/40 flex items-center px-3 py-2.5 gap-2.5">
            <span className="material-symbols-outlined text-[20px] text-primary shrink-0">
              search
            </span>
            <input
              className="w-full bg-transparent font-body-md text-[13px] text-on-surface placeholder:text-outline focus:outline-none border-0 p-0 focus:ring-0"
              placeholder="Search treks, passes, peaks across India..."
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <div className="flex items-center gap-1 shrink-0">
              <button
                aria-label="Microphone search"
                className="w-7 h-7 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[17px]">
                  mic
                </span>
              </button>
              <div className="w-px h-4 bg-outline-variant/50" />
              <Link
                href="/maps"
                aria-label="Filter"
                className="w-7 h-7 flex items-center justify-center rounded-full text-primary hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  tune
                </span>
              </Link>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center justify-between gap-2">
            <div className="flex items-center bg-surface-container-lowest/95 backdrop-blur-xl p-1 rounded-xl shadow-md border border-outline-variant/35">
              {(["normal", "satellite", "terrain"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMapMode(m)}
                  className={`px-3 py-1 rounded-lg font-label-sm text-[11px] font-semibold capitalize transition-all duration-200 ${
                    mapMode === m
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setUseLiveMap((v) => !v)}
              className="flex items-center gap-1.5 bg-surface-container-lowest/90 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm border border-outline-variant/30"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-label-sm text-[10px] text-primary font-bold uppercase tracking-wider">
                {useLiveMap ? "Live MapCN" : "Survey Grid"}
              </span>
            </button>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {layerChips.map((chip) => {
              const active = !!activeLayers[chip.id];
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => toggleLayer(chip.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-label-sm shadow-sm border font-medium shrink-0 active:scale-95 transition-all ${
                    active
                      ? "bg-primary text-on-primary border-transparent"
                      : "bg-surface-container-lowest/95 backdrop-blur-md text-on-surface-variant hover:text-on-surface border-outline-variant/30"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[14px] ${
                      active ? "" : chip.iconColor
                    }`}
                  >
                    {chip.icon}
                  </span>
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT-SIDE VERTICAL FLOATING HUD ACTION BAR */}
        <div className="absolute right-3 top-48 z-30 flex flex-col gap-2 pointer-events-auto">
          <button
            aria-label="Reset Compass North"
            onClick={() => {
              setZoom(1);
              setIs3D(false);
            }}
            className="w-10 h-10 flex flex-col items-center justify-center rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-md border border-outline-variant/35 text-on-surface hover:bg-surface-container transition-colors"
            type="button"
          >
            <span className="font-label-sm text-[9px] font-bold text-secondary">
              N
            </span>
            <span className="material-symbols-outlined text-[16px] text-primary -mt-1">
              navigation
            </span>
          </button>
          <div className="bg-surface-container-lowest/95 backdrop-blur-md rounded-xl shadow-md border border-outline-variant/35 p-0.5 flex flex-col">
            <button
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-surface-container text-on-surface transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
            <div className="w-full h-px bg-outline-variant/40" />
            <button
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.15).toFixed(2)))}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-surface-container text-on-surface transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                remove
              </span>
            </button>
          </div>
          <button
            aria-label="Locate Me (GPS Lock)"
            onClick={() => {
              setZoom(1.15);
              setActiveId("kedarkantha");
            }}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-md border border-outline-variant/35 text-primary hover:bg-surface-container transition-colors"
            type="button"
          >
            <span className="material-symbols-outlined text-[19px]">
              my_location
            </span>
          </button>
          <button
            aria-label="Toggle 3D View Tilt"
            onClick={() => setIs3D((v) => !v)}
            className={`w-10 h-10 flex items-center justify-center rounded-xl backdrop-blur-md shadow-md border border-outline-variant/35 transition-colors ${
              is3D
                ? "bg-primary-fixed text-primary"
                : "bg-surface-container-lowest/95 text-on-surface-variant hover:text-primary hover:bg-surface-container"
            }`}
            type="button"
          >
            <span className="material-symbols-outlined text-[19px]">
              view_in_ar
            </span>
          </button>
        </div>

        {/* MAP LEGEND */}
        <div className="absolute left-3 bottom-[188px] z-30 pointer-events-auto">
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-md border border-outline-variant/30 text-[10px] font-label-sm text-on-surface-variant">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-primary-container" />
              <span>Easy</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-secondary-container" />
              <span>Moderate</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-error" />
              <span>Challenging</span>
            </div>
            <div className="w-px h-3 bg-outline-variant/50" />
            <div className="flex items-center gap-1 text-primary font-semibold">
              <span className="material-symbols-outlined text-[12px]">
                cloud_done
              </span>
              <span>Offline</span>
            </div>
          </div>
        </div>

        {/* COMPACT DOCKED BOTTOM PREVIEW CARD */}
        <div className="absolute left-3 right-3 bottom-[88px] z-30 pointer-events-auto transition-transform duration-300">
          <div className="w-full bg-surface-container-lowest/95 backdrop-blur-xl rounded-2xl shadow-xl border border-outline-variant/40 p-3.5 flex flex-col gap-2.5">
            <div className="w-8 h-1 bg-outline-variant/60 rounded-full mx-auto -mt-1" />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="font-label-sm text-[10px] text-primary uppercase font-bold tracking-wider truncate">
                    {current.region}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full font-label-sm text-[10px] font-semibold ${current.diffClass}`}
                  >
                    {current.difficulty}
                  </span>
                </div>
                <h2 className="font-headline-sm text-[17px] text-on-surface font-bold tracking-tight truncate leading-snug">
                  {current.title}
                </h2>
              </div>
              <button
                aria-label="Bookmark trail"
                onClick={() => toggleTrekBookmark(current.id, current.title)}
                className={`w-9 h-9 shrink-0 flex items-center justify-center rounded-xl transition-colors ${
                  bookmarked
                    ? "bg-primary-fixed text-primary"
                    : "bg-surface-container text-on-surface-variant hover:text-primary"
                }`}
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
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
            <div className="grid grid-cols-3 gap-2 py-0.5">
              <div className="bg-surface-container-low/80 rounded-xl p-2 flex flex-col">
                <span className="font-label-sm text-[10px] text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-primary">
                    straighten
                  </span>{" "}
                  Dist.
                </span>
                <span className="font-title-md text-[13px] text-on-surface font-bold mt-0.5">
                  {current.distance}
                </span>
                <span className="font-label-sm text-[9px] text-outline">
                  Roundtrip
                </span>
              </div>
              <div className="bg-surface-container-low/80 rounded-xl p-2 flex flex-col">
                <span className="font-label-sm text-[10px] text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-secondary">
                    altitude
                  </span>{" "}
                  Peak
                </span>
                <span className="font-title-md text-[13px] text-on-surface font-bold mt-0.5">
                  {current.elevation}
                </span>
                <span className="font-label-sm text-[9px] text-outline">
                  {current.gain}
                </span>
              </div>
              <div className="bg-surface-container-low/80 rounded-xl p-2 flex flex-col">
                <span className="font-label-sm text-[10px] text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-primary-container">
                    timer
                  </span>{" "}
                  Duration
                </span>
                <span className="font-title-md text-[13px] text-on-surface font-bold mt-0.5">
                  {current.days}
                </span>
                <span className="font-label-sm text-[9px] text-outline">
                  Winter / Spring
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-0.5">
              <Link
                href={`/trek/${current.id}`}
                className="flex-1 py-2.5 px-4 bg-primary text-on-primary rounded-xl font-label-md text-[13px] font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform"
              >
                <span className="material-symbols-outlined text-[17px]">
                  explore
                </span>
                <span>View Trek</span>
              </Link>
              <Link
                href="/maps/download-layers"
                aria-label="Download trail offline"
                className="py-2.5 px-3 bg-surface-container hover:bg-surface-container-high text-primary rounded-xl font-label-md text-[12px] font-semibold flex items-center justify-center gap-1 active:scale-[0.98] transition-transform"
              >
                <span className="material-symbols-outlined text-[17px]">
                  download_for_offline
                </span>
                <span>GPX</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <BottomNav activeTab="maps" compact={true} />
    </div>
  );
}
