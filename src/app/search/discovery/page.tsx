"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";

export default function SearchDiscoveryPage() {
  const { search } = sampleData;
  const [query, setQuery] = useState("Kedar");
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({
    kedarkantha: true,
  });

  const toggleBookmark = (id: string) =>
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <Header title="Explore" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full pb-10">
          {/* Search Bar Header & Active Control Zone */}
          <section className="flex flex-col gap-space-sm pt-space-xs">
            <div className="flex items-center gap-space-sm w-full">
              <div className="relative flex-1 flex items-center bg-surface-container-lowest rounded-full shadow-[0_2px_12px_rgba(27,67,50,0.06)] px-space-md py-2.5 transition-all">
                <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                  search
                </span>
                <input
                  className="w-full bg-transparent px-space-xs font-body-md text-body-md text-on-surface focus:outline-none placeholder:text-outline border-0 focus:ring-0"
                  placeholder="Search by mountain, pass, or state..."
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button
                  aria-label="Clear input"
                  onClick={() => setQuery("")}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-outline hover:text-on-surface bg-surface-container hover:bg-surface-container-high transition-all shrink-0 ${
                    query ? "opacity-100" : "opacity-30"
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    close
                  </span>
                </button>
              </div>
              <Link
                href="/search"
                className="px-space-sm py-2 text-primary font-label-lg text-label-lg hover:opacity-80 active:scale-95 transition-transform shrink-0"
              >
                Cancel
              </Link>
            </div>

            <div className="flex items-center gap-space-xs overflow-x-auto no-scrollbar py-1 -mx-margin px-margin">
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-on-primary font-label-md text-label-md shrink-0 shadow-sm shadow-primary/20"
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[15px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  tune
                </span>
                <span>All Trails</span>
              </button>
              <button
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md shrink-0 hover:bg-surface-container-high transition-colors"
                type="button"
              >
                <span>Himalayan Passes</span>
              </button>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md shrink-0 hover:bg-surface-container-high transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-secondary text-[14px]">
                  landscape
                </span>
                <span>&gt;12,000 ft</span>
              </button>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md shrink-0 hover:bg-surface-container-high transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[14px]">
                  water_drop
                </span>
                <span>Monsoon Treks</span>
              </button>
              <button
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md shrink-0 hover:bg-surface-container-high transition-colors"
                type="button"
              >
                <span>Beginner Friendly</span>
              </button>
              <button
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md shrink-0 hover:bg-surface-container-high transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[14px]">
                  verified
                </span>
                <span>Permit Free</span>
              </button>
            </div>
          </section>

          {/* Interactive Elevation & Offline Filter Bar Banner */}
          <section className="mt-space-md bg-surface-container-low rounded-xl p-space-md shadow-[0_2px_8px_rgba(27,67,50,0.04)] flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="w-2 h-2 rounded-full bg-secondary-container" />
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Garhwal &amp; Kumaon Range
                </span>
              </div>
              <div className="flex items-center gap-1 bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded-full font-label-sm text-label-sm">
                <span
                  className="material-symbols-outlined text-[13px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  download_done
                </span>
                <span>24 Offline Topos</span>
              </div>
            </div>
            <div className="relative w-full h-10 bg-surface-container rounded-lg overflow-hidden flex items-end px-2">
              <svg
                className="w-full h-8 text-on-primary-container/40"
                fill="currentColor"
                preserveAspectRatio="none"
                viewBox="0 0 300 40"
              >
                <path d="M0,40 L0,32 Q35,8 70,22 T140,12 T210,28 T280,6 L300,18 L300,40 Z" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-between px-3 text-on-surface-variant font-label-sm text-label-sm">
                <span>6,400 ft Base</span>
                <span className="text-secondary font-semibold">
                  Ridge Peak 15,500 ft
                </span>
              </div>
            </div>
          </section>

          {/* Recent Searches & India Trending Section */}
          <section className="mt-space-lg flex flex-col gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center justify-between px-0.5">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Recent Searches
                </span>
                <button
                  onClick={() => setQuery("")}
                  className="font-label-sm text-label-sm text-outline hover:text-primary transition-colors"
                  type="button"
                >
                  Clear All
                </button>
              </div>
              <div className="flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
                {search.recentSearches.slice(0, 3).map((rec, idx) => (
                  <div key={rec.title}>
                    <button
                      type="button"
                      onClick={() => setQuery(rec.query)}
                      className="w-full flex items-center justify-between p-space-md hover:bg-surface-container-low transition-colors cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-space-sm min-w-0">
                        <span className="material-symbols-outlined text-outline text-[18px] shrink-0">
                          history
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-title-md text-title-md text-on-surface truncate">
                            {rec.title}
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                            {rec.subtitle}
                          </span>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-outline-variant text-[18px]">
                        north_west
                      </span>
                    </button>
                    {idx < 2 && (
                      <div className="h-[1px] bg-surface-container-highest mx-space-md" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-space-xs">
              <div className="flex items-center gap-1.5 px-0.5">
                <span
                  className="material-symbols-outlined text-secondary text-[18px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  local_fire_department
                </span>
                <span className="font-label-lg text-label-lg text-on-surface">
                  Trending in India Right Now
                </span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {search.trending.slice(0, 5).map((t) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setQuery(t.query)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-primary-fixed hover:text-on-primary-fixed transition-all"
                  >
                    <span>{t.name.replace(" (Monsoon)", "")}</span>
                    {t.rank && (
                      <span className="text-secondary font-label-sm text-label-sm">
                        #{t.rank}
                      </span>
                    )}
                    {!t.rank && t.name.includes("Monsoon") && (
                      <span className="text-on-surface-variant font-label-sm text-label-sm">
                        Monsoon
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Live Query Results matching 'Kedar' */}
          <section className="mt-space-xl flex flex-col gap-space-md">
            <div className="flex items-center justify-between px-0.5">
              <div className="flex items-center gap-space-xs">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Matching Trails
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                  3 discovered
                </span>
              </div>
              <span className="font-label-sm text-label-sm text-primary font-semibold">
                Ranked by Season
              </span>
            </div>

            {/* Top Result Card: Kedarkantha Summit */}
            <article className="flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(27,67,50,0.06)] transition-transform hover:-translate-y-0.5">
              <div className="relative w-full h-44 bg-surface-container">
                <img
                  alt="Kedarkantha Summit"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARKfkm5cIKqxPADhofwOsmW7SvcVr2Nzrh6Z_Vk-_40QyqT1krC3c-BheYL7B-_K_ONkkqaq2AtoHUawkrAbP-EKb56tgFCEjFxnd050rtu9f6d0qTmov0nUxFsIP5H2BiTUFBMWYXHpry4Ta2GqIIH23Q23EIssXYgn-zrd51MSK9V3pGN8UpcAUwailZafY1bIFnC9_NdsCE54HYlMNeMF04LipIpjuheTe4Og0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                <div className="absolute top-space-sm left-space-sm flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-surface/90 backdrop-blur-md text-primary font-label-sm text-label-sm shadow-sm flex items-center gap-1">
                    <span
                      className="material-symbols-outlined text-[13px] text-primary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      stars
                    </span>
                    Top Match
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-primary-fixed/90 backdrop-blur-md text-on-primary-fixed font-label-sm text-label-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[13px]">
                      offline_bolt
                    </span>
                    GPX Ready
                  </span>
                </div>
                <button
                  aria-label="Save to bookmarks"
                  onClick={() => toggleBookmark("kedarkantha")}
                  className="absolute top-space-sm right-space-sm w-9 h-9 rounded-full bg-surface/90 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:scale-105 active:scale-95 transition-all"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={
                      bookmarked.kedarkantha
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                  >
                    {bookmarked.kedarkantha ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
                <div className="absolute bottom-space-sm left-space-sm right-space-sm flex justify-between items-end text-on-primary">
                  <div>
                    <span className="font-label-sm text-label-sm text-inverse-primary uppercase tracking-wider">
                      Garhwal Himalayas
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-primary leading-tight">
                      Kedarkantha Summit
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-title-lg text-title-lg text-secondary-fixed">
                      12,500 ft
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/trek/kedarkantha"
                className="p-space-md flex flex-col gap-space-sm"
              >
                <div className="grid grid-cols-4 gap-2 bg-surface-container-low rounded-lg p-2.5 text-center">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-outline">
                      Duration
                    </span>
                    <span className="font-label-lg text-label-lg text-on-surface">
                      4-5 Days
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-outline">
                      Difficulty
                    </span>
                    <span className="font-label-lg text-label-lg text-primary">
                      Moderate
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-outline">
                      Distance
                    </span>
                    <span className="font-label-lg text-label-lg text-on-surface">
                      20 km
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-outline">
                      Permit
                    </span>
                    <span className="font-label-lg text-label-lg text-primary-container">
                      Govind NP
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      ac_unit
                    </span>
                    <span className="font-body-sm text-body-sm">
                      Prime Winter Snow: Dec - Apr
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-primary font-label-md text-label-md">
                    <span>Explore Guide</span>
                    <span className="material-symbols-outlined text-[16px]">
                      chevron_right
                    </span>
                  </div>
                </div>
              </Link>
            </article>

            {/* Result Card 2: Kedartal */}
            <article className="flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-space-md flex gap-space-md items-start">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-container">
                  <img
                    alt="Kedartal"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNLUo71plThKiDghJjQxPPrfUt2FH5x0pFHK1wRTcdxPTqulI0zEIZOglDIBsDp4Rs7DxCOBP8Su9jXEErJM_TbWPH4zieZt6iI_XWTSs5j2XAOZaXvggTYfPysslZZMsMXwgP6ZuNUSXbUGNa3tdmsxF2fmN6ceweW0_4fC33u_9xQHABRh4v6GfV7lXmdQGyXU_sW5eepNX0W1V9eyADgHARzNy6Eaam5Iw784A"
                  />
                  <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-surface/90 font-label-sm text-label-sm text-primary">
                    6 Days
                  </span>
                </div>
                <div className="flex flex-col min-w-0 flex-1 justify-between h-24">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase">
                        Gangotri Glacier Zone
                      </span>
                      <span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-bold">
                        Challenging
                      </span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface truncate mt-0.5">
                      Kedartal (Shiva&apos;s Lake)
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      Climb to 15,500 ft • Mt Thalaysagar Views
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px] text-primary">
                        verified_user
                      </span>
                      <span>IMF Permit Required</span>
                    </div>
                    <button
                      aria-label="Bookmark Kedartal"
                      onClick={() => toggleBookmark("kedartal")}
                      className="text-outline hover:text-primary"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {bookmarked.kedartal ? "bookmark" : "bookmark_border"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Result Card 3: Har Ki Dun */}
            <article className="flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-space-md flex gap-space-md items-start">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0 bg-surface-container">
                  <img
                    alt="Har Ki Dun"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcqROH-wNNEGLdBKqSM1wqtnIF_mpi9cHHwd8zZ8qE6MlPx4XzCO7WpMvBiDceP-38CXxwSFwVXkRxOd5coxNGHHw1WQ4JeOtXLh2_5zIn6c2gQdg6qLd-cbHe_rVGD0DPtBo_1JgVd3aVtekVzLMTsZ0mNNT7PimJTNeV_danZCk4Tva0BWnboBmBvzhWwCJn2YTkHzvyr4S2MxOyFlYdRkrD3WUe4zp6FdnCn3k"
                  />
                  <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-surface/90 font-label-sm text-label-sm text-primary">
                    7 Days
                  </span>
                </div>
                <div className="flex flex-col min-w-0 flex-1 justify-between h-24">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Tons Valley • 11,800 ft
                      </span>
                      <span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-surface-container-high text-primary font-semibold">
                        Moderate
                      </span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface truncate mt-0.5">
                      Har Ki Dun &amp; Ruinsara Tal
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      Valley of Gods • Ancient Alpine Culture
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px] text-secondary">
                        park
                      </span>
                      <span>Autumn &amp; Spring Best</span>
                    </div>
                    <button
                      aria-label="Bookmark Har Ki Dun"
                      onClick={() => toggleBookmark("hkd")}
                      className="text-outline hover:text-primary"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {bookmarked.hkd ? "bookmark" : "bookmark_border"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </section>

          <section className="mt-space-lg bg-surface-container rounded-xl p-space-md flex items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-sm min-w-0">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  map
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-title-md text-on-surface truncate">
                  Map View for &quot;{query || "Kedar"}&quot;
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  Explore contour lines &amp; ridge passes
                </span>
              </div>
            </div>
            <Link
              href="/maps"
              className="px-3.5 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-sm shrink-0 hover:bg-primary-container active:scale-95 transition-all"
            >
              Open Map
            </Link>
          </section>
        </div>
      </main>
      <BottomNav activeTab="explore" />
    </>
  );
}
