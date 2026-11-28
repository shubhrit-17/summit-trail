"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export default function SavedMapsPage() {
  const { vaultRoutes } = sampleData.saved;
  const {
    bookmarkedTreks,
    toggleTrekBookmark,
    downloadedMapIds,
    customWaypoints,
    showToast,
  } = useAppState();
  const [activeTab, setActiveTab] = useState<"saved" | "offline" | "waypoints">(
    "saved"
  );
  const [activeChip, setActiveChip] = useState("all");
  const [checking, setChecking] = useState(false);

  const handleCheckUpdates = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      showToast("All offline topo maps checked — up to date");
    }, 900);
  };

  const filteredRoutes = useMemo(() => {
    return vaultRoutes.filter((r) => {
      if (activeTab === "offline" && r.cacheState === "cloud") return false;
      if (activeChip === "himalayas") {
        return !r.location.toLowerCase().includes("karnataka");
      }
      if (activeChip === "ghats") {
        return r.location.toLowerCase().includes("karnataka");
      }
      if (activeChip === "monsoon") {
        return r.id === "vof" || r.id === "hampta" || r.id === "kudremukh";
      }
      return true;
    });
  }, [vaultRoutes, activeTab, activeChip]);

  return (
    <>
      <Header title="Saved" variant="brand" />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full gap-space-md">
          <div className="w-full bg-surface-container-high p-space-xs rounded-xl flex items-center justify-between gap-space-xs shadow-sm">
            {[
              { id: "saved" as const, label: "Saved Treks", count: bookmarkedTreks.length },
              { id: "offline" as const, label: "Offline", count: downloadedMapIds.length },
              { id: "waypoints" as const, label: "Waypoints", count: customWaypoints.length },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`tab-btn flex-1 py-space-xs px-space-sm rounded-lg font-label-md text-label-md flex items-center justify-center gap-space-xs transition-all ${
                  activeTab === t.id
                    ? "bg-surface-container-lowest text-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                type="button"
              >
                <span className="truncate">{t.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    activeTab === t.id
                      ? "bg-primary-fixed text-on-primary-fixed"
                      : "bg-surface-container text-on-surface-variant"
                  }`}
                >
                  {t.count}
                </span>
              </button>
            ))}
          </div>

          <section className="w-full bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)] flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  cloud_sync
                </span>
                <span className="font-title-md text-title-md text-on-surface">
                  Offline Map Cache
                </span>
              </div>
              <Link
                href="/downloads"
                className="font-label-sm text-label-sm text-primary flex items-center gap-0.5 hover:underline"
              >
                <span>Manage Storage</span>
                <span className="material-symbols-outlined text-[14px]">
                  arrow_forward
                </span>
              </Link>
            </div>
            <div className="flex flex-col gap-1.5 mt-space-xs">
              <div className="flex justify-between items-center text-on-surface-variant font-body-sm text-body-sm">
                <span className="font-label-md text-label-md text-on-surface">
                  2.1 GB used
                </span>
                <span>38.6 GB free on device</span>
              </div>
              <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: "14%" }}
                />
                <div
                  className="h-full bg-secondary-container rounded-r-full"
                  style={{ width: "6%" }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-on-surface-variant pt-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                  <span>Offline Topo (1.6 GB)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-secondary-container inline-block" />
                  <span>Satellite 3D (512 MB)</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-space-xs mt-space-xs bg-surface-container-low p-space-sm rounded-lg">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  wifi
                </span>
                <span className="font-label-sm text-label-sm text-on-surface">
                  Auto-Sync on Wi-Fi
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm uppercase tracking-wider">
                Active
              </span>
            </div>
          </section>

          {activeTab === "waypoints" ? (
            <section className="flex flex-col gap-2.5">
              {customWaypoints.map((wp) => (
                <div
                  key={`${wp.name}-${wp.altitude}`}
                  className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-lowest shadow-sm"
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
                </div>
              ))}
            </section>
          ) : (
            <>
              <div className="flex items-center gap-space-xs overflow-x-auto pb-1 -mx-margin px-margin scrollbar-none">
                {[
                  { id: "all", label: `All Saved (${vaultRoutes.length})` },
                  { id: "himalayas", label: "Himalayas" },
                  { id: "ghats", label: "Western Ghats" },
                  { id: "monsoon", label: "Monsoon Ready" },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    onClick={() => setActiveChip(chip.id)}
                    className={`filter-chip px-space-md py-1.5 rounded-full font-label-sm text-label-sm shrink-0 transition-colors ${
                      activeChip === chip.id
                        ? "bg-primary text-on-primary shadow-sm"
                        : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"
                    }`}
                    type="button"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-space-md">
                {filteredRoutes.map((route) => {
                  const saved = bookmarkedTreks.includes(route.id);
                  return (
                    <article
                      key={route.id}
                      className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(27,67,50,0.06)] flex flex-col transition-all"
                    >
                      <div className="relative w-full h-44 bg-surface-container">
                        <img
                          alt={route.name}
                          className="w-full h-full object-cover"
                          src={route.imageUrl}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute top-space-sm left-space-sm flex items-center gap-1.5">
                          <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm shadow-sm flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">
                              landscape
                            </span>
                            {route.altitude}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-secondary font-label-sm text-label-sm shadow-sm">
                            {route.difficulty}
                          </span>
                        </div>
                        <button
                          aria-label={`Toggle bookmark ${route.name}`}
                          onClick={() => toggleTrekBookmark(route.id, route.name)}
                          className="bookmark-btn absolute top-space-sm right-space-sm w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary flex items-center justify-center shadow-sm"
                          type="button"
                        >
                          <span
                            className="material-symbols-outlined text-[20px]"
                            style={{
                              fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0",
                            }}
                          >
                            {saved ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                        <div className="absolute bottom-space-sm left-space-sm right-space-sm flex items-end justify-between">
                          <div className="text-white min-w-0 pr-2">
                            <h2 className="font-title-lg text-title-lg font-bold text-white leading-tight truncate">
                              {route.name}
                            </h2>
                            <p className="font-body-sm text-body-sm text-surface-container-high truncate flex items-center gap-1 mt-0.5">
                              <span className="material-symbols-outlined text-[14px]">
                                location_on
                              </span>
                              {route.location} • {route.duration}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`px-space-md py-2.5 flex items-center justify-between ${
                          route.cacheState === "cloud"
                            ? "bg-surface-container-high"
                            : "bg-primary-fixed/40"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`material-symbols-outlined text-[18px] shrink-0 ${
                              route.cacheState === "cloud"
                                ? "text-secondary"
                                : "text-primary"
                            }`}
                            style={
                              route.cacheState !== "cloud"
                                ? { fontVariationSettings: "'FILL' 1" }
                                : undefined
                            }
                          >
                            {route.cacheState === "cloud"
                              ? "cloud_off"
                              : "check_circle"}
                          </span>
                          <span
                            className={`font-label-sm text-label-sm truncate ${
                              route.cacheState === "cloud"
                                ? "text-on-surface-variant"
                                : "text-on-primary-fixed-variant"
                            }`}
                          >
                            {route.cacheBadge}
                          </span>
                        </div>
                        {route.cacheState === "cloud" ? (
                          <Link
                            href="/maps/download-layers"
                            className="px-2.5 py-1 rounded-md bg-secondary text-on-secondary font-label-sm text-label-sm flex items-center gap-1 shrink-0"
                          >
                            <span className="material-symbols-outlined text-[14px]">
                              download
                            </span>
                            <span>120 MB Topo</span>
                          </Link>
                        ) : (
                          <span className="font-body-sm text-body-sm text-on-primary-fixed-variant text-[11px] shrink-0 font-medium">
                            Updated 2d ago
                          </span>
                        )}
                      </div>
                      <div className="p-space-md pt-space-sm flex items-center justify-between gap-space-sm">
                        <Link
                          href={`/trek/${route.id}`}
                          className="flex-1 py-2 px-space-md rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            navigation
                          </span>
                          <span>View Trail</span>
                        </Link>
                        <button
                          aria-label="Share trail"
                          onClick={() => showToast(`Shared ${route.name} GPX link`)}
                          className="p-2 w-10 h-10 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            share
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}

          {/* Active Cached Maps */}
          <section className="mt-space-sm w-full bg-surface-container-lowest rounded-xl p-space-md shadow-[0_2px_12px_rgba(27,67,50,0.06)] flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-title-lg text-title-lg text-on-surface leading-tight">
                  Active Cached Maps
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {downloadedMapIds.length} regions stored for zero-connectivity access
                </p>
              </div>
              <button
                onClick={handleCheckUpdates}
                className="px-2.5 py-1.5 rounded-lg bg-surface-container-high text-primary hover:bg-surface-variant font-label-sm text-label-sm flex items-center gap-1 transition-all active:scale-95"
                type="button"
              >
                <span
                  className={`material-symbols-outlined text-[16px] ${
                    checking ? "animate-spin" : ""
                  }`}
                >
                  sync
                </span>
                <span>Check Updates</span>
              </button>
            </div>
            <div className="flex flex-col gap-space-sm">
              {[
                { name: "Garhwal Valley West", meta: "48 MB • Synced Oct 24", icon: "terrain" },
                { name: "Pir Panjal High Passes", meta: "285 MB • Synced Oct 21", icon: "satellite_alt" },
                { name: "Kudremukh National Park", meta: "142 MB • Synced Oct 18", icon: "forest" },
              ].map((region) => (
                <div
                  key={region.name}
                  className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between gap-space-sm"
                >
                  <div className="flex items-center gap-space-sm min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        {region.icon}
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label-lg text-label-lg text-on-surface truncate">
                        {region.name}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant text-[11px]">
                        {region.meta}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      aria-label="Sync Map"
                      onClick={() => showToast(`Synced ${region.name}`)}
                      className="w-8 h-8 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        refresh
                      </span>
                    </button>
                    <Link
                      href="/offline-maps/delete"
                      aria-label="Delete Cache"
                      className="w-8 h-8 rounded-full hover:bg-error-container text-on-surface-variant hover:text-error flex items-center justify-center transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        delete
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="w-full bg-secondary-fixed/50 p-space-md rounded-xl flex items-start gap-space-sm mb-space-sm">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[18px]">
                travel_explore
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <h4 className="font-label-lg text-label-lg text-on-secondary-fixed font-bold">
                Planning a remote expedition?
              </h4>
              <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant leading-relaxed">
                Pre-download high-resolution Satellite 3D contour tiles before
                heading into zero-connectivity basecamps.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <BottomNav activeTab="saved" />
    </>
  );
}
