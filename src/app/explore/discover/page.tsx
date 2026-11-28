"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";

export default function DiscoverPage() {
  const { discover, explore } = sampleData;
  const [activeRegion, setActiveRegion] = useState("all");
  const [query, setQuery] = useState("");
  const [pinStatus, setPinStatus] = useState<string | null>(null);

  const regionChips = [
    { id: "all", label: "All Regions" },
    { id: "himachal", label: "Himachal" },
    { id: "uttarakhand", label: "Uttarakhand" },
    { id: "ladakh", label: "Ladakh" },
    { id: "western-ghats", label: "Western Ghats" },
    { id: "sikkim", label: "Sikkim" },
  ];

  const pins = [
    { label: "Hampta Pass", info: "Hampta Pass · 14,100 ft", pos: "top-8 left-12", secondary: false },
    { label: "Kedarkantha", info: "Kedarkantha · 12,500 ft", pos: "top-16 right-16", secondary: false },
    { label: "Sandakphu", info: "Sandakphu · 11,930 ft", pos: "bottom-16 right-8", secondary: true },
    { label: "Rajmachi", info: "Rajmachi · 2,710 ft", pos: "bottom-8 left-10", secondary: false },
  ];

  const filtered = discover.featuredTreks.filter((t) => {
    const matchReg = activeRegion === "all" || t.region === activeRegion;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.state.toLowerCase().includes(q);
    return matchReg && matchQ;
  });

  return (
    <>
      <Header title="Explore" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-24 bg-surface">
        <div className="flex flex-col w-full gap-space-lg">
          {/* 1. Hero Section */}
          <section className="relative w-full rounded-xl overflow-hidden shadow-md bg-primary">
            <div
              className="bg-cover bg-center w-full h-64 relative flex flex-col justify-end p-space-md"
              style={{ backgroundImage: `url('${explore.hero.imageUrl}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent" />
              <div className="relative z-10 flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider">
                  India Trail Guide
                </span>
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-primary">
                  Discover India&apos;s Greatest Trails
                </h2>
                <p className="font-body-md text-body-md text-primary-fixed/90">
                  Verified offline maps, elevation profiles &amp; permit guides
                </p>
              </div>
            </div>
            <div className="p-space-md bg-primary">
              <div className="flex items-center gap-space-sm bg-surface-container-lowest rounded-lg px-space-md h-12 shadow-sm">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  search
                </span>
                <input
                  className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none border-0 p-0 focus:ring-0"
                  placeholder="Search treks, peaks, or regions..."
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <Link
                  href="/search"
                  aria-label="Filter trails"
                  className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary hover:bg-primary-fixed transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    tune
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* 2. Region Filter Chips */}
          <section className="flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-sm overflow-x-auto pb-space-xs">
              {regionChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveRegion(chip.id)}
                  className={`region-chip shrink-0 px-space-md py-space-sm rounded-full font-label-md text-label-md shadow-sm transition-colors ${
                    activeRegion === chip.id
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </section>

          {/* 3. Interactive Indian Treks Map Card */}
          <section className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Trekking Corridors
              </h3>
              <span className="font-label-sm text-label-sm text-primary bg-primary-fixed px-space-sm py-space-xs rounded-full">
                4 Active Pins
              </span>
            </div>
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-md">
              <div className="relative w-full h-56">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${discover.corridorImage}')`,
                  }}
                />
                <div className="absolute inset-0 bg-primary/15 pointer-events-none" />
                {pins.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPinStatus(p.info)}
                    className={`map-pin absolute ${p.pos} flex items-center gap-space-xs bg-surface-container-lowest text-on-surface px-space-sm py-space-xs rounded-full shadow-md hover:bg-primary hover:text-on-primary transition-colors`}
                  >
                    <span
                      className={`material-symbols-outlined ${
                        p.secondary ? "text-secondary" : "text-primary"
                      } text-[16px]`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      location_on
                    </span>
                    <span className="font-label-sm text-label-sm">
                      {p.label}
                    </span>
                  </button>
                ))}
                {pinStatus && (
                  <div className="absolute bottom-space-sm right-space-sm bg-primary text-on-primary px-space-sm py-space-xs rounded-lg font-label-sm text-label-sm shadow-md">
                    {pinStatus}
                  </div>
                )}
              </div>
              <div className="p-space-md flex items-center justify-between gap-space-md bg-surface-container-lowest">
                <div className="flex flex-col min-w-0">
                  <span className="font-title-md text-title-md text-on-surface truncate">
                    India Topo Network
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Offline GPX routes &amp; basecamps
                  </span>
                </div>
                <Link
                  href="/maps"
                  className="shrink-0 bg-primary text-on-primary px-space-md py-space-sm rounded-lg font-label-lg text-label-lg flex items-center gap-space-xs shadow-sm hover:bg-primary-container transition-colors"
                >
                  <span>Open Full Trail Map</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* 4. Featured Indian Treks List */}
          <section className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Featured Indian Treks
              </h3>
              <span className="font-label-md text-label-md text-primary">
                {filtered.length} Curated
              </span>
            </div>
            <div className="flex flex-col gap-space-md">
              {filtered.map((trek) => (
                <Link
                  key={trek.id}
                  href={`/trek/${trek.id}`}
                  className="trek-card bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="relative w-full h-44">
                    <img
                      alt={trek.name}
                      className="w-full h-full object-cover"
                      src={trek.imageUrl}
                    />
                    <span
                      className={`absolute top-space-sm left-space-sm ${trek.difficultyStyle} px-space-sm py-space-xs rounded-full font-label-sm text-label-sm shadow-sm`}
                    >
                      {trek.difficulty}
                    </span>
                    <span className="absolute top-space-sm right-space-sm bg-surface/90 backdrop-blur-sm text-on-surface px-space-sm py-space-xs rounded-full font-label-sm text-label-sm">
                      {trek.months}
                    </span>
                  </div>
                  <div className="p-space-md flex flex-col gap-space-sm">
                    <div className="flex items-start justify-between gap-space-sm">
                      <div className="flex flex-col min-w-0">
                        <h4 className="font-title-lg text-title-lg text-on-surface truncate">
                          {trek.name}
                        </h4>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {trek.state}
                        </span>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant">
                        bookmark_border
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-space-sm bg-surface-container-low rounded-lg p-space-sm">
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          Elevation
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface">
                          {trek.elevation}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          Duration
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface">
                          {trek.duration}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          Best Season
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface">
                          {trek.bestSeason}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 5. Essential Trail Tools */}
          <section className="flex flex-col gap-space-sm">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Essential Trail Tools
            </h3>
            <div className="grid grid-cols-2 gap-space-md">
              <Link
                href="/downloads"
                className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col items-start gap-space-sm text-left hover:bg-surface-container-low transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">
                    download_for_offline
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title-md text-title-md text-on-surface">
                    Offline Topo Maps
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Zero-signal GPX packs
                  </span>
                </div>
              </Link>
              <Link
                href="/treks/kedarkantha/permits"
                className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col items-start gap-space-sm text-left hover:bg-surface-container-low transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">
                    verified_user
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title-md text-title-md text-on-surface">
                    Permits &amp; Safety
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Inner Line &amp; SOS info
                  </span>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <BottomNav activeTab="explore" />
    </>
  );
}
