"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import { sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

export default function DownloadMapLayersPage() {
  const { downloadLayers } = sampleData.maps;
  const { addDownloadedMap, preferences, updatePreferences, showToast } =
    useAppState();
  const [selected, setSelected] = useState<Record<string, boolean>>({
    topo: true,
    sat: true,
    dem: true,
  });
  const wifiOnly = preferences.wifiOnly;
  const [dlState, setDlState] = useState<"idle" | "downloading" | "done">(
    "idle"
  );
  const [progress, setProgress] = useState(0);

  const toggleLayer = (id: string, required: boolean) => {
    if (required) return;
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalMb =
    18 +
    downloadLayers.layers.reduce(
      (sum, l) => sum + (selected[l.id] ? l.sizeMb : 0),
      0
    );

  const estTime =
    totalMb > 500
      ? "~2 mins on Wi-Fi"
      : totalMb > 200
      ? "~50 secs on Wi-Fi"
      : "~20 secs on Wi-Fi";

  const triggerDownload = () => {
    if (dlState === "downloading") return;
    setDlState("downloading");
    setProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += 18;
      if (p >= 100) {
        clearInterval(interval);
        setProgress(100);
        setDlState("done");
        addDownloadedMap("kedar-map", downloadLayers.regionTitle);
      } else {
        setProgress(p);
      }
    }, 280);
  };

  return (
    <>
      <Header
        title="Region Download Detail"
        variant="back"
        rightVariant="download-detail"
        onMoreClick={() => showToast("Survey of India Offline Pack v2025.4")}
      />
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-safe bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-8">
          {/* Region Header & Mini Bounds Preview */}
          <section className="px-margin pt-space-md">
            <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-md">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 opacity-10 pointer-events-none text-primary">
                <svg
                  className="w-full h-full stroke-current fill-none"
                  strokeWidth="1.5"
                  viewBox="0 0 100 100"
                >
                  <circle cx="50" cy="50" r="45" strokeDasharray="2 3" />
                  <path d="M10,50 Q30,20 60,35 T90,20" />
                  <path d="M15,65 Q40,40 70,55 T95,40" />
                  <path d="M10,80 Q45,60 75,70 T90,65" />
                </svg>
              </div>
              <div className="flex items-start justify-between gap-space-sm mb-space-sm">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
                      <span
                        className="material-symbols-outlined text-[13px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        verified
                      </span>
                      Survey of India Base
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Uttarakhand
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-primary">
                    {downloadLayers.regionTitle}
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {downloadLayers.corridor}
                  </p>
                </div>
                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 relative bg-surface-container shadow-sm">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url('${downloadLayers.thumbUrl}')`,
                    }}
                  />
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply pointer-events-none" />
                  <span className="absolute bottom-1 right-1 bg-primary text-on-primary font-label-sm text-[9px] px-1 py-0.5 rounded leading-tight font-medium">
                    Topo Box
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-space-xs">
                <div className="bg-surface-container-low rounded-lg p-2.5 text-center">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block mb-0.5">
                    Area Span
                  </span>
                  <span className="font-title-md text-title-md text-on-surface flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-[15px] text-primary">
                      aspect_ratio
                    </span>
                    4,200{" "}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      km²
                    </span>
                  </span>
                </div>
                <div className="bg-surface-container-low rounded-lg p-2.5 text-center">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block mb-0.5">
                    Included Trails
                  </span>
                  <span className="font-title-md text-title-md text-on-surface flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-[15px] text-primary">
                      hiking
                    </span>
                    18{" "}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      routes
                    </span>
                  </span>
                </div>
                <div className="bg-surface-container-low rounded-lg p-2.5 text-center">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block mb-0.5">
                    Peak Elev.
                  </span>
                  <span className="font-title-md text-title-md text-on-surface flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-[15px] text-primary">
                      filter_hdr
                    </span>
                    4,300{" "}
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      m
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Device Storage Meter Card */}
          <section className="px-margin mt-space-md">
            <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
              <div className="flex items-center justify-between mb-space-sm">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                    <span className="material-symbols-outlined text-[16px]">
                      sd_storage
                    </span>
                  </div>
                  <div>
                    <span className="font-label-md text-label-md text-on-surface block leading-tight">
                      Device Storage
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Internal Flash
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed-dim text-on-primary-fixed-variant font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                  Sufficient Space
                </span>
              </div>
              <div className="space-y-2">
                <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden flex p-0.5 gap-0.5">
                  <div
                    className="h-full bg-primary-container rounded-l-full transition-all duration-300"
                    style={{ width: "3.5%" }}
                  />
                  <div
                    className="h-full bg-secondary-container rounded-sm transition-all duration-300 animate-pulse"
                    style={{ width: `${(totalMb / 300).toFixed(1)}%` }}
                  />
                  <div
                    className="h-full bg-outline-variant/60 rounded-r-sm"
                    style={{ width: "50%" }}
                  />
                  <div className="h-full bg-surface-container rounded-r-full flex-1" />
                </div>
                <div className="grid grid-cols-3 gap-1 pt-1 font-body-sm text-body-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-primary-container shrink-0" />
                    <span className="truncate text-on-surface-variant">
                      Summit:{" "}
                      <strong className="text-on-surface font-label-md">
                        1.2 GB
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-outline-variant/60 shrink-0" />
                    <span className="truncate text-on-surface-variant">
                      Other:{" "}
                      <strong className="text-on-surface font-label-md">
                        42.4 GB
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className="w-2.5 h-2.5 rounded-full bg-surface-container shrink-0" />
                    <span className="truncate text-on-surface-variant">
                      Free:{" "}
                      <strong className="text-primary font-label-md">
                        38.6 GB
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Layer Config Section */}
          <section className="px-margin mt-space-md">
            <div className="flex items-center justify-between mb-space-xs">
              <h3 className="font-title-md text-title-md text-on-surface">
                Select Map Layers to Cache
              </h3>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                Offline Pack
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-sm">
              Select resolution &amp; terrain modules for complete zero-network
              GPS navigation.
            </p>
            <div className="space-y-space-sm">
              {downloadLayers.layers.map((layer) => {
                const checked = !!selected[layer.id];
                return (
                  <label
                    key={layer.id}
                    onClick={() => toggleLayer(layer.id, layer.required)}
                    className="block relative group cursor-pointer"
                  >
                    <div
                      className={`rounded-xl p-space-md transition-all duration-200 shadow-sm flex items-start gap-space-sm ${
                        checked
                          ? "bg-surface-container-low"
                          : "bg-surface-container-lowest"
                      }`}
                    >
                      <div className="pt-0.5">
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                            checked
                              ? "bg-primary text-on-primary"
                              : "bg-surface-container-highest text-transparent"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            check
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-title-md text-title-md text-on-surface">
                            {layer.name}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            {layer.required && (
                              <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
                                Required
                              </span>
                            )}
                            <span className="font-title-md text-title-md text-primary font-semibold">
                              {layer.sizeMb} MB
                            </span>
                          </div>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                          {layer.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          {layer.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 text-[11px] font-label-sm text-on-surface-variant bg-surface-container-highest px-2 py-0.5 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Additional Offline Perks */}
          <section className="px-margin mt-space-md">
            <div className="bg-surface-container-low rounded-xl p-space-md flex items-center justify-between gap-3 shadow-sm">
              <div className="flex items-start gap-space-sm">
                <div className="w-8 h-8 rounded-full bg-secondary-container/20 text-on-secondary-container flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">
                    medical_services
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-title-md text-title-md text-on-surface">
                      Emergency Dossiers &amp; POIs
                    </h4>
                    <span className="px-1.5 py-0.2 rounded bg-primary-fixed text-on-primary-fixed font-label-sm text-[10px]">
                      Included
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    SDRF Mori outpost contacts, Purola forest post VHF channels,
                    and winter hut shelters.
                  </p>
                </div>
              </div>
              <span className="font-label-md text-label-md text-on-surface-variant shrink-0">
                18 MB
              </span>
            </div>
          </section>

          {/* Featured Trails in Boundary */}
          <section className="px-margin mt-space-md">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-md text-label-md text-on-surface-variant">
                Featured Trails in this Boundary
              </span>
              <span className="font-label-sm text-label-sm text-primary">
                View All 18
              </span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              <Link
                href="/trek/kedarkantha"
                className="bg-surface-container-lowest rounded-lg p-2.5 min-w-[140px] shrink-0 shadow-sm"
              >
                <span className="font-label-sm text-label-sm text-secondary font-medium">
                  Moderate
                </span>
                <p className="font-title-md text-[13px] text-on-surface truncate">
                  Kedarkantha Summit
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant">
                  12,500 ft • 20 km
                </p>
              </Link>
              <div className="bg-surface-container-lowest rounded-lg p-2.5 min-w-[140px] shrink-0 shadow-sm">
                <span className="font-label-sm text-label-sm text-primary font-medium">
                  Scenic Valley
                </span>
                <p className="font-title-md text-[13px] text-on-surface truncate">
                  Har Ki Dun Cradle
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant">
                  11,700 ft • 47 km
                </p>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-2.5 min-w-[140px] shrink-0 shadow-sm">
                <span className="font-label-sm text-label-sm text-error font-medium">
                  Challenging
                </span>
                <p className="font-title-md text-[13px] text-on-surface truncate">
                  Bali Pass Crossing
                </p>
                <p className="font-body-sm text-[11px] text-on-surface-variant">
                  16,207 ft • 66 km
                </p>
              </div>
            </div>
          </section>

          {/* Dynamic Summary Bottom Card & CTA */}
          <section className="px-margin mt-space-lg">
            <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-md space-y-space-md">
              <div className="flex items-center justify-between pb-space-sm">
                <div className="flex items-center gap-space-sm">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[18px]">
                      wifi
                    </span>
                  </div>
                  <div>
                    <span className="font-title-md text-title-md text-on-surface block leading-tight">
                      Download on Wi-Fi Only
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Prevent mobile data charges in hills
                    </span>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    checked={wifiOnly}
                    onChange={(e) =>
                      updatePreferences({ wifiOnly: e.target.checked })
                    }
                    className="sr-only peer"
                    type="checkbox"
                  />
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container" />
                </label>
              </div>

              <div className="flex items-center justify-between bg-surface-container-low rounded-lg p-3">
                <div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    Total Package Size
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-headline-sm text-headline-sm text-primary">
                      {totalMb}
                    </span>
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      MB
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block">
                    Estimated Time
                  </span>
                  <div className="flex items-center justify-end gap-1 text-on-surface font-title-md text-title-md">
                    <span className="material-symbols-outlined text-[16px] text-secondary">
                      bolt
                    </span>
                    <span>{estTime}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-space-sm pt-1">
                <button
                  onClick={triggerDownload}
                  disabled={dlState === "downloading"}
                  className={`w-full h-12 ${
                    dlState === "done" ? "bg-primary" : "bg-primary-container"
                  } text-on-primary rounded-lg font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-md active:scale-[0.99] transition-transform`}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {dlState === "done" ? "check_circle" : "download"}
                  </span>
                  <span>
                    {dlState === "downloading"
                      ? `Downloading: ${progress}%`
                      : dlState === "done"
                      ? "Region Ready for Offline Use!"
                      : `Start Offline Download (${totalMb} MB)`}
                  </span>
                </button>
                <Link
                  href="/downloads"
                  className="w-full py-2 text-center text-primary font-label-md text-label-md hover:underline flex items-center justify-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    folder_managed
                  </span>
                  Manage Saved Storage &amp; Clean Cache
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
