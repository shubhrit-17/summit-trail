"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export default function MapsTelemetryPage() {
  const { telemetryMap } = sampleData.maps;
  const { isTrekBookmarked, toggleTrekBookmark, showToast } = useAppState();
  const [searchVal, setSearchVal] = useState("Kedarkantha Summit, Uttarakhand");
  const [activeHub, setActiveHub] = useState("all");
  const [locating, setLocating] = useState(false);
  const [layerActive, setLayerActive] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [is3D, setIs3D] = useState(false);

  const bookmarked = isTrekBookmarked("kedarkantha");

  const handleLocate = () => {
    setLocating(true);
    setTimeout(() => {
      setLocating(false);
      showToast("GPS locked at 31.0234° N, 78.1729° E");
    }, 700);
  };

  const handleShareCoords = async () => {
    try {
      await navigator.clipboard?.writeText("31.0234° N, 78.1729° E (Kedarkantha)");
    } catch {
      // Ignore clipboard unavailability
    }
    showToast("Coordinates copied to clipboard");
  };

  return (
    <>
      <Header title="Maps" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full pb-6 gap-space-md">
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-xs bg-surface-container-lowest p-space-xs rounded-full shadow-[0_4px_20px_rgba(27,67,50,0.08)]">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  explore
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center min-w-0 pr-1">
                <input
                  className="w-full bg-transparent text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none truncate border-0 p-0 focus:ring-0"
                  placeholder="Search peaks, passes, trailheads..."
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                />
              </div>
              <button
                aria-label="Current GPS Location"
                onClick={handleLocate}
                className="w-9 h-9 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center active:scale-95 transition-transform"
                type="button"
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    locating ? "animate-spin" : ""
                  }`}
                >
                  my_location
                </span>
              </button>
              <button
                aria-label="Map Topo Layers"
                onClick={() => setLayerActive((l) => !l)}
                className={`w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-colors ${
                  layerActive
                    ? "bg-primary-fixed text-on-primary-fixed"
                    : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant"
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  layers
                </span>
              </button>
            </div>

            <div className="flex items-center gap-space-xs overflow-x-auto no-scrollbar py-0.5 -mx-margin px-margin">
              {[
                { id: "all", label: "All Alpine Hubs (12)", icon: "landscape" },
                { id: "garhwal", label: "Garhwal & Kumaon" },
                { id: "pir-panjal", label: "Pir Panjal & Zanskar" },
                { id: "ghats", label: "Western Ghats" },
                { id: "east", label: "Singalila & Sikkim" },
              ].map((hub) => {
                const active = activeHub === hub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setActiveHub(hub.id)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1.5 transition-colors ${
                      active
                        ? "bg-primary-container text-on-primary shadow-sm"
                        : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    {hub.icon && (
                      <span className="material-symbols-outlined text-[14px]">
                        {hub.icon}
                      </span>
                    )}
                    {hub.label}
                  </button>
                );
              })}
              <Link
                href="/downloads"
                className="shrink-0 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-md text-label-md flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">
                  offline_pin
                </span>
                Offline (3.2 GB)
              </Link>
            </div>
          </div>

          {/* Primary Geospatial Map Canvas */}
          <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-[0_8px_30px_rgba(27,67,50,0.12)] bg-surface-container-highest">
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-300"
              style={{
                backgroundImage: `url('${telemetryMap.bgImage}')`,
                transform: is3D
                  ? `perspective(600px) rotateX(22deg) scale(${zoom})`
                  : `scale(${zoom})`,
              }}
            />
            {layerActive && (
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-35 text-primary-container"
              preserveAspectRatio="none"
              viewBox="0 0 400 400"
            >
              <defs>
                <linearGradient
                  id="trailGlowTel"
                  x1="0%"
                  x2="50%"
                  y1="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#fe932c" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#1b4332" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <path
                d="M-20,120 Q80,90 180,130 T380,80 T420,140"
                fill="none"
                stroke="currentColor"
                strokeDasharray="3 3"
                strokeWidth="1.2"
              />
              <path
                d="M-10,160 Q100,120 220,170 T390,130"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M-30,220 Q120,180 240,230 T430,190"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M0,280 Q140,240 260,290 T420,240"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M-10,340 Q160,300 280,350 T440,300"
                fill="none"
                stroke="currentColor"
                strokeDasharray="4 2"
                strokeWidth="1.2"
              />
              <path
                className="animate-pulse"
                d="M120,340 C145,310 160,270 185,240 C205,215 220,200 240,160"
                fill="none"
                stroke="url(#trailGlowTel)"
                strokeDasharray="6 4"
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            </svg>
            )}

            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-surface-container-lowest/90 backdrop-blur-md rounded-full shadow-sm text-primary">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                <span className="font-label-sm text-label-sm">
                  Survey of India • Topo 1:25k
                </span>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 bg-surface-container-lowest/80 backdrop-blur-md rounded-full text-on-surface-variant w-fit">
                <span className="material-symbols-outlined text-[13px] text-secondary">
                  wb_sunny
                </span>
                <span className="font-label-sm text-[10px]">
                  12:40 PM IST • 4°C Clear
                </span>
              </div>
            </div>

            <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
              <button
                onClick={() => {
                  setZoom(1);
                  setIs3D(false);
                  showToast("Reset heading to North");
                }}
                className="w-9 h-9 rounded-full bg-surface-container-lowest/95 backdrop-blur-md text-primary flex items-center justify-center shadow-md active:rotate-45 transition-transform"
                title="Compass Heading"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">
                  explore
                </span>
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))}
                className="w-9 h-9 rounded-t-lg bg-surface-container-lowest/95 backdrop-blur-md text-on-surface flex items-center justify-center shadow-sm hover:bg-surface-container-low"
                title="Zoom In"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
                className="w-9 h-9 rounded-b-lg bg-surface-container-lowest/95 backdrop-blur-md text-on-surface flex items-center justify-center shadow-sm hover:bg-surface-container-low -mt-1.5"
                title="Zoom Out"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  remove
                </span>
              </button>
              <button
                onClick={() => setIs3D((v) => !v)}
                className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center shadow-md transition-colors ${
                  is3D
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-lowest/95 text-primary hover:bg-surface-container-low"
                }`}
                title="3D Terrain Tilt"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  view_in_ar
                </span>
              </button>
            </div>

            <div className="absolute left-[54%] top-[34%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <span className="absolute w-12 h-12 rounded-full bg-secondary-container/30 animate-ping pointer-events-none" />
              <div className="mb-1 px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm shadow-md flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px] text-secondary-container">
                  verified
                </span>
                <span>Kedarkantha • 12,500 ft</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-lg border-2 border-surface">
                <span className="material-symbols-outlined text-[16px]">
                  filter_hdr
                </span>
              </div>
              <div className="w-1.5 h-3 bg-primary rounded-b-full" />
            </div>

            <div className="absolute left-[38%] top-[18%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center opacity-90">
              <div className="mb-1 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary font-label-sm text-[10px] shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                <span>Hampta • Open</span>
              </div>
              <div className="w-6 h-6 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-[14px]">
                  flag
                </span>
              </div>
            </div>

            <div className="absolute left-[24%] top-[10%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center opacity-85">
              <div className="mb-1 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface font-label-sm text-[10px] shadow-sm flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[11px] text-sky-600">
                  ac_unit
                </span>
                <span>Zanskar Ice</span>
              </div>
              <div className="w-5 h-5 rounded-full bg-surface-container-lowest text-on-surface-variant flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[12px]">
                  navigation
                </span>
              </div>
            </div>

            <div className="absolute left-[70%] top-[45%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center opacity-90">
              <div className="mb-1 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-secondary font-label-sm text-[10px] shadow-sm">
                Peak Bloom
              </div>
              <div className="w-6 h-6 rounded-full bg-surface-container-lowest text-secondary flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-[14px]">
                  local_florist
                </span>
              </div>
            </div>

            <div className="absolute left-[36%] top-[72%] z-10 flex items-center gap-1 px-1.5 py-0.5 bg-surface-container-lowest/85 rounded text-on-surface-variant font-label-sm text-[10px]">
              <span className="material-symbols-outlined text-[10px] text-primary">
                cabin
              </span>
              <span>Sankri (Base)</span>
            </div>
            <div className="absolute left-[45%] top-[56%] z-10 flex items-center gap-1 px-1.5 py-0.5 bg-surface-container-lowest/85 rounded text-on-surface-variant font-label-sm text-[10px]">
              <span className="material-symbols-outlined text-[10px] text-sky-600">
                water
              </span>
              <span>Juda Ka Talab</span>
            </div>

            <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-2 px-2.5 py-1 rounded bg-surface-container-lowest/90 backdrop-blur-md text-on-surface-variant">
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <div className="h-1 w-6 bg-primary" />
                  <div className="h-1 w-6 bg-outline" />
                </div>
                <span className="font-label-sm text-[9px] uppercase tracking-wider">
                  2.5 km scale
                </span>
              </div>
              <span className="text-outline-variant font-body-sm text-[10px]">
                |
              </span>
              <span className="font-label-sm text-[10px] text-primary">
                GPS Lock: High Acc. (±3m)
              </span>
            </div>
          </div>

          {/* Docked Bottom Sheet */}
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-[0_6px_24px_rgba(27,67,50,0.06)] flex flex-col gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <div className="w-10 h-1 bg-surface-container-high rounded-full mx-auto mb-1" />
              <div className="flex items-start justify-between gap-space-sm">
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
                      Featured Corridor
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]">
                        wb_twilight
                      </span>
                      Winter Summit
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1 truncate">
                    Kedarkantha Summit Trail
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Govind Pashu Vihar National Park • Sankri Basecamp
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    aria-label="Bookmark Trail"
                    onClick={() =>
                      toggleTrekBookmark("kedarkantha", "Kedarkantha Summit")
                    }
                    className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-primary transition-colors"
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
                  <button
                    aria-label="Share Coordinates"
                    onClick={handleShareCoords}
                    className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-primary transition-colors"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      share
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-space-xs bg-surface-container-low p-space-sm rounded-lg text-center">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Summit
                </span>
                <span className="font-title-md text-title-md text-primary font-bold">
                  12,500 <span className="text-[10px] font-normal">ft</span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Distance
                </span>
                <span className="font-title-md text-title-md text-on-surface font-bold">
                  20 <span className="text-[10px] font-normal">km</span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Grade
                </span>
                <span className="font-title-md text-title-md text-secondary font-bold">
                  Moderate
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Duration
                </span>
                <span className="font-title-md text-title-md text-on-surface font-bold">
                  4 <span className="text-[10px] font-normal">Days</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 bg-surface-container-low p-space-sm rounded-lg">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm text-label-sm flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined text-[15px]">
                    trending_up
                  </span>
                  Elevation Profile (6,400 ft → 12,500 ft)
                </span>
                <span className="font-label-sm text-[10px] text-outline">
                  +6,100 ft Net Gain
                </span>
              </div>
              <div className="relative w-full h-20 pt-1">
                <svg
                  className="w-full h-full"
                  preserveAspectRatio="none"
                  viewBox="0 0 320 70"
                >
                  <defs>
                    <linearGradient
                      id="elevGradientTel"
                      x1="0%"
                      x2="0%"
                      y1="0%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#1b4332"
                        stopOpacity="0.3"
                      />
                      <stop
                        offset="100%"
                        stopColor="#1b4332"
                        stopOpacity="0.0"
                      />
                    </linearGradient>
                  </defs>
                  <line
                    stroke="#c1c8c2"
                    strokeDasharray="3 3"
                    strokeWidth="0.5"
                    x1="0"
                    x2="320"
                    y1="15"
                    y2="15"
                  />
                  <line
                    stroke="#c1c8c2"
                    strokeDasharray="3 3"
                    strokeWidth="0.5"
                    x1="0"
                    x2="320"
                    y1="45"
                    y2="45"
                  />
                  <polygon
                    fill="url(#elevGradientTel)"
                    points="0,65 0,55 90,44 190,28 290,10 320,8 320,65"
                  />
                  <path
                    d="M0,55 C40,52 70,47 90,44 C130,38 160,32 190,28 C230,22 260,14 290,10 L320,8"
                    fill="none"
                    stroke="#1b4332"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                  />
                  <circle cx="5" cy="55" fill="#1b4332" r="3.5" />
                  <circle cx="110" cy="41" fill="#fe932c" r="3.5" />
                  <circle cx="210" cy="25" fill="#1b4332" r="3.5" />
                  <circle
                    cx="315"
                    cy="8"
                    fill="#012d1d"
                    r="4.5"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                </svg>
                <div className="flex justify-between items-center text-[10px] font-label-sm text-on-surface-variant px-0.5 mt-0.5">
                  <span>Sankri (6,400&apos;)</span>
                  <span>Juda Talab (9,100&apos;)</span>
                  <span>Kedarkantha Base (11,250&apos;)</span>
                  <span className="text-primary font-bold">
                    Summit (12.5k&apos;)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-space-xs">
              <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                Live Environmental Telemetry
              </h3>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low text-body-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-sky-800 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">
                      snowing
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title-md text-[13px] text-on-surface truncate">
                      IMD Alpine Snowline
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Snow-free up to 10,200 ft • Microspikes advised above
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-label-sm text-[11px] shrink-0 font-medium">
                  Optimal
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low text-body-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">
                      water_drop
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title-md text-[13px] text-on-surface truncate">
                      Natural Water Springs
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      4 Active verified flow points between Sankri &amp; Base
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-900 font-label-sm text-[11px] shrink-0 font-medium">
                  Verified Today
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low text-body-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">
                      fact_check
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title-md text-[13px] text-on-surface truncate">
                      Uttarakhand Forest Dept. Permit
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Digital pass &amp; Eco-fee checkpoint active at Sankri
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-label-sm text-[11px] shrink-0">
                  Instant QR
                </span>
              </div>
            </div>

            <div className="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container">
              <img
                alt="Sankri Village"
                className="w-16 h-16 rounded-lg object-cover shrink-0"
                src={telemetryMap.sankriImage}
              />
              <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined text-[14px]">
                    home_pin
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">
                    Basecamp Logistics
                  </span>
                </div>
                <span className="font-title-md text-title-md text-on-surface truncate">
                  Sankri Village (6,400 ft)
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">
                  Homestays, gear rental stalls &amp; BSNL cell signal point
                </p>
              </div>
              <Link
                href="/treks/kedarkantha/permits"
                aria-label="Directions to basecamp"
                className="w-8 h-8 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-[16px]">
                  near_me
                </span>
              </Link>
            </div>

            <div className="flex flex-col gap-space-xs pt-1">
              <Link
                href="/maps/navigation"
                className="w-full py-3 px-space-md rounded-lg bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(1,45,29,0.25)] active:scale-[0.99] transition-transform"
              >
                <span className="material-symbols-outlined text-[20px]">
                  videocam
                </span>
                Start 3D Flyover &amp; GPS Track
              </Link>
              <Link
                href="/maps/download-layers"
                className="w-full py-2.5 px-space-md rounded-lg bg-surface-container text-primary hover:bg-surface-container-high font-label-md text-label-md flex items-center justify-center gap-2 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  download_for_offline
                </span>
                Download Offline Topo Tile (42 MB)
              </Link>
            </div>
          </div>
        </div>
      </main>
      <BottomNav activeTab="maps" />
    </>
  );
}
