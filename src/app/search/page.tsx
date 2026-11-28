"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import {
  SearchMatchingContent,
  SearchNoResultsContent,
  type SearchFilterKey,
} from "@/components/SearchViews";
import { sampleData, searchTrekCatalog } from "@/data";

export default function SearchPage() {
  const { search } = sampleData;
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<SearchFilterKey>("all");
  const [recents, setRecents] = useState(search.recentSearches);

  const normalized = query.trim();
  const hasSearchOrFilter = normalized.length > 0 || activeFilter !== "all";
  const results = searchTrekCatalog(query, {
    minAltitudeFt: activeFilter === "high-alt" ? 12000 : undefined,
    monsoon: activeFilter === "monsoon",
    winter: activeFilter === "winter",
    difficulty: activeFilter === "easy-mod" ? "Easy-Mod" : undefined,
  });
  const filteredResults =
    activeFilter === "passes"
      ? results.filter(
          (m) =>
            m.name.toLowerCase().includes("pass") ||
            m.region.toLowerCase().includes("pass") ||
            m.altitudeFt >= 12500
        )
      : results;

  const isMatching = hasSearchOrFilter && filteredResults.length > 0;
  const isNoResults = hasSearchOrFilter && filteredResults.length === 0;

  return (
    <>
      <Header title="Explore" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        {isMatching ? (
          <SearchMatchingContent
            query={query}
            onQueryChange={setQuery}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        ) : isNoResults ? (
          <SearchNoResultsContent
            query={query}
            onQueryChange={setQuery}
            onResetFilters={() => setActiveFilter("all")}
          />
        ) : (
          <div className="flex flex-col w-full pb-6">
            <div className="flex items-center gap-space-sm pt-space-xs pb-space-sm">
              <div className="relative flex-1 flex items-center">
                <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px] pointer-events-none">
                  search
                </span>
                <input
                  aria-label="Search treks, passes, valleys"
                  className="w-full h-11 pl-10 pr-9 bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-container border-0"
                  placeholder="Search treks, passes, valleys..."
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    aria-label="Clear text"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 w-6 h-6 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface opacity-70 hover:opacity-100 transition-opacity"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      close
                    </span>
                  </button>
                )}
              </div>
              <Link
                href="/"
                className="text-primary font-label-lg text-label-lg px-space-xs py-2 hover:opacity-80 active:scale-95 transition-all shrink-0"
              >
                Cancel
              </Link>
            </div>

            <div className="-mx-margin px-margin overflow-x-auto flex items-center gap-space-xs no-scrollbar pb-space-md pt-space-xs">
              {[
                { id: "all" as const, label: "All Trails", icon: "tune", filled: true },
                { id: "passes" as const, label: "Himalayan Passes" },
                { id: "high-alt" as const, label: ">12,000 ft", icon: "altitude", iconClass: "text-secondary" },
                { id: "monsoon" as const, label: "Monsoon Treks", icon: "rainy", iconClass: "text-on-primary-container" },
                { id: "easy-mod" as const, label: "Easy / Moderate" },
                { id: "winter" as const, label: "Winter Snow", icon: "ac_unit", iconClass: "text-outline" },
              ].map((chip) => {
                const active = activeFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    onClick={() => setActiveFilter(chip.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label-md text-label-md shrink-0 transition-colors active:scale-95 ${
                      active
                        ? "bg-primary-container text-on-primary shadow-sm"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                    }`}
                    type="button"
                  >
                    {chip.icon && (
                      <span
                        className={`material-symbols-outlined text-[15px] ${
                          active ? "" : chip.iconClass ?? ""
                        }`}
                        style={
                          chip.filled ? { fontVariationSettings: "'FILL' 1" } : undefined
                        }
                      >
                        {chip.icon}
                      </span>
                    )}
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-space-lg">
              <section className="flex flex-col">
                <div className="flex items-center justify-between pb-space-xs">
                  <h2 className="font-title-md text-title-md text-on-surface flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-outline text-[18px]">
                      history
                    </span>
                    <span>Recent Searches</span>
                  </h2>
                  {recents.length > 0 && (
                    <button
                      onClick={() => setRecents([])}
                      className="font-label-sm text-label-sm text-secondary hover:text-on-secondary-container transition-colors py-1 px-2 -mr-2 rounded"
                      type="button"
                    >
                      Clear All
                    </button>
                  )}
                </div>
                <div className="flex flex-col divide-y-0 rounded-xl bg-surface-container-lowest shadow-sm mt-space-xs overflow-hidden">
                  {recents.length === 0 ? (
                    <div className="p-6 text-center text-on-surface-variant font-body-sm text-body-sm flex flex-col items-center gap-1">
                      <span className="material-symbols-outlined text-outline text-[22px]">
                        history_toggle_off
                      </span>
                      <span>No recent trail searches</span>
                    </div>
                  ) : (
                    recents.map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setQuery(item.query)}
                        className="group flex items-center justify-between p-3.5 hover:bg-surface-container-low transition-colors text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-2">
                          <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center shrink-0 text-on-surface-variant group-hover:bg-primary-fixed group-hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-[18px]">
                              schedule
                            </span>
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-title-md text-title-md text-on-surface truncate group-hover:text-primary transition-colors">
                              {item.title}
                            </span>
                            <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                              {item.subtitle}
                            </span>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-outline-variant text-[18px] group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                          north_east
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </section>

              <section className="flex flex-col">
                <div className="flex items-center justify-between pb-space-xs">
                  <h2 className="font-title-md text-title-md text-on-surface flex items-center gap-1.5">
                    <span
                      className="material-symbols-outlined text-secondary-container text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      local_fire_department
                    </span>
                    <span>Trending in India Right Now</span>
                  </h2>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Live Insights
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-space-xs">
                  {search.trending.map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setQuery(t.query)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md shadow-sm hover:bg-secondary-fixed/40 transition-colors"
                    >
                      {t.rank ? (
                        <span
                          className={`w-4 h-4 rounded-full font-label-sm text-[10px] flex items-center justify-center font-bold ${
                            t.rank === 1
                              ? "bg-secondary text-on-secondary"
                              : "bg-secondary-container text-on-primary"
                          }`}
                        >
                          {t.rank}
                        </span>
                      ) : (
                        <span className="material-symbols-outlined text-[15px] text-primary-container">
                          {t.icon}
                        </span>
                      )}
                      <span>{t.name}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="flex flex-col">
                <div className="flex items-center justify-between pb-space-xs">
                  <h2 className="font-title-md text-title-md text-on-surface flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      category
                    </span>
                    <span>Explore by Style &amp; Region</span>
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-space-sm mt-space-xs">
                  {search.styles.map((style) => (
                    <Link
                      key={style.title}
                      href="/search/discovery"
                      className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-surface-container shadow-sm flex flex-col justify-end p-3 transition-transform"
                    >
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url('${style.imageUrl}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent" />
                      <div className="relative z-10 flex flex-col min-w-0">
                        <span className="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider">
                          {style.tag}
                        </span>
                        <span className="font-title-md text-title-md text-on-primary leading-tight mt-0.5">
                          {style.title}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <div className="rounded-xl bg-surface-container-low p-4 flex items-start gap-3 mt-space-xs">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[18px]">
                    lightbulb
                  </span>
                </div>
                <div className="flex flex-col">
                  <h4 className="font-title-md text-title-md text-on-surface">
                    Offline Trail Maps Ready
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Search by altitude, state, or pass name. Any route can be
                    downloaded for zero-connectivity trekking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <BottomNav activeTab="explore" />
    </>
  );
}
