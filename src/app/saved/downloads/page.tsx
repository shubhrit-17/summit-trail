"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export default function SavedDownloadsPage() {
  const { vaultRoutes, offlineMapsList } = sampleData.saved;
  const {
    bookmarkedTreks,
    toggleTrekBookmark,
    downloadedMapIds,
    removeDownloadedMap,
    updatedMapIds,
    markMapUpdated,
  } = useAppState();

  const [mainTab, setMainTab] = useState<"saved" | "offline">("saved");
  const [sortBy, setSortBy] = useState<"recent" | "difficulty" | "season">("recent");
  const [regionFilter, setRegionFilter] = useState<"all" | "himalayas" | "ghats">("all");
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const savedList = useMemo(() => {
    const base = vaultRoutes.filter((r) => bookmarkedTreks.includes(r.id));
    const byRegion = base.filter((r) => {
      if (regionFilter === "all") return true;
      const isGhats = r.location.toLowerCase().includes("karnataka");
      return regionFilter === "ghats" ? isGhats : !isGhats;
    });
    if (sortBy === "difficulty") {
      const rank: Record<string, number> = { "Easy-Mod": 1, Moderate: 2, Challenging: 3 };
      return [...byRegion].sort((a, b) => (rank[a.difficulty] ?? 2) - (rank[b.difficulty] ?? 2));
    }
    if (sortBy === "season") {
      return [...byRegion].sort((a, b) => a.name.localeCompare(b.name));
    }
    return byRegion;
  }, [vaultRoutes, bookmarkedTreks, regionFilter, sortBy]);

  const offlineList = useMemo(
    () => offlineMapsList.filter((m) => downloadedMapIds.includes(m.id)),
    [offlineMapsList, downloadedMapIds]
  );

  const deleteTarget = offlineList.find((m) => m.id === deleteTargetId) ?? null;

  return (
    <>
      <Header title="Saved" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full">
          {/* Interactive View Switcher */}
          <section className="flex flex-col gap-space-sm mb-space-md">
            <div className="w-full bg-surface-container-high p-space-xs rounded-xl flex items-center justify-between shadow-sm">
              <button
                onClick={() => setMainTab("saved")}
                className={`flex-1 py-space-sm px-space-xs rounded-lg font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-space-xs ${
                  mainTab === "saved"
                    ? "bg-surface-container-lowest text-primary shadow-sm font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  bookmark
                </span>
                <span>Saved Treks</span>
                <span
                  className={`text-label-sm font-label-sm px-2 py-0.5 rounded-full ${
                    mainTab === "saved"
                      ? "bg-primary-container text-on-primary"
                      : "bg-surface-variant text-on-surface-variant"
                  }`}
                >
                  {bookmarkedTreks.length}
                </span>
              </button>
              <button
                onClick={() => setMainTab("offline")}
                className={`flex-1 py-space-sm px-space-xs rounded-lg font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-space-xs ${
                  mainTab === "offline"
                    ? "bg-surface-container-lowest text-primary shadow-sm font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  download_for_offline
                </span>
                <span>Offline Maps</span>
                <span
                  className={`text-label-sm font-label-sm px-2 py-0.5 rounded-full ${
                    mainTab === "offline"
                      ? "bg-primary-container text-on-primary"
                      : "bg-surface-variant text-on-surface-variant"
                  }`}
                >
                  {offlineList.length}
                </span>
              </button>
            </div>
          </section>

          {/* TAB 1: SAVED TREKS VIEW */}
          {mainTab === "saved" && (
            <section className="flex flex-col gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between gap-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      swap_vert
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      Sort:
                    </span>
                  </div>
                  <div className="flex items-center gap-space-xs overflow-x-auto no-scrollbar">
                    {[
                      { id: "recent" as const, label: "Recently Saved" },
                      { id: "difficulty" as const, label: "Difficulty" },
                      { id: "season" as const, label: "A–Z Name" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSortBy(opt.id)}
                        className={`px-space-sm py-1 rounded-full font-label-sm text-label-sm shrink-0 ${
                          sortBy === opt.id
                            ? "bg-primary-container text-on-primary shadow-sm"
                            : "bg-surface-container text-on-surface-variant hover:text-on-surface"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-space-xs overflow-x-auto py-1">
                  {[
                    { id: "all" as const, label: "All Treks" },
                    { id: "himalayas" as const, label: "Himalayas" },
                    { id: "ghats" as const, label: "Western Ghats" },
                  ].map((reg) => (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setRegionFilter(reg.id)}
                      className={`px-3 py-1.5 rounded-full font-label-md text-label-md shrink-0 flex items-center gap-1 ${
                        regionFilter === reg.id
                          ? "bg-primary text-on-primary shadow-sm"
                          : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                      }`}
                    >
                      <span>{reg.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {savedList.length > 0 ? (
                <div className="flex flex-col gap-space-md">
                  {savedList.map((route) => (
                    <article
                      key={route.id}
                      className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(27,67,50,0.06)] flex flex-col transition-all"
                    >
                      <div className="relative h-48 w-full">
                        <img
                          alt={route.name}
                          className="w-full h-full object-cover"
                          src={route.imageUrl}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-black/30" />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm shadow-sm font-semibold">
                            {route.difficulty}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm backdrop-blur-md flex items-center gap-1 font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                            Open &amp; Trekable
                          </span>
                        </div>
                        <button
                          aria-label={`Remove ${route.name} from saved`}
                          onClick={() => toggleTrekBookmark(route.id, route.name)}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-md flex items-center justify-center text-primary shadow-sm active:scale-90 transition-transform"
                          type="button"
                        >
                          <span
                            className="material-symbols-outlined text-[20px]"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            bookmark
                          </span>
                        </button>
                        <div className="absolute bottom-3 left-3 right-3 text-on-primary">
                          <h2 className="font-headline-sm text-headline-sm text-on-primary leading-tight">
                            {route.name}
                          </h2>
                          <p className="font-body-sm text-body-sm text-primary-fixed-dim flex items-center gap-1 mt-0.5">
                            <span className="material-symbols-outlined text-[14px]">
                              location_on
                            </span>
                            {route.location}
                          </p>
                        </div>
                      </div>
                      <div className="p-space-md flex flex-col gap-space-md">
                        <div className="grid grid-cols-3 gap-space-xs bg-surface-container-low p-space-sm rounded-lg text-center">
                          <div className="flex flex-col">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              Max Alt
                            </span>
                            <span className="font-title-md text-title-md text-on-surface">
                              {route.altitude}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              Duration
                            </span>
                            <span className="font-title-md text-title-md text-on-surface">
                              {route.duration}
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              Offline
                            </span>
                            <span className="font-title-md text-title-md text-primary font-semibold">
                              {route.cacheState === "ready" ? "Ready" : "Sync"}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-space-sm pt-1">
                          <Link
                            href="/maps/download-layers"
                            className="flex-1 py-2.5 px-space-sm rounded-lg bg-surface-container text-primary font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-surface-container-high transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              download
                            </span>
                            <span>Download Topo</span>
                          </Link>
                          <Link
                            href={`/trek/${route.id}`}
                            className="flex-1 py-2.5 px-space-sm rounded-lg bg-primary-container text-on-primary font-label-md text-label-md flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95 transition-opacity"
                          >
                            <span>View Trail</span>
                            <span className="material-symbols-outlined text-[16px]">
                              arrow_forward
                            </span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 px-space-md bg-surface-container-lowest rounded-xl shadow-sm text-center">
                  <div className="w-16 h-16 rounded-full bg-primary-fixed/40 flex items-center justify-center text-primary mb-4">
                    <span className="material-symbols-outlined text-[32px]">
                      bookmark_border
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    No saved treks here
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-6">
                    Explore India&apos;s greatest Himalayan passes and Western Ghats peaks to bookmark them for your next expedition.
                  </p>
                  <Link
                    href="/explore"
                    className="py-3 px-6 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm hover:opacity-95 transition-opacity flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      explore
                    </span>
                    <span>Explore Treks</span>
                  </Link>
                </div>
              )}
            </section>
          )}

          {/* TAB 2: OFFLINE DOWNLOADS VIEW */}
          {mainTab === "offline" && (
            <section className="flex flex-col gap-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-[0_4px_16px_rgba(27,67,50,0.06)] flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      sd_card
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      Offline Map Storage
                    </span>
                  </div>
                  <div className="flex items-center gap-1 font-label-sm text-label-sm text-primary bg-primary-fixed/50 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{offlineList.length} Cached Regions</span>
                  </div>
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm pt-0.5">
                  <span className="font-semibold text-on-surface">
                    {offlineList.reduce((sum, m) => sum + m.sizeMb, 0)} MB Used
                  </span>
                  <span className="text-on-surface-variant">
                    38.6 GB Free Space on device
                  </span>
                </div>
              </div>

              {offlineList.length > 0 ? (
                <div className="flex flex-col gap-space-md">
                  {offlineList.map((m) => {
                    const isUpdated = updatedMapIds.includes(m.id);
                    return (
                      <article
                        key={m.id}
                        className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm"
                      >
                        <div className="flex items-start justify-between gap-space-sm">
                          <div className="flex items-start gap-space-sm min-w-0">
                            <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                              <span className="material-symbols-outlined text-[24px]">
                                layers
                              </span>
                            </div>
                            <div className="flex flex-col min-w-0">
                              <h3 className="font-title-lg text-title-lg text-on-surface truncate">
                                {m.title}
                              </h3>
                              <p className="font-body-sm text-body-sm text-on-surface-variant">
                                {m.location}
                              </p>
                              <span className="font-label-sm text-label-sm text-outline mt-0.5">
                                {m.sizeMb} MB • {m.region}
                              </span>
                            </div>
                          </div>
                          <button
                            aria-label={`Delete ${m.title}`}
                            onClick={() => setDeleteTargetId(m.id)}
                            className="text-outline hover:text-error transition-colors p-1 shrink-0"
                            type="button"
                          >
                            <span className="material-symbols-outlined text-[20px]">
                              delete
                            </span>
                          </button>
                        </div>
                        {m.status === "update" && !isUpdated && (
                          <div className="bg-secondary-fixed/50 text-on-secondary-fixed p-space-xs px-space-sm rounded-lg flex items-center justify-between text-label-sm font-label-sm">
                            <div className="flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-[16px] text-secondary">
                                update
                              </span>
                              <span>
                                Update Available ({m.updateMb ?? 34} MB)
                              </span>
                            </div>
                            <button
                              onClick={() => markMapUpdated(m.id, m.title)}
                              className="bg-secondary text-on-secondary px-2 py-0.5 rounded font-label-sm text-label-sm shadow-xs font-medium"
                              type="button"
                            >
                              Update
                            </button>
                          </div>
                        )}
                        <div className="flex items-center justify-end gap-space-sm pt-1">
                          <Link
                            href="/maps"
                            className="py-2 px-space-md rounded-lg bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-1.5 hover:bg-surface-container-high transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px] text-primary">
                              map
                            </span>
                            <span>Open Map</span>
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 px-space-md bg-surface-container-lowest rounded-xl shadow-sm text-center">
                  <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant mb-4">
                    <span className="material-symbols-outlined text-[32px]">
                      cloud_off
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
                    No offline maps yet
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-6">
                    Download zero-connectivity topographic maps and satellite imagery to navigate safely in high altitude dead zones.
                  </p>
                  <Link
                    href="/maps"
                    className="py-3 px-6 rounded-lg bg-primary-container text-on-primary font-label-lg text-label-lg shadow-sm hover:opacity-95 transition-opacity flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      travel_explore
                    </span>
                    <span>Browse Map Catalog</span>
                  </Link>
                </div>
              )}
            </section>
          )}

          {deleteTarget && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center sm:justify-center p-0 sm:p-4 transition-opacity">
              <div className="bg-surface-container-lowest w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-space-lg flex flex-col gap-space-md shadow-2xl">
                <div className="w-12 h-1 bg-surface-variant rounded-full mx-auto sm:hidden -mt-2 mb-1" />
                <div className="flex items-start gap-space-md">
                  <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[28px]">
                      delete_forever
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">
                      Free Up Storage
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface mt-0.5">
                      Delete &quot;{deleteTarget.title}&quot; offline map?
                    </h2>
                  </div>
                </div>
                <div className="flex flex-col gap-space-sm bg-surface-container-low p-space-md rounded-xl">
                  <p className="font-body-md text-body-md text-on-surface">
                    This will remove the cached topographic vectors and terrain layers (
                    <span className="font-semibold text-primary">
                      {deleteTarget.sizeMb} MB total
                    </span>
                    ) from your device storage.
                  </p>
                </div>
                <div className="flex flex-col gap-space-xs pt-2">
                  <button
                    onClick={() => {
                      removeDownloadedMap(deleteTarget.id, deleteTarget.title);
                      setDeleteTargetId(null);
                    }}
                    className="w-full py-3.5 px-space-md rounded-lg bg-error text-on-error font-label-lg text-label-lg font-semibold flex items-center justify-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      delete
                    </span>
                    <span>Delete Download (Free {deleteTarget.sizeMb} MB)</span>
                  </button>
                  <button
                    onClick={() => setDeleteTargetId(null)}
                    className="w-full py-3 px-space-md rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-lg text-label-lg transition-colors"
                    type="button"
                  >
                    Cancel, Keep Offline Map
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomNav activeTab="saved" />
    </>
  );
}
