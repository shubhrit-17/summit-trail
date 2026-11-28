"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import TrailMap from "@/components/TrailMap";
import { TREK_CATALOG, sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export default function ExplorePage() {
  const { explore } = sampleData;
  const { isTrekBookmarked, toggleTrekBookmark } = useAppState();
  const [activeRegion, setActiveRegion] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");
  const [altitudeFilter, setAltitudeFilter] = useState("all");
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [activeMapTrekId, setActiveMapTrekId] = useState("kedarkantha");
  const [useLiveMap, setUseLiveMap] = useState(true);

  const filteredTreks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return explore.curatedTreks.filter((trek) => {
      const catalog = TREK_CATALOG.find((c) => c.id === trek.id);
      const matchesRegion =
        activeRegion === "all" || trek.region === activeRegion;
      const matchesQuery =
        !q ||
        trek.name.toLowerCase().includes(q) ||
        trek.location.toLowerCase().includes(q) ||
        trek.difficulty.toLowerCase().includes(q);
      const matchesDiff =
        difficultyFilter === "all" ||
        trek.difficulty.toLowerCase().includes(difficultyFilter.toLowerCase());

      const days = catalog?.daysNum ?? (parseInt(trek.duration, 10) || 5);
      const matchesDur =
        durationFilter === "all" ||
        (durationFilter === "1-3" && days <= 3) ||
        (durationFilter === "4-7" && days >= 4 && days <= 7) ||
        (durationFilter === "8+" && days >= 8);

      const matchesMonth =
        monthFilter === "all" ||
        (catalog
          ? monthFilter === "dec-jan"
            ? catalog.months.some((m) => m === "dec" || m === "jan")
            : catalog.months.includes(monthFilter)
          : true);

      const altFt =
        catalog?.altitudeFt ??
        (parseInt(trek.maxAltitude.replace(/,/g, ""), 10) || 12000);
      const matchesAlt =
        altitudeFilter === "all" ||
        (altitudeFilter === "<10k" && altFt < 10000) ||
        (altitudeFilter === "10k-14k" && altFt >= 10000 && altFt <= 14000) ||
        (altitudeFilter === ">14k" && altFt > 14000);

      return (
        matchesRegion &&
        matchesQuery &&
        matchesDiff &&
        matchesDur &&
        matchesMonth &&
        matchesAlt
      );
    });
  }, [
    explore.curatedTreks,
    activeRegion,
    searchQuery,
    difficultyFilter,
    durationFilter,
    monthFilter,
    altitudeFilter,
  ]);

  const hasActiveFilters =
    activeRegion !== "all" ||
    searchQuery.trim() !== "" ||
    difficultyFilter !== "all" ||
    durationFilter !== "all" ||
    monthFilter !== "all" ||
    altitudeFilter !== "all";

  const resetFilters = () => {
    setActiveRegion("all");
    setSearchQuery("");
    setDifficultyFilter("all");
    setDurationFilter("all");
    setMonthFilter("all");
    setAltitudeFilter("all");
  };

  return (
    <>
      <Header title="Explore" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-24 bg-surface">
        <div className="flex flex-col w-full gap-space-lg">
          {/* 1. Hero & Search */}
          <section className="relative w-full rounded-xl overflow-hidden shadow-md bg-primary">
            <div
              className="bg-cover bg-center w-full h-64 relative flex flex-col justify-end p-space-md"
              style={{ backgroundImage: `url('${explore.hero.imageUrl}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-transparent" />
              <div className="relative z-10 flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider font-semibold">
                  {explore.hero.tag}
                </span>
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-primary">
                  {explore.hero.title}
                </h2>
                <p className="font-body-md text-body-md text-primary-fixed/90">
                  {explore.hero.subtitle}
                </p>
              </div>
            </div>
            {/* Integrated Search Bar */}
            <div className="p-space-md bg-primary">
              <div className="flex items-center gap-space-sm bg-surface-container-lowest rounded-lg px-space-md h-12 shadow-sm">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  search
                </span>
                <input
                  className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none border-0 p-0 focus:ring-0"
                  id="trail-search"
                  placeholder="Search treks, passes, valleys..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors shrink-0"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      close
                    </span>
                  </button>
                )}
                <Link
                  href="/search"
                  aria-label="Advanced trail search"
                  className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary hover:bg-primary-fixed transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    tune
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* 2. Multi-Dimensional Filters */}
          <section className="flex flex-col gap-space-sm">
            <div
              className="flex items-center gap-space-sm overflow-x-auto pb-space-xs scrollbar-none"
              id="region-chips"
            >
              {explore.regions.map((region) => {
                const isActive = activeRegion === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setActiveRegion(region.id)}
                    className={`region-chip shrink-0 px-space-md py-space-sm rounded-full font-label-md text-label-md shadow-sm transition-colors ${
                      isActive
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                    }`}
                  >
                    {region.label}
                  </button>
                );
              })}
            </div>

            {/* Filter Dropdown Pills Row */}
            <div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs scrollbar-none">
              <div className="relative shrink-0">
                <select
                  aria-label="Filter by difficulty"
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  className="appearance-none bg-surface-container-lowest border border-outline-variant/40 rounded-full pl-3 pr-7 py-1.5 font-label-sm text-label-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary shadow-xs cursor-pointer"
                >
                  <option value="all">Difficulty ▾</option>
                  <option value="Easy-Mod">Easy-Mod</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Challenging">Challenging</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-2 text-[14px] text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
              <div className="relative shrink-0">
                <select
                  aria-label="Filter by duration"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                  className="appearance-none bg-surface-container-lowest border border-outline-variant/40 rounded-full pl-3 pr-7 py-1.5 font-label-sm text-label-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary shadow-xs cursor-pointer"
                >
                  <option value="all">Duration ▾</option>
                  <option value="1-3">1–3 Days</option>
                  <option value="4-7">4–7 Days</option>
                  <option value="8+">8+ Days</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-2 text-[14px] text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
              <div className="relative shrink-0">
                <select
                  aria-label="Filter by month"
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                  className="appearance-none bg-surface-container-lowest border border-outline-variant/40 rounded-full pl-3 pr-7 py-1.5 font-label-sm text-label-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary shadow-xs cursor-pointer"
                >
                  <option value="all">Any Month ▾</option>
                  <option value="jun">June (Early Summer)</option>
                  <option value="jul">July (Monsoon Bloom)</option>
                  <option value="aug">August (High Monsoon)</option>
                  <option value="sep">September (Clear Skies)</option>
                  <option value="oct">October (Autumn Gold)</option>
                  <option value="dec-jan">Dec–Jan (Snow Season)</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-2 text-[14px] text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
              <div className="relative shrink-0">
                <select
                  aria-label="Filter by max altitude"
                  value={altitudeFilter}
                  onChange={(e) => setAltitudeFilter(e.target.value)}
                  className="appearance-none bg-surface-container-lowest border border-outline-variant/40 rounded-full pl-3 pr-7 py-1.5 font-label-sm text-label-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary shadow-xs cursor-pointer"
                >
                  <option value="all">Max Altitude ▾</option>
                  <option value="<10k">&lt; 10,000 ft</option>
                  <option value="10k-14k">10k – 14k ft</option>
                  <option value=">14k">&gt; 14,000 ft</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-2 text-[14px] text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-semibold"
                >
                  Reset
                </button>
              )}
            </div>
          </section>

          {/* 3. Continue Your Trek Section */}
          <section className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  play_circle
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Continue Your Trek
                </h3>
              </div>
              <span className="font-label-sm text-label-sm text-secondary font-semibold bg-secondary-fixed/50 px-2 py-0.5 rounded-full">
                In Progress
              </span>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
              <div className="flex items-start justify-between gap-space-sm">
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-space-xs">
                    <Link
                      href="/trek/kedarkantha"
                      className="font-title-lg text-title-lg text-on-surface truncate hover:text-primary"
                    >
                      {explore.continueTrek.title}
                    </Link>
                    <span className="font-label-sm text-label-sm text-primary-container font-semibold">
                      {explore.continueTrek.altitude}
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {explore.continueTrek.stage}
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-primary-fixed/60 text-primary px-2 py-1 rounded-md shrink-0">
                  <span className="material-symbols-outlined text-[16px]">
                    offline_pin
                  </span>
                  <span className="font-label-sm text-label-sm">GPX Ready</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                  <span>Route Progress</span>
                  <span className="font-semibold text-primary">
                    {explore.continueTrek.progress}% Completed
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${explore.continueTrek.progress}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between pt-space-xs border-t border-outline-variant/20">
                <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    navigation
                  </span>
                  {explore.continueTrek.nextWaypoint}
                </span>
                <Link
                  href={explore.continueTrek.href}
                  className="bg-primary text-on-primary px-space-md py-1.5 rounded-lg font-label-md text-label-md flex items-center gap-1 shadow-xs hover:bg-primary-container transition-colors shrink-0"
                >
                  <span>Resume Trail</span>
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* 4. Map Section: All-India Trek Corridors */}
          <section className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  All-India Trek Corridors
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Strictly verified Indian alpine routes &amp; passes
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setUseLiveMap((v) => !v)}
                  className="font-label-sm text-label-sm text-primary bg-primary-fixed px-space-sm py-space-xs rounded-full font-semibold hover:opacity-90 transition-opacity"
                >
                  {useLiveMap ? "Live Map" : "Topo Grid"}
                </button>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col">
              {useLiveMap ? (
                <div className="relative w-full h-64">
                  <TrailMap
                    activeTrekId={activeMapTrekId}
                    onSelectTrek={(id) => {
                      setActiveMapTrekId(id);
                      const found = TREK_CATALOG.find((t) => t.id === id);
                      if (found) setSelectedPin(`${found.name} · ${found.altitude}`);
                    }}
                    heightClass="h-64 rounded-none"
                    initialZoom={4.2}
                    showControls={true}
                    showRoute={true}
                  />
                  <div className="absolute bottom-2 left-2 z-10 bg-primary/90 backdrop-blur-sm text-on-primary px-2.5 py-1 rounded-md font-label-sm text-label-sm flex items-center gap-1 pointer-events-none">
                    <span className="material-symbols-outlined text-[14px]">
                      public
                    </span>
                    <span>{selectedPin ?? "Tap a pin to focus corridor"}</span>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-60 bg-[#e7ebe5] overflow-hidden select-none">
                  <svg
                    className="absolute inset-0 w-full h-full opacity-35"
                    preserveAspectRatio="none"
                    viewBox="0 0 400 240"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M-20,40 Q80,20 180,60 T380,40 T440,70"
                      fill="none"
                      stroke="#1b4332"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M-10,90 Q90,50 190,95 T390,75 T450,110"
                      fill="none"
                      stroke="#1b4332"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M0,140 Q100,100 200,135 T400,115 T460,150"
                      fill="none"
                      stroke="#1b4332"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M-20,190 Q80,150 180,175 T380,165 T440,200"
                      fill="none"
                      stroke="#1b4332"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M110,-10 Q140,80 160,160 T180,260"
                      fill="none"
                      stroke="#3f6653"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                    <path
                      d="M260,-10 Q280,80 290,160 T310,260"
                      fill="none"
                      stroke="#3f6653"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                    <span className="font-headline-lg text-primary tracking-widest text-4xl font-black">
                      INDIA TOPO
                    </span>
                  </div>

                  {explore.corridorPins.map((pin) => (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedPin(pin.info)}
                      className={`map-pin absolute ${pin.posClass} flex items-center gap-1 bg-surface-container-lowest/95 backdrop-blur-xs text-on-surface px-2.5 py-1 rounded-full shadow-md border border-primary/20 hover:bg-primary hover:text-on-primary transition-all text-left group`}
                    >
                      <span
                        className={`material-symbols-outlined ${
                          pin.secondary ? "text-secondary" : "text-primary"
                        } group-hover:text-on-primary text-[15px]`}
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        location_on
                      </span>
                      <span className="font-label-sm text-label-sm leading-tight">
                        {pin.name}
                        <span className="text-on-surface-variant group-hover:text-primary-fixed font-normal text-[10px] block">
                          {pin.region}
                        </span>
                      </span>
                    </button>
                  ))}

                  <div className="absolute bottom-2 right-2 bg-primary/90 backdrop-blur-sm text-on-primary px-2.5 py-1 rounded-md font-label-sm text-label-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">
                      public
                    </span>
                    <span>{selectedPin ?? "Indian Corridors Verified"}</span>
                  </div>
                </div>
              )}
              <div className="p-space-md flex items-center justify-between gap-space-md bg-surface-container-lowest">
                <div className="flex flex-col min-w-0">
                  <span className="font-title-md text-title-md text-on-surface truncate">
                    Survey of India Base Grids
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Zero-signal offline tiles &amp; trail permits
                  </span>
                </div>
                <Link
                  href={`/maps/interactive?trek=${activeMapTrekId}`}
                  className="shrink-0 bg-primary text-on-primary px-space-md py-space-sm rounded-lg font-label-md text-label-md flex items-center gap-space-xs shadow-xs hover:bg-primary-container transition-colors"
                >
                  <span>Interactive India Map</span>
                  <span className="material-symbols-outlined text-[16px]">
                    map
                  </span>
                </Link>
              </div>
            </div>
          </section>

          {/* 5. Best This Month (July / Monsoon) */}
          <section className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  calendar_month
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Best This Month (July)
                </h3>
              </div>
              <Link
                href="/explore/discover"
                className="font-label-sm text-label-sm text-primary font-semibold hover:underline"
              >
                Monsoon Specials
              </Link>
            </div>
            <div className="flex gap-space-md overflow-x-auto pb-space-xs scrollbar-none">
              {explore.bestThisMonth.map((item) => (
                <Link
                  key={item.id}
                  href={`/trek/${item.id}`}
                  className="shrink-0 w-64 bg-surface-container-lowest rounded-xl overflow-hidden shadow-xs border border-outline-variant/30 flex flex-col"
                >
                  <div
                    className="relative h-28 w-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${item.imageUrl}')` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                    <span className="absolute bottom-2 left-2 text-on-primary font-label-sm text-label-sm font-semibold">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-space-sm flex flex-col gap-1">
                    <h4 className="font-title-md text-title-md text-on-surface">
                      {item.title}
                    </h4>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.location}
                    </span>
                    <div className="flex items-center justify-between pt-1 text-on-surface-variant font-label-sm text-label-sm">
                      <span>{item.altitude}</span>
                      <span className={`${item.highlightColor} font-semibold`}>
                        {item.highlight}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 6. Rich Trek Cards */}
          <section className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Curated Indian Treks
              </h3>
              <span className="font-label-md text-label-md text-primary font-semibold">
                {filteredTreks.length} Routes Available
              </span>
            </div>

            {filteredTreks.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-xl p-6 text-center shadow-sm flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[32px]">
                  filter_alt_off
                </span>
                <div>
                  <h4 className="font-title-md text-title-md text-on-surface">
                    No curated routes match these filters
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    Adjust region, month, or altitude filters to discover more trails.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-space-md" id="treks-list">
                {filteredTreks.map((trek) => {
                  const isSaved = isTrekBookmarked(trek.id);
                  return (
                    <article
                      key={trek.id}
                      className="trek-card bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col active:scale-[0.99] transition-transform"
                    >
                      <Link href={trek.href} className="relative w-full h-44 block">
                        <img
                          alt={trek.name}
                          className="w-full h-full object-cover"
                          src={trek.imageUrl}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-black/20" />
                        {trek.statusVariant === "open" ? (
                          <span className="absolute top-space-sm left-space-sm bg-primary-fixed/95 backdrop-blur-sm text-on-primary-fixed px-space-sm py-0.5 rounded-full font-label-sm text-label-sm shadow-xs flex items-center gap-1 font-semibold">
                            <span className="inline-block w-2 h-2 rounded-full bg-[#2e7d32]" />
                            {trek.status}
                          </span>
                        ) : (
                          <span className="absolute top-space-sm left-space-sm bg-secondary-fixed/95 backdrop-blur-sm text-on-secondary-fixed-variant px-space-sm py-0.5 rounded-full font-label-sm text-label-sm shadow-xs flex items-center gap-1 font-semibold">
                            <span className="inline-block w-2 h-2 rounded-full bg-secondary" />
                            {trek.status}
                          </span>
                        )}
                        <span className="absolute top-space-sm right-space-sm bg-surface/90 backdrop-blur-sm text-on-surface px-space-sm py-0.5 rounded-full font-label-sm text-label-sm font-medium">
                          {trek.season}
                        </span>
                      </Link>
                      <div className="p-space-md flex flex-col gap-space-sm">
                        <div className="flex items-start justify-between gap-space-sm">
                          <Link
                            href={trek.href}
                            className="flex flex-col min-w-0 flex-1"
                          >
                            <h4 className="font-title-lg text-title-lg text-on-surface truncate">
                              {trek.name}
                            </h4>
                            <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">
                                location_on
                              </span>
                              {trek.location}
                            </span>
                          </Link>
                          <button
                            aria-label={`Bookmark ${trek.name}`}
                            onClick={() => toggleTrekBookmark(trek.id, trek.name)}
                            className={`p-1 rounded-full hover:bg-surface-container transition-colors shrink-0 ${
                              isSaved
                                ? "text-primary"
                                : "text-on-surface-variant hover:text-primary"
                            }`}
                            type="button"
                          >
                            <span
                              className="material-symbols-outlined"
                              style={
                                isSaved
                                  ? { fontVariationSettings: "'FILL' 1" }
                                  : undefined
                              }
                            >
                              {isSaved ? "bookmark" : "bookmark_border"}
                            </span>
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-space-sm bg-surface-container-low rounded-lg p-space-sm">
                          <div className="flex flex-col">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              Difficulty
                            </span>
                            <span
                              className={`font-label-lg text-label-lg font-semibold ${
                                trek.difficultyError
                                  ? "text-error"
                                  : "text-on-surface"
                              }`}
                            >
                              {trek.difficulty}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              Duration
                            </span>
                            <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                              {trek.duration}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              Max Altitude
                            </span>
                            <span className="font-label-lg text-label-lg text-on-surface font-semibold">
                              {trek.maxAltitude}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
      <BottomNav activeTab="explore" />
    </>
  );
}
