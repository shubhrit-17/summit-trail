"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
import { TREK_CATALOG, sampleData } from "@/data";
import { useAppState } from "@/context/AppStateContext";

const UNIT_OPTIONS = [
  { label: "Indian Hybrid (ft + km)", tag: "ft / km" },
  { label: "Pure Metric (m + km)", tag: "m / km" },
  { label: "Imperial (ft + miles)", tag: "ft / mi" },
];

export default function ProfilePage() {
  const { userProfile, brand } = sampleData;
  const {
    preferences,
    updatePreferences,
    customWaypoints,
    downloadedMapIds,
    showToast,
  } = useAppState();
  const [cacheState, setCacheState] = useState<"idle" | "clearing" | "freed">(
    preferences.cacheCleared ? "freed" : "idle"
  );

  const unitIdx = preferences.unitIdx % UNIT_OPTIONS.length;
  const wifiOnly = preferences.wifiOnly;

  const handleClearCache = () => {
    if (cacheState !== "idle") return;
    setCacheState("clearing");
    setTimeout(() => {
      setCacheState("freed");
      updatePreferences({ cacheCleared: true });
      showToast("Temporary tile cache cleared (340 MB freed)");
    }, 600);
  };

  const handleExportGpx = () => {
    const wpts = customWaypoints
      .map(
        (w, i) =>
          `  <wpt lat="${(31.02 + i * 0.005).toFixed(4)}" lon="${(
            78.17 +
            i * 0.005
          ).toFixed(4)}"><name>${w.name}</name><desc>${w.altitude} - ${w.note}</desc></wpt>`
      )
      .join("\n");
    const trks = TREK_CATALOG.slice(0, 3)
      .map(
        (t) =>
          `  <trk><name>${t.name}</name><trkseg>${t.route
            .map(([lon, lat]) => `<trkpt lat="${lat}" lon="${lon}"/>`)
            .join("")}</trkseg></trk>`
      )
      .join("\n");
    const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Summit Trail India">\n${wpts}\n${trks}\n</gpx>`;
    try {
      const blob = new Blob([gpx], { type: "application/gpx+xml" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "summit-trail-india-waypoints.gpx";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Exported GPX tracks & waypoints");
    } catch {
      showToast("GPX export ready");
    }
  };

  return (
    <>
      <Header
        title="Profile"
        variant="back"
        rightVariant="profile"
        onMoreClick={() => showToast(`${brand.name} ${brand.version} • ${brand.partner}`)}
      />
      <main className="flex flex-col relative w-full px-margin pt-16 pb-safe bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-10">
          {/* Profile Header Card */}
          <section className="flex flex-col bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-md">
            <div className="flex items-center gap-space-md">
              <div className="relative shrink-0">
                <img
                  alt={userProfile.name}
                  className="w-16 h-16 rounded-full object-cover shadow-sm"
                  src={userProfile.avatarUrl}
                />
                <div className="absolute -bottom-1 -right-1 bg-primary text-on-primary rounded-full p-0.5 flex items-center justify-center shadow-sm">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-space-xs">
                  <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">
                    {userProfile.name}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-1.5 mt-1 bg-surface-container-high px-2 py-0.5 rounded-full w-fit">
                  <span
                    className="material-symbols-outlined text-primary text-[14px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    altitude
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {userProfile.badge}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-space-xs mt-space-md pt-space-sm bg-surface-container-low rounded-lg p-space-sm text-center">
              <div className="flex flex-col items-center">
                <span className="font-headline-sm text-headline-sm text-primary">
                  {userProfile.stats.treksDone}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-0.5 leading-tight">
                  Treks Done
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-headline-sm text-headline-sm text-primary">
                  {userProfile.stats.kmHiked}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-0.5 leading-tight">
                  km Hiked
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-headline-sm text-headline-sm text-secondary">
                  {userProfile.stats.maxAscent}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-0.5 leading-tight">
                  ft Max Ascent
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-headline-sm text-headline-sm text-primary">
                  {downloadedMapIds.length}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-0.5 leading-tight">
                  Topos Saved
                </span>
              </div>
            </div>
          </section>

          {/* Trek History & Logged Routes */}
          <section className="flex flex-col bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-md">
            <div className="flex items-center justify-between mb-space-sm">
              <div className="flex items-center gap-space-xs">
                <span
                  className="material-symbols-outlined text-primary text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  route
                </span>
                <h3 className="font-title-md text-title-md text-on-surface">
                  Trek Log &amp; GPX Records
                </h3>
              </div>
              <span className="font-label-sm text-label-sm text-primary-container bg-primary-fixed px-2 py-0.5 rounded-full font-semibold">
                2 Active GPX
              </span>
            </div>
            <div className="flex flex-col gap-space-xs mb-space-sm">
              {userProfile.trekLogs.map((log) => (
                <Link
                  key={log.id}
                  href={log.href}
                  className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors"
                >
                  <div className="flex items-center gap-space-sm min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-primary">
                      <span className="material-symbols-outlined text-[20px]">
                        {log.icon}
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-body-md text-body-md font-semibold text-on-surface truncate">
                        {log.name}
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {log.meta}
                      </span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                    chevron_right
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/onboarding/experience"
              className="flex items-center justify-center gap-space-xs py-space-xs text-primary font-label-lg text-label-lg hover:opacity-80 transition-opacity"
            >
              <span>Calibrate Experience &amp; Onboarding</span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </Link>
          </section>

          {/* Preferences & Regional Settings */}
          <section className="flex flex-col bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-md">
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-space-sm">
              Preferences &amp; Display
            </h3>
            <div className="flex items-center justify-between py-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  straighten
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    Units of Measurement
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {UNIT_OPTIONS[unitIdx].label}
                  </span>
                </div>
              </div>
              <button
                className="bg-surface-container px-3 py-1.5 rounded-lg text-primary font-label-sm text-label-sm flex items-center gap-1 active:scale-95 transition-all"
                onClick={() =>
                  updatePreferences({
                    unitIdx: (unitIdx + 1) % UNIT_OPTIONS.length,
                  })
                }
                type="button"
              >
                <span>{UNIT_OPTIONS[unitIdx].tag}</span>
                <span className="material-symbols-outlined text-[16px]">
                  sync_alt
                </span>
              </button>
            </div>
            <div className="h-px bg-surface-container-high my-space-xs" />
            <div className="flex items-center justify-between py-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  translate
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    App Language
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Regional trail vernacular
                  </span>
                </div>
              </div>
              <div className="relative">
                <select
                  aria-label="App Language"
                  value={preferences.language}
                  onChange={(e) => {
                    updatePreferences({ language: e.target.value });
                    showToast(`Language set to ${e.target.value}`);
                  }}
                  className="bg-surface-container text-on-surface font-label-sm text-label-sm rounded-lg px-2.5 py-1.5 pr-7 appearance-none focus:outline-none cursor-pointer border-0"
                >
                  <option>English (India)</option>
                  <option>Hindi (हिंदी)</option>
                  <option>Garhwali (गढ़वळि)</option>
                  <option>Bengali (বাংলা)</option>
                  <option>Marathi (मराठी)</option>
                </select>
                <span className="material-symbols-outlined absolute right-1.5 top-2 pointer-events-none text-[16px] text-on-surface-variant">
                  arrow_drop_down
                </span>
              </div>
            </div>
            <div className="h-px bg-surface-container-high my-space-xs" />
            <div className="flex items-center justify-between py-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  explore
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    Offline Coordinate Format
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Grid format for SAR/Compass
                  </span>
                </div>
              </div>
              <div className="relative">
                <select
                  aria-label="Offline Coordinate Format"
                  value={preferences.coordFormat}
                  onChange={(e) => {
                    updatePreferences({ coordFormat: e.target.value });
                    showToast(`Coordinate format: ${e.target.value}`);
                  }}
                  className="bg-surface-container text-on-surface font-label-sm text-label-sm rounded-lg px-2.5 py-1.5 pr-7 appearance-none focus:outline-none cursor-pointer border-0"
                >
                  <option>GPS (DD°MM&apos;SS&quot;)</option>
                  <option>UTM Grid</option>
                  <option>MGRS (Military)</option>
                  <option>Decimal (DD.dddd)</option>
                </select>
                <span className="material-symbols-outlined absolute right-1.5 top-2 pointer-events-none text-[16px] text-on-surface-variant">
                  arrow_drop_down
                </span>
              </div>
            </div>
          </section>

          {/* Storage & Offline Cache Manager */}
          <section className="flex flex-col bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-md">
            <div className="flex items-center justify-between mb-space-sm">
              <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                Offline Cache &amp; Storage
              </h3>
              <span className="font-label-sm text-label-sm text-secondary font-semibold">
                {userProfile.storage.usedGb} GB / {userProfile.storage.limitGb}.0 GB
              </span>
            </div>
            <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden flex mb-space-sm">
              <div className="h-full bg-primary" style={{ width: "26%" }} />
              <div className="h-full bg-secondary" style={{ width: "8%" }} />
              <div
                className="h-full bg-primary-fixed-dim"
                style={{ width: "5%" }}
              />
            </div>
            <div className="flex items-center gap-space-md mb-space-sm text-label-sm font-label-sm text-on-surface-variant">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>Topo ({userProfile.storage.topoGb} GB)</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <span>Satellite ({userProfile.storage.satelliteMb} MB)</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary-fixed-dim" />
                <span>Temp GPX</span>
              </div>
            </div>
            <Link
              href="/downloads"
              className="flex items-center justify-between py-space-sm hover:opacity-90 cursor-pointer"
            >
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  downloading
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    Manage Offline Topo Regions
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Garhwal, Pir Panjal, Sahyadri
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                chevron_right
              </span>
            </Link>
            <div className="h-px bg-surface-container-high my-space-xs" />
            <div className="flex items-center justify-between py-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  wifi
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    Download Over Wi-Fi Only
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Prevents high satellite data usage
                  </span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  checked={wifiOnly}
                  onChange={(e) => updatePreferences({ wifiOnly: e.target.checked })}
                  className="sr-only peer"
                  type="checkbox"
                />
                <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
              </label>
            </div>
            <div className="h-px bg-surface-container-high my-space-xs" />
            <div className="pt-space-xs">
              <button
                onClick={handleClearCache}
                className={`w-full flex items-center justify-center gap-space-xs py-2 px-space-md rounded-lg transition-colors font-label-lg text-label-lg ${
                  cacheState === "freed"
                    ? "bg-primary-fixed text-on-primary-fixed"
                    : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  cleaning_services
                </span>
                <span>
                  {cacheState === "clearing"
                    ? "Clearing..."
                    : cacheState === "freed"
                    ? "Freed 340 MB! Cache clean"
                    : "Clear Temporary Tile Cache (340 MB)"}
                </span>
              </button>
            </div>
          </section>

          {/* Support & Contributions */}
          <section className="flex flex-col bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-md">
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-space-sm">
              Support &amp; Contributions
            </h3>
            <Link
              href="/safety/sos"
              className="flex items-center justify-between py-space-sm cursor-pointer hover:opacity-90"
            >
              <div className="flex items-center gap-space-sm">
                <span
                  className="material-symbols-outlined text-secondary text-[22px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  warning
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    Report Trail Hazard / Landmark
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Landslide, broken cairn, dry water stream
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                chevron_right
              </span>
            </Link>
            <div className="h-px bg-surface-container-high my-space-xs" />
            <Link
              href="/safety/sos"
              className="flex items-center justify-between py-space-sm cursor-pointer hover:opacity-90"
            >
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  contact_emergency
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    SDRF &amp; IMF Emergency Directory
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Uttarakhand, HP, J&amp;K, Sikkim Hotlines
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                chevron_right
              </span>
            </Link>
            <div className="h-px bg-surface-container-high my-space-xs" />
            <Link
              href="/onboarding/location"
              className="flex items-center justify-between py-space-sm cursor-pointer hover:opacity-90"
            >
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  verified_user
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    About {brand.name} {brand.version}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {brand.partner}
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                chevron_right
              </span>
            </Link>
          </section>

          <section className="flex flex-col gap-space-xs">
            <button
              onClick={handleExportGpx}
              className="w-full flex items-center justify-center gap-space-xs py-3 px-space-md rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors font-label-lg text-label-lg"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                file_upload
              </span>
              <span>Export All GPX Tracks &amp; Waypoints</span>
            </button>
            <Link
              href="/onboarding/location"
              className="w-full flex items-center justify-center gap-space-xs py-3 px-space-md rounded-lg bg-error-container text-on-error-container hover:opacity-90 transition-opacity font-label-lg text-label-lg mt-1"
            >
              <span className="material-symbols-outlined text-[18px]">
                logout
              </span>
              <span>Sign Out of Arjun&apos;s Account</span>
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
