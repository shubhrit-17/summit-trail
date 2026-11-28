"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { useAppState } from "@/context/AppStateContext";

export default function OfflineDownloadsContent() {
  const {
    pausedDownloadIds,
    toggleDownloadPaused,
    cancelledDownloadIds,
    cancelDownload,
    restoreDownloads,
    retriedDownloadIds,
    retryDownload,
    preferences,
    updatePreferences,
  } = useAppState();

  const [retrying, setRetrying] = useState(false);

  const kedarCancelled = cancelledDownloadIds.includes("kedar-dl");
  const hamptaCancelled = cancelledDownloadIds.includes("hampta-dl");
  const chadarDone = retriedDownloadIds.includes("chadar-dl");
  const kedarPaused = pausedDownloadIds.includes("kedar-dl");
  const hamptaPaused = pausedDownloadIds.includes("hampta-dl");

  const activeCount = (kedarCancelled ? 0 : 1) + (hamptaCancelled ? 0 : 1);
  const allPaused =
    (kedarCancelled || kedarPaused) && (hamptaCancelled || hamptaPaused);

  const handleToggleAll = () => {
    if (!kedarCancelled) {
      if (allPaused && kedarPaused) toggleDownloadPaused("kedar-dl");
      if (!allPaused && !kedarPaused) toggleDownloadPaused("kedar-dl");
    }
    if (!hamptaCancelled) {
      if (allPaused && hamptaPaused) toggleDownloadPaused("hampta-dl");
      if (!allPaused && !hamptaPaused) toggleDownloadPaused("hampta-dl");
    }
  };

  const handleRetryChadar = () => {
    if (retrying || chadarDone) return;
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      retryDownload("chadar-dl", "Chadar Frozen River Route");
    }, 1000);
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
        <div className="flex flex-col w-full px-margin pb-space-xl gap-space-md">
          <div className="flex items-center justify-between pt-space-xs">
            <div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed shadow-sm">
              <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
              <span className="font-label-md text-label-md">
                {activeCount} Active {activeCount === 1 ? "Download" : "Downloads"}
              </span>
              {!chadarDone && (
                <>
                  <span className="text-on-secondary-fixed/40">•</span>
                  <span className="font-label-md text-label-md text-error">
                    1 Attention Required
                  </span>
                </>
              )}
            </div>
            {activeCount > 0 && (
              <button
                onClick={handleToggleAll}
                className="flex items-center gap-1 font-label-md text-label-md text-primary-container hover:opacity-80 transition-opacity"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {allPaused ? "play_circle" : "pause_circle"}
                </span>
                <span>{allPaused ? "Resume All" : "Pause All"}</span>
              </button>
            )}
          </div>

          <div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-[0_2px_12px_rgba(27,67,50,0.05)] flex flex-col gap-space-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-space-sm">
                <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[22px]">sd_card</span>
                </div>
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                    Device Offline Cache
                  </span>
                  <h2 className="font-title-md text-title-md text-on-surface">
                    2.1 GB{" "}
                    <span className="font-body-sm text-body-sm text-on-surface-variant font-normal">
                      of 64 GB offline limit
                    </span>
                  </h2>
                </div>
              </div>
              <span className="font-label-sm text-label-sm bg-primary-fixed text-on-primary-fixed-variant px-2.5 py-1 rounded-full">
                38.6 GB Available
              </span>
            </div>

            <div className="w-full mt-1">
              <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden flex">
                <div className="h-full bg-primary-container" style={{ width: "14%" }} />
                <div
                  className="h-full bg-secondary-container animate-pulse"
                  style={{ width: "6%" }}
                />
                <div className="h-full bg-outline-variant" style={{ width: "20%" }} />
              </div>
              <div className="flex items-center justify-between mt-2 pt-1">
                <div className="flex items-center gap-space-md">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary-container" />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Maps (2.1 GB)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-secondary-container" />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Syncing (840 MB)
                    </span>
                  </div>
                </div>
                <Link
                  href="/offline-maps/delete"
                  className="font-label-sm text-label-sm text-primary-container hover:underline"
                >
                  Manage
                </Link>
              </div>
            </div>
          </div>

          {/* SECTION 1: Active Downloads */}
          <div className="flex flex-col gap-space-sm mt-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary-container text-[20px]">
                  downloading
                </span>
                <h2 className="font-title-lg text-title-lg text-on-surface">Active Downloads</h2>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                {activeCount} Queued
              </span>
            </div>

            {activeCount === 0 && (
              <div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex items-center justify-between">
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Download queue is empty.
                </span>
                <button
                  type="button"
                  onClick={restoreDownloads}
                  className="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-label-sm"
                >
                  Restore Queue
                </button>
              </div>
            )}

            {/* Item 1 */}
            {!kedarCancelled && (
              <div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-[0_2px_12px_rgba(27,67,50,0.05)] flex flex-col gap-space-sm">
                <div className="flex items-start justify-between gap-space-sm">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-space-xs flex-wrap mb-1">
                      <span className="font-label-sm text-label-sm bg-primary-fixed text-on-primary-fixed-variant px-2 py-0.5 rounded-full">
                        Garhwal Himalayas
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary font-semibold">
                        {kedarPaused ? "Paused" : "4.2 MB/s"}
                      </span>
                    </div>
                    <Link
                      href="/trek/kedarkantha"
                      className="font-headline-sm text-headline-sm text-on-surface truncate block hover:text-primary"
                    >
                      Kedarkantha &amp; Har Ki Dun
                    </Link>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Topo + Satellite + Terrain (Zoom L14)
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      aria-label="Pause Download"
                      onClick={() => toggleDownloadPaused("kedar-dl")}
                      className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {kedarPaused ? "play_arrow" : "pause"}
                      </span>
                    </button>
                    <button
                      aria-label="Cancel Download"
                      onClick={() =>
                        cancelDownload("kedar-dl", "Kedarkantha & Har Ki Dun")
                      }
                      className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-surface-container-high transition-colors"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 mt-1">
                  <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-container rounded-full transition-all duration-300"
                      style={{ width: "68%" }}
                    />
                  </div>
                  <div className="flex items-center justify-between font-label-sm text-label-sm">
                    <span className="text-on-surface font-semibold">
                      68%{" "}
                      <span className="text-on-surface-variant font-normal">
                        • 498 MB of 735 MB
                      </span>
                    </span>
                    <span className="text-on-surface-variant">
                      {kedarPaused ? "Paused" : "~35s remaining"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-space-xs px-2.5 py-1.5 rounded-lg bg-surface-container-low text-on-surface-variant">
                  <span
                    className={`material-symbols-outlined text-[16px] text-primary-container ${
                      kedarPaused ? "" : "animate-spin"
                    }`}
                  >
                    sync
                  </span>
                  <span className="font-body-sm text-body-sm truncate">
                    {kedarPaused
                      ? "Download paused — tap play to resume"
                      : "Caching Satellite zoom tiles (Level 14)..."}
                  </span>
                </div>
              </div>
            )}

            {/* Item 2 */}
            {!hamptaCancelled && (
              <div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-[0_2px_12px_rgba(27,67,50,0.05)] flex flex-col gap-space-sm opacity-95">
                <div className="flex items-start justify-between gap-space-sm">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-space-xs flex-wrap mb-1">
                      <span className="font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full">
                        Himachal Pradesh
                      </span>
                      <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed font-semibold px-2 py-0.5 rounded-full">
                        {hamptaPaused ? "Paused by user" : "Resuming..."}
                      </span>
                    </div>
                    <Link
                      href="/trek/hampta"
                      className="font-headline-sm text-headline-sm text-on-surface truncate block hover:text-primary"
                    >
                      Hampta Pass &amp; Spiti Ridge
                    </Link>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Normal Topo + Terrain (285 MB total)
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      aria-label="Resume Download"
                      onClick={() => toggleDownloadPaused("hampta-dl")}
                      className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:opacity-90 shadow-sm transition-transform active:scale-95"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {hamptaPaused ? "play_arrow" : "pause"}
                      </span>
                    </button>
                    <button
                      aria-label="Cancel Download"
                      onClick={() =>
                        cancelDownload("hampta-dl", "Hampta Pass & Spiti Ridge")
                      }
                      className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-surface-container-high transition-colors"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5 mt-1">
                  <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                    <div
                      className="h-full bg-secondary-container/80 rounded-full"
                      style={{ width: "42%" }}
                    />
                  </div>
                  <div className="flex items-center justify-between font-label-sm text-label-sm">
                    <span className="text-on-surface-variant font-medium">
                      42% <span className="font-normal">• 120 MB of 285 MB</span>
                    </span>
                    <span className="text-secondary font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">
                        {hamptaPaused ? "pause" : "downloading"}
                      </span>{" "}
                      {hamptaPaused ? "Paused" : "Active"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SECTION 2: Attention Required */}
          <div className="flex flex-col gap-space-sm mt-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    chadarDone ? "text-primary" : "text-error"
                  }`}
                >
                  {chadarDone ? "check_circle" : "error"}
                </span>
                <h2 className="font-title-lg text-title-lg text-on-surface">
                  {chadarDone ? "Recently Synced" : "Attention Required"}
                </h2>
              </div>
              <span
                className={`font-label-sm text-label-sm px-2 py-0.5 rounded-full font-semibold ${
                  chadarDone
                    ? "bg-primary-fixed text-on-primary-fixed"
                    : "bg-error-container text-on-error-container"
                }`}
              >
                {chadarDone ? "Resolved" : "1 Alert"}
              </span>
            </div>

            <div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-[0_2px_12px_rgba(27,67,50,0.05)] flex flex-col gap-space-sm relative overflow-hidden">
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  chadarDone ? "bg-primary" : "bg-error"
                }`}
              />
              <div className="flex items-start justify-between gap-space-sm pl-1">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-space-xs flex-wrap mb-1">
                    <span className="font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full">
                      Zanskar, Ladakh
                    </span>
                    <span
                      className={`font-label-sm text-label-sm font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        chadarDone
                          ? "bg-primary-fixed text-on-primary-fixed"
                          : "bg-error-container text-on-error-container"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[12px]">
                        {chadarDone
                          ? "cloud_done"
                          : "signal_cellular_connected_no_internet_4_bar"}
                      </span>
                      {chadarDone ? "100% Cached" : "Error 408"}
                    </span>
                  </div>
                  <Link
                    href="/trek/chadar"
                    className="font-headline-sm text-headline-sm text-on-surface truncate block hover:text-primary"
                  >
                    Chadar Frozen River Route
                  </Link>
                  <p
                    className={`font-body-sm text-body-sm mt-0.5 ${
                      chadarDone ? "text-primary" : "text-error"
                    }`}
                  >
                    {chadarDone
                      ? "All 610 MB of Zanskar topo & ice gorge contours verified offline."
                      : retrying
                      ? "Reconnecting to Survey of India tile mirror..."
                      : "Satellite tile stream disconnected at 84%. Connection timed out."}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 mt-1 pl-1">
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      chadarDone ? "bg-primary" : "bg-error opacity-80"
                    }`}
                    style={{ width: chadarDone ? "100%" : "84%" }}
                  />
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm">
                  <span
                    className={`font-medium ${
                      chadarDone ? "text-primary" : "text-error"
                    }`}
                  >
                    {chadarDone ? "100% Complete" : "84% Stalled"}{" "}
                    <span className="text-on-surface-variant font-normal">
                      • {chadarDone ? "610 MB of 610 MB" : "512 MB of 610 MB"}
                    </span>
                  </span>
                  <span className="text-on-surface-variant">
                    {chadarDone ? "Verified just now" : "Last packet 4m ago"}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-space-sm pt-2 mt-1 pl-1">
                <Link
                  href="/offline-maps/delete"
                  className="text-on-surface-variant hover:text-error font-label-md text-label-md py-2 px-1 transition-colors"
                >
                  Manage Cache
                </Link>
                <button
                  onClick={handleRetryChadar}
                  disabled={chadarDone || retrying}
                  className="flex items-center justify-center gap-space-xs px-space-md py-2 bg-primary-container text-on-primary rounded-lg font-label-lg text-label-lg shadow-sm hover:opacity-90 active:scale-95 transition-all disabled:opacity-70"
                  type="button"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      retrying ? "animate-spin" : ""
                    }`}
                  >
                    {chadarDone ? "check_circle" : "replay"}
                  </span>
                  <span>
                    {chadarDone
                      ? "Offline Ready"
                      : retrying
                      ? "Retrying..."
                      : "Retry Download"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 3: Quick Settings Banner */}
          <div className="w-full bg-surface-container rounded-xl p-space-md flex flex-col gap-space-sm mt-1">
            <div className="flex items-center gap-space-xs text-primary-container">
              <span className="material-symbols-outlined text-[20px]">tune</span>
              <h3 className="font-title-md text-title-md text-on-surface">
                Download &amp; Cache Rules
              </h3>
            </div>
            <div className="flex items-center justify-between py-1">
              <div className="flex flex-col pr-space-sm">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Auto-Update Topo Routes
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Sync elevation contours &amp; waypoints on Wi-Fi
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  checked={preferences.autoUpdateTopo}
                  onChange={(e) =>
                    updatePreferences({ autoUpdateTopo: e.target.checked })
                  }
                  className="sr-only peer"
                  type="checkbox"
                />
                <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-on-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container" />
              </label>
            </div>
            <div className="flex items-center justify-between py-1">
              <div className="flex flex-col pr-space-sm">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Cellular Data Warnings
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Prompt confirmation for maps &gt; 150 MB
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  checked={preferences.cellularWarning}
                  onChange={(e) =>
                    updatePreferences({ cellularWarning: e.target.checked })
                  }
                  className="sr-only peer"
                  type="checkbox"
                />
                <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-on-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container" />
              </label>
            </div>
          </div>

          <div className="flex items-center gap-space-sm p-space-md rounded-xl bg-surface-container-low text-on-surface-variant">
            <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
              <span className="material-symbols-outlined text-[20px]">explore</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-sm text-label-sm font-semibold text-secondary">
                Ranger Tip
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                Download Satellite zoom L14 before entering Spiti or Ladakh valleys; cellular reception ends past Keylong.
              </p>
            </div>
          </div>
        </div>
      </main>
      <BottomNav activeTab="maps" />
    </>
  );
}
