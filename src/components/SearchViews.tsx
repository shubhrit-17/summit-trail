"use client";

import Link from "next/link";
import { useState } from "react";
import { sampleData, searchTrekCatalog } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export type SearchFilterKey =
  | "all"
  | "passes"
  | "high-alt"
  | "monsoon"
  | "easy-mod"
  | "winter";

export function SearchMatchingContent({
  query,
  onQueryChange,
  activeFilter = "all",
  onFilterChange,
}: {
  query: string;
  onQueryChange: (val: string) => void;
  activeFilter?: SearchFilterKey;
  onFilterChange?: (val: SearchFilterKey) => void;
}) {
  const { isTrekBookmarked, toggleTrekBookmark } = useAppState();
  const [localFilter, setLocalFilter] = useState<SearchFilterKey>(activeFilter);
  const currentFilter = onFilterChange ? activeFilter : localFilter;
  const setFilter = onFilterChange ?? setLocalFilter;

  const matches = searchTrekCatalog(query, {
    minAltitudeFt: currentFilter === "high-alt" ? 12000 : undefined,
    monsoon: currentFilter === "monsoon",
    winter: currentFilter === "winter",
    difficulty: currentFilter === "easy-mod" ? "Easy-Mod" : undefined,
  });

  const filteredMatches =
    currentFilter === "passes"
      ? matches.filter(
          (m) =>
            m.name.toLowerCase().includes("pass") ||
            m.region.toLowerCase().includes("pass") ||
            m.altitudeFt >= 12500
        )
      : matches;

  const topMatch = filteredMatches[0];
  const restMatches = filteredMatches.slice(1);

  return (
    <div className="flex flex-col w-full pb-6 space-y-4">
      <section className="flex flex-col gap-2 pt-1">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 flex items-center">
            <span className="absolute left-3.5 text-on-surface-variant material-symbols-outlined text-[20px] select-none pointer-events-none">
              search
            </span>
            <input
              aria-label="Search trails"
              className="w-full h-11 pl-10 pr-10 bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl shadow-sm focus:outline-none focus:ring-0 border-0"
              placeholder="Search trails, peaks, valleys..."
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
            <button
              aria-label="Clear search input"
              onClick={() => onQueryChange("")}
              className="absolute right-2.5 w-7 h-7 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
          <Link
            href="/"
            className="h-11 px-3 flex items-center justify-center font-label-lg text-label-lg text-primary hover:text-primary-container active:scale-95 transition-all select-none"
          >
            Cancel
          </Link>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-margin px-margin">
          {[
            { id: "all" as const, label: "All Trails" },
            { id: "passes" as const, label: "Himalayan Passes" },
            { id: "high-alt" as const, label: ">12,000 ft" },
            { id: "monsoon" as const, label: "Monsoon Treks" },
            { id: "easy-mod" as const, label: "Easy-Mod" },
            { id: "winter" as const, label: "Winter Snow" },
          ].map((chip) => {
            const active = currentFilter === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => setFilter(chip.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-colors active:scale-95 flex items-center gap-1.5 ${
                  active
                    ? "bg-primary-container text-on-primary shadow-sm"
                    : "bg-surface-container-low hover:bg-surface-container text-on-surface-variant"
                }`}
                type="button"
              >
                <span>{chip.label}</span>
                {active && (
                  <span className="bg-primary/40 px-1.5 py-0.2 rounded-full text-label-sm font-label-sm">
                    {filteredMatches.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="font-title-md text-title-md text-on-surface tracking-tight">
            Matching Trails
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
            {filteredMatches.length} discovered
          </span>
        </div>
        <div className="flex items-center gap-1 text-on-surface-variant shrink-0">
          <span className="material-symbols-outlined text-[14px]">tune</span>
          <span className="font-label-sm text-label-sm">Ranked by Season</span>
        </div>
      </section>

      {topMatch ? (
        <>
          {/* Top Match Hero Card */}
          <article className="relative flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(27,67,50,0.08)]">
            <div className="relative w-full h-44 bg-surface-container">
              <img
                alt={topMatch.name}
                className="w-full h-full object-cover"
                src={topMatch.imageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm shadow-sm backdrop-blur-sm">
                    <span
                      className="material-symbols-outlined text-[13px] text-secondary-container"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      stars
                    </span>
                    Top Match
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 text-primary-container font-label-sm text-label-sm shadow-sm backdrop-blur-sm">
                    <span className="material-symbols-outlined text-[13px]">timeline</span>
                    GPX Ready
                  </span>
                </div>
                <button
                  aria-label={`Bookmark ${topMatch.name}`}
                  onClick={() => toggleTrekBookmark(topMatch.id, topMatch.name)}
                  className={`w-8 h-8 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center shadow-sm transition-transform active:scale-90 ${
                    isTrekBookmarked(topMatch.id) ? "text-secondary" : "text-primary"
                  }`}
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{
                      fontVariationSettings: isTrekBookmarked(topMatch.id)
                        ? "'FILL' 1"
                        : "'FILL' 0",
                    }}
                  >
                    {isTrekBookmarked(topMatch.id) ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-baseline justify-between text-on-primary">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-surface-variant font-semibold">
                  {topMatch.region} • {topMatch.state}
                </span>
                <span className="font-headline-sm text-headline-sm text-on-primary drop-shadow-sm font-bold">
                  {topMatch.altitude}
                </span>
              </div>
            </div>
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  {topMatch.name}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                  {topMatch.difficulty}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1 p-2.5 rounded-lg bg-surface-container-low text-center">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Duration
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-semibold">
                    {topMatch.duration}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Distance
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-semibold">
                    {topMatch.distance}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    State
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-semibold truncate">
                    {topMatch.state.split("/")[0].trim()}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Permit
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-semibold truncate">
                    {topMatch.permitRequired ? "Forest Post" : "Open"}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 text-secondary min-w-0">
                  <span className="material-symbols-outlined text-[16px] shrink-0">
                    calendar_month
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold truncate">
                    {topMatch.season}
                  </span>
                </div>
                <Link
                  className="inline-flex items-center gap-0.5 text-primary-container hover:text-primary font-label-lg text-label-lg group shrink-0"
                  href={`/trek/${topMatch.id}`}
                >
                  <span>Explore Guide</span>
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                    chevron_right
                  </span>
                </Link>
              </div>
            </div>
          </article>

          <section className="flex flex-col gap-3">
            {restMatches.map((item) => {
              const saved = isTrekBookmarked(item.id);
              return (
                <article
                  key={item.id}
                  className="flex bg-surface-container-lowest rounded-xl p-3 gap-3 shadow-sm active:scale-[0.99] transition-transform"
                >
                  <Link
                    href={`/trek/${item.id}`}
                    className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-container"
                  >
                    <img
                      alt={item.name}
                      className="w-full h-full object-cover"
                      src={item.imageUrl}
                    />
                    <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm text-on-primary font-label-sm text-[10px]">
                      {item.altitude}
                    </div>
                  </Link>
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-1">
                        <Link
                          href={`/trek/${item.id}`}
                          className="font-title-md text-title-md text-on-surface truncate hover:text-primary"
                        >
                          {item.name}
                        </Link>
                        <button
                          aria-label={`Bookmark ${item.name}`}
                          onClick={() => toggleTrekBookmark(item.id, item.name)}
                          className={`shrink-0 ${
                            saved
                              ? "text-secondary"
                              : "text-on-surface-variant hover:text-primary"
                          }`}
                          type="button"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{
                              fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0",
                            }}
                          >
                            {saved ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm ${
                            item.difficulty === "Challenging"
                              ? "bg-secondary-fixed text-on-secondary-fixed"
                              : "bg-primary-fixed text-on-primary-fixed-variant"
                          }`}
                        >
                          {item.difficulty}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                          {item.duration}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-0.5 pt-1">
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        {item.region} • {item.state} • {item.distance}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        </>
      ) : (
        <div className="bg-surface-container-lowest rounded-xl p-6 text-center shadow-sm flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-primary text-[32px]">
            explore_off
          </span>
          <p className="font-body-md text-body-md text-on-surface-variant">
            No routes match this filter combination.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter("all");
              onQueryChange("");
            }}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md"
          >
            Reset Search &amp; Filters
          </button>
        </div>
      )}

      <div className="relative w-full rounded-xl overflow-hidden bg-surface-container-low p-3.5 shadow-sm mt-1">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0 shadow-sm">
              <span className="material-symbols-outlined text-[20px]">
                explore_nearby
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <h5 className="font-title-md text-title-md text-on-surface truncate">
                Map View for &quot;{query || "India Treks"}&quot;
              </h5>
              <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                {filteredMatches.length} pins across Indian mountain corridors
              </p>
            </div>
          </div>
          <Link
            href={topMatch ? `/maps/interactive?trek=${topMatch.id}` : "/maps"}
            className="h-9 px-4 rounded-lg bg-primary text-on-primary font-label-md text-label-md shrink-0 shadow-sm hover:bg-primary-container active:scale-95 transition-all flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">map</span>
            <span>Open Map</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SearchNoResultsContent({
  query,
  onQueryChange,
  onResetFilters,
}: {
  query: string;
  onQueryChange: (val: string) => void;
  onResetFilters?: () => void;
}) {
  const { popularAlternatives } = sampleData.search;
  const { isTrekBookmarked, toggleTrekBookmark } = useAppState();

  const altIds: Record<string, string> = {
    "Kedarkantha Summit": "kedarkantha",
    "Valley of Flowers": "vof",
    "Hampta Pass": "hampta",
  };

  return (
    <div className="flex flex-col w-full pb-6 space-y-5">
      <section className="flex items-center gap-space-sm w-full">
        <div className="relative flex-1 flex items-center bg-surface-container-lowest rounded-xl shadow-sm px-space-md py-2.5">
          <span className="material-symbols-outlined text-primary text-[20px] mr-2 shrink-0">
            search
          </span>
          <input
            aria-label="Search trails"
            className="w-full bg-transparent font-body-md text-body-md text-on-surface focus:outline-none placeholder:text-outline border-0 p-0 focus:ring-0"
            placeholder="Search by peak, pass, or state..."
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          <button
            aria-label="Clear search input"
            onClick={() => onQueryChange("")}
            className="w-7 h-7 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors ml-1 shrink-0"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
        <Link
          href="/"
          className="font-label-lg text-label-lg text-primary hover:opacity-80 transition-opacity px-1 py-2 shrink-0"
        >
          Cancel
        </Link>
      </section>

      <div className="flex flex-col items-center text-center bg-surface-container-lowest rounded-xl p-6 shadow-sm">
        <div className="relative w-20 h-20 rounded-full bg-primary-fixed flex items-center justify-center mb-4 text-primary">
          <div className="absolute inset-0 rounded-full bg-primary-fixed-dim/40 animate-ping opacity-25" />
          <div className="relative w-14 h-14 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-primary text-[32px]">
              explore_off
            </span>
          </div>
        </div>
        <h2 className="font-headline-sm text-headline-sm text-on-surface mb-2">
          No matching trails found
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-6">
          We couldn&apos;t find any treks matching{" "}
          <span className="font-title-md text-on-surface">“{query}”</span> with
          your active altitude and seasonal filters.
        </p>
        <div className="flex flex-col w-full gap-3">
          <button
            onClick={() => {
              onResetFilters?.();
              onQueryChange("");
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-95 shadow-sm active:scale-[0.99] transition-all"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">
              restart_alt
            </span>
            <span>Clear All Filters</span>
          </button>
          <Link
            href="/"
            className="w-full py-2.5 px-4 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors inline-flex items-center justify-center gap-1"
          >
            <span>Browse All India Treks</span>
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>

      <div className="bg-surface-container-low rounded-xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[16px]">
              tips_and_updates
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-on-surface">
            Search Suggestions &amp; Tips
          </h3>
        </div>
        <ul className="space-y-2.5">
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Check for spelling variations (e.g., search{" "}
              <button
                onClick={() => onQueryChange("Kedarkantha")}
                className="text-primary font-title-md underline decoration-primary/40 inline"
                type="button"
              >
                Kedarkantha
              </button>{" "}
              instead of “Kedarxyz”).
            </p>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Try broad Himalayan valleys:{" "}
              <button
                onClick={() => onQueryChange("Garhwal")}
                className="text-primary font-title-md underline decoration-primary/40 inline"
                type="button"
              >
                Garhwal
              </button>
              ,{" "}
              <button
                onClick={() => onQueryChange("Himachal")}
                className="text-primary font-title-md underline decoration-primary/40 inline"
                type="button"
              >
                Himachal
              </button>
              , or{" "}
              <button
                onClick={() => onQueryChange("Sikkim")}
                className="text-primary font-title-md underline decoration-primary/40 inline"
                type="button"
              >
                Sikkim
              </button>
              .
            </p>
          </li>
        </ul>
      </div>

      <section className="flex flex-col space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-title-lg text-title-lg text-on-surface">
            Popular Trails You Might Like
          </h3>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            Top Rated
          </span>
        </div>
        {popularAlternatives.map((item) => {
          const id = altIds[item.title] ?? "kedarkantha";
          const saved = isTrekBookmarked(id);
          return (
            <article
              key={item.title}
              className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col"
            >
              <Link href={`/trek/${id}`} className="relative w-full h-36 bg-surface-container block">
                <img
                  alt={item.title}
                  className="w-full h-full object-cover"
                  src={item.imageUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm">
                    {item.difficulty}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                    {item.status}
                  </span>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-on-primary">
                  <span className="font-label-sm text-label-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">
                      location_on
                    </span>
                    {item.location}
                  </span>
                  <span className="font-label-sm text-label-sm bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-sm">
                    {item.duration}
                  </span>
                </div>
              </Link>
              <div className="p-4 flex flex-col space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/trek/${id}`} className="min-w-0 flex-1">
                    <h4 className="font-title-lg text-title-lg text-on-surface hover:text-primary">
                      {item.title}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </Link>
                  <button
                    aria-label={`Bookmark ${item.title}`}
                    onClick={() => toggleTrekBookmark(id, item.title)}
                    className={`w-8 h-8 rounded-full bg-surface-container flex items-center justify-center transition-colors shrink-0 ${
                      saved ? "text-primary" : "text-on-surface-variant hover:text-primary"
                    }`}
                    type="button"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{ fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      {saved ? "bookmark" : "bookmark_border"}
                    </span>
                  </button>
                </div>
                <div className="flex items-center gap-4 pt-1 text-on-surface-variant font-label-sm text-label-sm">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      landscape
                    </span>
                    <span>{item.altitude}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      straighten
                    </span>
                    <span>{item.distance}</span>
                  </div>
                  <div className="flex items-center gap-1 ml-auto text-secondary">
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span className="font-title-md text-on-surface">
                      {item.rating}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="bg-surface-container-high rounded-xl p-4 flex items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]">
              alt_route
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <h4 className="font-title-md text-title-md text-on-surface truncate">
              Planning a custom route?
            </h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
              Request an unlisted trail GPX guide
            </p>
          </div>
        </div>
        <Link
          href="/maps/download-layers"
          className="px-3 py-2 rounded-lg bg-surface-container-lowest text-primary font-label-sm text-label-sm shadow-sm hover:bg-surface transition-colors shrink-0"
        >
          Request GPX
        </Link>
      </section>
    </div>
  );
}
