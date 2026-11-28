"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export default function DownloadedMapsDeletePage() {
  const { offlineMapsList } = sampleData.saved;
  const {
    downloadedMapIds,
    removeDownloadedMap,
    updatedMapIds,
    markMapUpdated,
    showToast,
  } = useAppState();

  const [targetDeleteId, setTargetDeleteId] = useState<string | null>(null);
  const [keepWaypoints, setKeepWaypoints] = useState(true);
  const [activeRegion, setActiveRegion] = useState("All");
  const [filterText, setFilterText] = useState("");

  const activeMaps = useMemo(
    () => offlineMapsList.filter((m) => downloadedMapIds.includes(m.id)),
    [offlineMapsList, downloadedMapIds]
  );

  const visibleMaps = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return activeMaps.filter((m) => {
      const regMatch = activeRegion === "All" || m.region === activeRegion;
      const textMatch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.region.toLowerCase().includes(q);
      return regMatch && textMatch;
    });
  }, [activeMaps, activeRegion, filterText]);

  const totalUsedMb = activeMaps.reduce((sum, m) => sum + m.sizeMb, 0);
  const deleteTarget = activeMaps.find((m) => m.id === targetDeleteId) ?? null;

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    removeDownloadedMap(deleteTarget.id, deleteTarget.title);
    if (keepWaypoints) {
      showToast(`Deleted ${deleteTarget.title} (waypoints kept)`);
    }
    setTargetDeleteId(null);
  };

  return (
    <>
      <Header
        title="Offline Maps"
        variant="back"
        rightVariant="offline-maps"
        showTerrainBadge={true}
      />
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full relative min-w-0 pb-12">
          <div className="px-margin pt-space-sm pb-space-xs flex flex-col gap-space-sm">
            <div className="bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col gap-space-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-primary-container text-[20px]">
                    sd_card
                  </span>
                  <span className="font-title-md text-title-md text-on-surface">
                    Offline Storage
                  </span>
                </div>
                <span className="font-label-md text-label-md text-primary-container bg-primary-fixed px-space-sm py-0.5 rounded-full">
                  {totalUsedMb} MB used
                </span>
              </div>
              <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden flex">
                <div className="bg-primary-container h-full w-[18%] transition-all duration-300" />
                <div className="bg-secondary-container h-full w-[6%] transition-all duration-300" />
              </div>
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm pt-0.5">
                <span>{visibleMaps.length} offline maps stored</span>
                <span>38.6 GB available device storage</span>
              </div>
            </div>

            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                search
              </span>
              <input
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="w-full h-11 pl-11 pr-10 bg-surface-container-lowest text-on-surface font-body-md text-body-md rounded-xl shadow-sm outline-none placeholder:text-outline focus:ring-2 focus:ring-primary-container transition-all border-0"
                placeholder="Filter downloaded maps..."
                type="text"
              />
              {filterText && (
                <button
                  aria-label="Clear filter"
                  onClick={() => setFilterText("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-outline hover:text-on-surface"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    close
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-space-xs overflow-x-auto pb-1 pt-0.5 no-scrollbar">
              {[
                { label: "All", count: activeMaps.length },
                {
                  label: "Himalayas",
                  count: activeMaps.filter((m) => m.region === "Himalayas").length,
                },
                {
                  label: "Western Ghats",
                  count: activeMaps.filter((m) => m.region === "Western Ghats")
                    .length,
                },
              ].map((cat) => (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActiveRegion(cat.label)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label-md text-label-md shrink-0 transition-transform active:scale-95 ${
                    activeRegion === cat.label
                      ? "bg-primary-container text-on-primary shadow-sm"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-label-sm ${
                      activeRegion === cat.label
                        ? "bg-white/20"
                        : "bg-surface-container-highest"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="px-margin flex flex-col gap-space-md mt-space-xs">
            {visibleMaps.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-xl p-6 text-center shadow-sm flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[32px]">
                  cloud_off
                </span>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  No offline maps match your filter.
                </p>
                <Link
                  href="/maps/download-layers"
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md"
                >
                  Download Map Layers
                </Link>
              </div>
            ) : (
              visibleMaps.map((m) => {
                const isUpdated = updatedMapIds.includes(m.id);
                if (m.status === "update" && !isUpdated) {
                  return (
                    <article
                      key={m.id}
                      className="bg-surface-container-lowest rounded-xl p-space-md shadow-md flex flex-col gap-space-sm relative overflow-hidden bg-gradient-to-br from-surface-container-lowest via-surface-container-lowest to-secondary-fixed/20"
                    >
                      <div className="flex items-start justify-between gap-space-sm">
                        <div className="flex gap-space-sm items-start">
                          <div className="w-12 h-12 rounded-lg bg-surface-container-low shrink-0 overflow-hidden relative shadow-inner">
                            <div
                              className="w-full h-full bg-cover bg-center"
                              style={{ backgroundImage: `url('${m.imageUrl}')` }}
                            />
                            <div className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-secondary-container" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <h2 className="font-title-lg text-title-lg text-on-surface truncate">
                              {m.title}
                            </h2>
                            <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                              {m.location}
                            </p>
                          </div>
                        </div>
                        <button
                          aria-label={`Delete ${m.title}`}
                          onClick={() => setTargetDeleteId(m.id)}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-outline hover:text-error hover:bg-error-container/30"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            delete
                          </span>
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center gap-space-xs">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm shadow-sm">
                          <span className="material-symbols-outlined text-[14px] text-secondary">
                            update
                          </span>
                          Update Available (New Monsoon Trails • {m.updateMb} MB)
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-on-surface-variant font-body-sm text-body-sm flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px] text-outline">
                            wifi_tethering
                          </span>
                          Installed: {m.sizeMb} MB
                        </span>
                        <button
                          onClick={() => markMapUpdated(m.id, m.title)}
                          className="px-3.5 py-2 rounded-lg bg-secondary-container text-on-secondary-container font-label-md text-label-md flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            sync
                          </span>
                          <span>Update Map ({m.updateMb} MB)</span>
                        </button>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={m.id}
                    className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-space-sm">
                      <div className="flex gap-space-sm items-start">
                        <div className="w-12 h-12 rounded-lg bg-surface-container-low shrink-0 overflow-hidden relative shadow-inner">
                          <div
                            className="w-full h-full bg-cover bg-center"
                            style={{ backgroundImage: `url('${m.imageUrl}')` }}
                          />
                          <div className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
                            <span
                              className="material-symbols-outlined text-[10px]"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              check
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col min-w-0">
                          <h2 className="font-title-lg text-title-lg text-on-surface truncate">
                            {m.title}
                          </h2>
                          <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                            {m.location}
                          </p>
                        </div>
                      </div>
                      <button
                        aria-label={`Delete ${m.title}`}
                        onClick={() => setTargetDeleteId(m.id)}
                        className="w-8 h-8 rounded-full bg-surface-container text-outline hover:bg-tertiary-fixed hover:text-on-tertiary-fixed-variant flex items-center justify-center transition-colors"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          delete
                        </span>
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-space-xs">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[14px]">
                          check_circle
                        </span>
                        Downloaded • {m.sizeMb} MB
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[13px]">
                          layers
                        </span>
                        Normal + Terrain
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1 text-on-surface-variant font-body-sm text-body-sm">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px] text-outline">
                          history
                        </span>
                        {m.region}
                      </span>
                      <Link
                        href="/maps"
                        className="px-3 py-1.5 rounded-lg bg-surface-container-high text-primary-container font-label-md text-label-md flex items-center gap-1 hover:bg-surface-container-highest transition-colors"
                      >
                        <span>Open Map</span>
                        <span className="material-symbols-outlined text-[16px]">
                          navigation
                        </span>
                      </Link>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {deleteTarget && (
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) setTargetDeleteId(null);
              }}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex flex-col justify-end transition-opacity duration-200"
            >
              <div className="w-full bg-surface-container-lowest rounded-t-3xl shadow-2xl p-space-lg flex flex-col gap-space-md max-h-[751px] overflow-y-auto">
                <div className="w-12 h-1.5 bg-outline-variant rounded-full mx-auto -mt-1 mb-1" />
                <div className="flex items-start gap-space-md">
                  <div className="w-12 h-12 rounded-2xl bg-error-container text-on-error-container flex items-center justify-center shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">
                      delete_forever
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-sm text-label-sm text-error uppercase tracking-wider font-semibold">
                      Free Up Space
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
                      Delete “{deleteTarget.title}” offline map?
                    </h2>
                  </div>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  This will remove the normal topographic vectors,
                  high-resolution satellite imagery, and 3D terrain elevation
                  mesh (
                  <span className="font-semibold text-on-surface">
                    {deleteTarget.sizeMb} MB total
                  </span>
                  ) from your local device storage.
                </p>
                <label className="flex items-center gap-space-sm p-space-sm rounded-xl bg-surface-container hover:bg-surface-container-high cursor-pointer select-none transition-colors">
                  <div className="relative flex items-center justify-center">
                    <input
                      checked={keepWaypoints}
                      onChange={(e) => setKeepWaypoints(e.target.checked)}
                      className="peer w-5 h-5 appearance-none rounded bg-surface-container-lowest checked:bg-primary-container cursor-pointer transition-colors shadow-inner"
                      type="checkbox"
                    />
                    <span className="material-symbols-outlined text-[16px] text-on-primary absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity font-bold">
                      check
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Keep waypoints &amp; custom markers
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Preserves GPS camping pins &amp; water notes (1.2 MB
                      retained)
                    </span>
                  </div>
                </label>
                <div className="flex flex-col gap-space-xs pt-space-xs">
                  <button
                    onClick={handleConfirmDelete}
                    className="w-full py-3.5 px-space-md rounded-xl bg-error text-on-error font-label-lg text-label-lg flex items-center justify-center gap-space-xs shadow-md active:scale-[0.98] transition-transform"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      delete
                    </span>
                    <span>Delete Download (Free {deleteTarget.sizeMb} MB)</span>
                  </button>
                  <button
                    onClick={() => setTargetDeleteId(null)}
                    className="w-full py-3.5 px-space-md rounded-xl bg-surface-container text-on-surface font-label-lg text-label-lg flex items-center justify-center gap-space-xs hover:bg-surface-container-high active:scale-[0.98] transition-all"
                    type="button"
                  >
                    <span>Cancel, Keep Offline Map</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <BottomNav activeTab="maps" />
    </>
  );
}
