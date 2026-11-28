"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export default function SavedVaultPage() {
  const { vaultRoutes } = sampleData.saved;
  const {
    bookmarkedTreks,
    toggleTrekBookmark,
    downloadedMapIds,
    customWaypoints,
    addWaypoint,
    collections,
    addCollection,
    showToast,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<"saved" | "waypoints">("saved");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortAsc, setSortAsc] = useState(false);
  const [showAddCollection, setShowAddCollection] = useState(false);
  const [newColTitle, setNewColTitle] = useState("");
  const [newColSubtitle, setNewColSubtitle] = useState("");
  const [showAddWp, setShowAddWp] = useState(false);
  const [wpName, setWpName] = useState("");
  const [wpAlt, setWpAlt] = useState("");
  const [wpNote, setWpNote] = useState("");

  const savedRoutes = useMemo(() => {
    const base = vaultRoutes.filter((r) => bookmarkedTreks.includes(r.id));
    const filtered = base.filter((r) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "himalayas") {
        return !r.location.toLowerCase().includes("karnataka");
      }
      if (activeFilter === "ghats") {
        return r.location.toLowerCase().includes("karnataka");
      }
      if (activeFilter === "ready") {
        return r.cacheState === "ready" || downloadedMapIds.includes(`${r.id}-map`);
      }
      if (activeFilter === "permits") {
        return r.id === "kedarkantha" || r.id === "kudremukh" || r.id === "hampta";
      }
      return true;
    });
    return sortAsc ? [...filtered].reverse() : filtered;
  }, [vaultRoutes, bookmarkedTreks, activeFilter, downloadedMapIds, sortAsc]);

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColTitle.trim()) return;
    addCollection({
      title: newColTitle.trim(),
      subtitle: newColSubtitle.trim() || "Custom India Expedition",
      count: "1 Trek",
      imageUrl: vaultRoutes[0].imageUrl,
    });
    setNewColTitle("");
    setNewColSubtitle("");
    setShowAddCollection(false);
  };

  const handleCreateWaypoint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wpName.trim()) return;
    addWaypoint({
      name: wpName.trim(),
      altitude: wpAlt.trim() || "10,200 ft",
      note: wpNote.trim() || "Custom GPS trail pin",
      icon: "pin_drop",
      badgeStyle: "bg-primary-fixed text-primary",
    });
    setWpName("");
    setWpAlt("");
    setWpNote("");
    setShowAddWp(false);
  };

  return (
    <>
      <Header title="Saved" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full pb-8">
          {/* Segmented Top Tabs */}
          <div className="w-full overflow-x-auto no-scrollbar -mx-margin px-margin pt-1 pb-3">
            <div className="flex items-center gap-space-xs p-1 bg-surface-container rounded-full min-w-max shadow-sm">
              <button
                onClick={() => setActiveTab("saved")}
                className={`px-space-md py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1.5 transition-all ${
                  activeTab === "saved"
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                type="button"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  bookmark
                </span>
                <span>Saved Treks ({bookmarkedTreks.length})</span>
              </button>
              <Link
                href="/saved/maps"
                className="px-space-md py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-md text-label-md flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  layers
                </span>
                <span>Offline Topo ({downloadedMapIds.length})</span>
              </Link>
              <button
                onClick={() => setActiveTab("waypoints")}
                className={`px-space-md py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1.5 transition-colors ${
                  activeTab === "waypoints"
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">
                  pin_drop
                </span>
                <span>Waypoints ({customWaypoints.length})</span>
              </button>
              <Link
                href="/saved/downloads"
                className="px-space-md py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-md text-label-md flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  folder_special
                </span>
                <span>Vault Manager</span>
              </Link>
            </div>
          </div>

          {/* Offline Storage Vault & Sync Widget */}
          <section className="mt-2 w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-start justify-between gap-space-sm mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">
                    cloud_sync
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-title-md text-title-md text-on-surface">
                      Storage Vault
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    NavIC / GPS Synced • {downloadedMapIds.length} offline packs
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-title-md text-title-md text-primary">
                  {(downloadedMapIds.length * 0.6).toFixed(1)} GB
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {" "}
                  / 12 GB
                </span>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden flex mb-2.5">
              <div className="h-full bg-primary" style={{ width: "58%" }} />
              <div
                className="h-full bg-secondary-container"
                style={{ width: "35%" }}
              />
              <div
                className="h-full bg-inverse-primary"
                style={{ width: "7%" }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between text-on-surface-variant font-label-sm text-label-sm pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span>Topo: 1.4 GB</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary-container shrink-0" />
                <span>3D Relief: 850 MB</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-inverse-primary shrink-0" />
                <span>Dossiers: 150 MB</span>
              </div>
            </div>
          </section>

          {activeTab === "saved" ? (
            <>
              {/* Quick Filter Pills */}
              <div className="w-full overflow-x-auto no-scrollbar -mx-margin px-margin mt-4 pb-1">
                <div className="flex items-center gap-space-xs min-w-max">
                  {[
                    { id: "all", label: `All Saved (${bookmarkedTreks.length})` },
                    { id: "himalayas", label: "Himalayas" },
                    { id: "ghats", label: "Western Ghats" },
                    { id: "ready", label: "Offline Ready", icon: "download_done" },
                    { id: "permits", label: "Permits Needed" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setActiveFilter(f.id)}
                      className={`px-3 py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1 transition-colors ${
                        activeFilter === f.id
                          ? "bg-primary text-on-primary shadow-sm"
                          : "bg-surface-container-high text-on-surface hover:bg-surface-variant"
                      }`}
                      type="button"
                    >
                      {f.icon && (
                        <span
                          className={`material-symbols-outlined text-[14px] ${
                            activeFilter === f.id ? "text-on-primary" : "text-primary"
                          }`}
                        >
                          {f.icon}
                        </span>
                      )}
                      <span>{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 mb-2">
                <button
                  type="button"
                  onClick={() => setSortAsc((s) => !s)}
                  className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    swap_vert
                  </span>
                  <span className="font-label-md text-label-md text-on-surface">
                    {sortAsc ? "Oldest First" : "Recently Added"}
                  </span>
                </button>
                <div className="flex items-center gap-1">
                  <Link
                    href="/saved/downloads"
                    aria-label="Open Vault Manager"
                    className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-on-surface"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      view_agenda
                    </span>
                  </Link>
                  <button
                    onClick={() => setShowAddCollection((v) => !v)}
                    className="h-8 px-2.5 rounded-lg bg-surface-container flex items-center gap-1 text-primary font-label-md text-label-md hover:bg-surface-container-high transition-colors"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {showAddCollection ? "close" : "add"}
                    </span>
                    <span>Collection</span>
                  </button>
                </div>
              </div>

              {showAddCollection && (
                <form
                  onSubmit={handleCreateCollection}
                  className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-3 flex flex-col gap-2"
                >
                  <span className="font-label-md text-label-md text-primary font-semibold">
                    New Expedition Collection
                  </span>
                  <input
                    className="w-full rounded-lg bg-surface-container-low px-3 py-2 font-body-md text-body-md text-on-surface border-0 focus:ring-1 focus:ring-primary"
                    placeholder="Collection title (e.g. Autumn Sikkim 2026)"
                    value={newColTitle}
                    onChange={(e) => setNewColTitle(e.target.value)}
                    required
                  />
                  <input
                    className="w-full rounded-lg bg-surface-container-low px-3 py-2 font-body-sm text-body-sm text-on-surface border-0 focus:ring-1 focus:ring-primary"
                    placeholder="Notes or region (optional)"
                    value={newColSubtitle}
                    onChange={(e) => setNewColSubtitle(e.target.value)}
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddCollection(false)}
                      className="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-label-sm font-semibold"
                    >
                      Save Collection
                    </button>
                  </div>
                </form>
              )}

              {/* Curated Collections Horizontal Scroll */}
              <section className="mt-2 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-title-md text-title-md text-on-surface">
                    Your Expeditions
                  </h2>
                  <Link
                    className="font-label-md text-label-md text-primary hover:underline"
                    href="/saved/downloads"
                  >
                    View All
                  </Link>
                </div>
                <div className="flex gap-space-sm overflow-x-auto no-scrollbar -mx-margin px-margin pb-2">
                  {collections.map((c) => (
                    <div
                      key={c.title}
                      className="w-48 shrink-0 bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col"
                    >
                      <div className="h-24 w-full relative">
                        <img
                          alt={c.title}
                          className="w-full h-full object-cover"
                          src={c.imageUrl}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface font-label-sm text-label-sm">
                          {c.count}
                        </span>
                      </div>
                      <div className="p-2.5">
                        <p className="font-title-md text-title-md text-on-surface truncate">
                          {c.title}
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                          {c.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Saved Treks Main Feed */}
              <section className="flex flex-col gap-space-md">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Saved Routes
                  </h2>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {savedRoutes.length} matching
                  </span>
                </div>

                {savedRoutes.length === 0 ? (
                  <div className="bg-surface-container-lowest rounded-xl p-6 text-center shadow-sm flex flex-col items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[32px]">
                      bookmark_border
                    </span>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      No saved routes match this filter.
                    </p>
                    <div className="flex gap-2">
                      {activeFilter !== "all" && (
                        <button
                          type="button"
                          onClick={() => setActiveFilter("all")}
                          className="px-4 py-2 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md"
                        >
                          Show All
                        </button>
                      )}
                      <Link
                        href="/explore"
                        className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md"
                      >
                        Browse Treks
                      </Link>
                    </div>
                  </div>
                ) : (
                  savedRoutes.map((route) => {
                    const isCached =
                      route.cacheState === "ready" ||
                      downloadedMapIds.includes(`${route.id}-map`);
                    return (
                      <article
                        key={route.id}
                        className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col"
                      >
                        <div className="relative h-44 w-full">
                          <img
                            alt={route.name}
                            className="w-full h-full object-cover"
                            src={route.imageUrl}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          <div
                            className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm shadow-md backdrop-blur-sm ${
                              isCached
                                ? "bg-primary/95 text-on-primary"
                                : route.cacheState === "partial"
                                ? "bg-secondary-container text-on-secondary-container"
                                : "bg-surface-container-highest text-on-surface-variant"
                            }`}
                          >
                            <span className="material-symbols-outlined text-[14px]">
                              {isCached
                                ? "check_circle"
                                : route.cacheState === "partial"
                                ? "sync_problem"
                                : "cloud_off"}
                            </span>
                            <span>{isCached ? "Offline Ready" : route.cacheBadge}</span>
                          </div>
                          <button
                            aria-label={`Remove ${route.name} from saved`}
                            onClick={() => toggleTrekBookmark(route.id, route.name)}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                            type="button"
                          >
                            <span
                              className="material-symbols-outlined text-[18px]"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              bookmark
                            </span>
                          </button>
                          <div className="absolute bottom-3 left-3 right-3 text-white">
                            <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
                              {route.location}
                            </span>
                            <h3 className="font-headline-sm text-headline-sm leading-snug">
                              {route.name}
                            </h3>
                          </div>
                        </div>
                        <div className="p-space-md flex flex-col gap-3">
                          <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-lg bg-surface-container-low text-center">
                            <div>
                              <p className="font-label-sm text-label-sm text-on-surface-variant">
                                Altitude
                              </p>
                              <p className="font-title-md text-title-md text-on-surface">
                                {route.altitude}
                              </p>
                            </div>
                            <div>
                              <p className="font-label-sm text-label-sm text-on-surface-variant">
                                Duration
                              </p>
                              <p className="font-title-md text-title-md text-on-surface">
                                {route.duration}
                              </p>
                            </div>
                            <div>
                              <p className="font-label-sm text-label-sm text-on-surface-variant">
                                Difficulty
                              </p>
                              <span
                                className={`inline-block px-1.5 py-0.5 rounded text-[11px] font-semibold ${
                                  route.difficulty === "Challenging"
                                    ? "bg-tertiary-fixed text-on-tertiary-fixed"
                                    : "bg-primary-fixed text-on-primary-fixed"
                                }`}
                              >
                                {route.difficulty}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-space-sm pt-1">
                            {isCached ? (
                              <Link
                                href={
                                  route.id === "kedarkantha"
                                    ? "/maps/navigation"
                                    : `/maps/interactive?trek=${route.id}`
                                }
                                className="flex-1 h-11 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
                              >
                                <span className="material-symbols-outlined text-[18px]">
                                  near_me
                                </span>
                                <span>Start Offline Nav</span>
                              </Link>
                            ) : (
                              <Link
                                href="/maps/download-layers"
                                className="flex-1 h-11 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
                              >
                                <span className="material-symbols-outlined text-[18px]">
                                  download_for_offline
                                </span>
                                <span>Download Offline Pack</span>
                              </Link>
                            )}
                            <Link
                              href={`/trek/${route.id}`}
                              className="h-11 px-4 rounded-lg bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors flex items-center justify-center"
                            >
                              Details
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </section>
            </>
          ) : null}

          {/* Trail Waypoints & Custom GPX Notes */}
          <section className="mt-6 bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  location_searching
                </span>
                <h3 className="font-title-md text-title-md text-on-surface">
                  Custom Waypoints &amp; Notes
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddWp((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-primary-fixed text-primary font-label-sm text-label-sm font-semibold flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[15px]">
                  {showAddWp ? "close" : "add_location_alt"}
                </span>
                <span>{showAddWp ? "Close" : "Add Pin"}</span>
              </button>
            </div>

            {showAddWp && (
              <form
                onSubmit={handleCreateWaypoint}
                className="mb-3 p-3 rounded-lg bg-surface-container-low flex flex-col gap-2"
              >
                <div className="grid grid-cols-2 gap-2">
                  <input
                    className="rounded-lg bg-surface-container-lowest px-2.5 py-1.5 font-body-sm text-body-sm text-on-surface border-0 focus:ring-1 focus:ring-primary"
                    placeholder="Waypoint name"
                    value={wpName}
                    onChange={(e) => setWpName(e.target.value)}
                    required
                  />
                  <input
                    className="rounded-lg bg-surface-container-lowest px-2.5 py-1.5 font-body-sm text-body-sm text-on-surface border-0 focus:ring-1 focus:ring-primary"
                    placeholder="Altitude (e.g. 11,400 ft)"
                    value={wpAlt}
                    onChange={(e) => setWpAlt(e.target.value)}
                  />
                </div>
                <input
                  className="rounded-lg bg-surface-container-lowest px-2.5 py-1.5 font-body-sm text-body-sm text-on-surface border-0 focus:ring-1 focus:ring-primary"
                  placeholder="Field note (spring, shelter, ridge...)"
                  value={wpNote}
                  onChange={(e) => setWpNote(e.target.value)}
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-label-sm font-semibold"
                  >
                    Save Waypoint
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-col gap-2.5">
              {customWaypoints.map((wp) => (
                <button
                  key={`${wp.name}-${wp.altitude}`}
                  type="button"
                  onClick={() => showToast(`${wp.name} • ${wp.altitude}`)}
                  className="flex items-start gap-3 p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors text-left"
                >
                  <div
                    className={`w-8 h-8 rounded-full ${wp.badgeStyle} flex items-center justify-center shrink-0 mt-0.5`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {wp.icon}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        {wp.name}
                      </p>
                      <span className="font-label-sm text-label-sm text-on-surface-variant shrink-0">
                        {wp.altitude}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      {wp.note}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <div className="mt-6 mb-2 bg-gradient-to-r from-primary to-primary-container rounded-xl p-space-md text-on-primary flex items-center justify-between gap-space-sm shadow-md">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-primary text-[22px]">
                  downloading
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-title-md text-title-md text-white truncate">
                  Cache Pending Queues
                </p>
                <p className="font-body-sm text-body-sm text-primary-fixed-dim truncate">
                  Manage offline topo &amp; satellite packs
                </p>
              </div>
            </div>
            <Link
              href="/downloads"
              className="shrink-0 px-4 py-2 rounded-lg bg-surface-container-lowest text-primary font-label-md text-label-md shadow-sm active:scale-95 transition-transform"
            >
              Download All
            </Link>
          </div>
        </div>
      </main>
      <BottomNav activeTab="saved" />
    </>
  );
}
