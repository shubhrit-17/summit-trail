"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { getTrekById } from "@/data";
import { useAppState } from "@/context/AppStateContext";

type TabId = "tab-overview" | "tab-itinerary" | "tab-geography" | "tab-culture" | "tab-permits";

const tabs: { id: TabId; label: string }[] = [
  { id: "tab-overview", label: "Overview" },
  { id: "tab-itinerary", label: "Itinerary" },
  { id: "tab-geography", label: "Geography" },
  { id: "tab-culture", label: "Culture" },
  { id: "tab-permits", label: "Permits" },
];

export default function TrekOverviewView({ trekId }: { trekId: string }) {
  const router = useRouter();
  const trek = getTrekById(trekId);
  const {
    isTrekBookmarked,
    toggleTrekBookmark,
    isMapDownloaded,
    addDownloadedMap,
    showToast,
  } = useAppState();
  const [activeTab, setActiveTab] = useState<TabId>("tab-overview");
  const bookmarked = isTrekBookmarked(trek.id);
  const mapKey = `${trek.id}-map`;
  const alreadyCached = isMapDownloaded(mapKey);
  const [downloadState, setDownloadState] = useState<"idle" | "downloading" | "done">("idle");

  const handleDownloadTopo = () => {
    if (alreadyCached) {
      showToast(`${trek.name} offline pack is already cached`);
      return;
    }
    if (downloadState !== "idle") return;
    setDownloadState("downloading");
    setTimeout(() => {
      addDownloadedMap(mapKey, trek.name);
      setDownloadState("done");
    }, 1200);
  };

  const handleShare = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: trek.name,
          text: `${trek.name} trek overview on Summit Trail.`,
          url: window.location.href,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Trail link copied to clipboard");
      }
    } catch {
      // Ignore share cancellation
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Explore" variant="brand" />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface flex-1">
        <div className="flex flex-col w-full pb-16">
          {/* Trek Hero Visual Container */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-md bg-surface-container">
            <div
              className="relative h-72 sm:h-80 w-full bg-cover bg-center"
              style={{ backgroundImage: `url('${trek.heroImage}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-black/30" />

              <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                <button
                  aria-label="Go Back"
                  onClick={() => router.back()}
                  className="w-10 h-10 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface flex items-center justify-center shadow-sm active:scale-95 transition-transform"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    aria-label="Share Trail"
                    onClick={handleShare}
                    className="w-10 h-10 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface flex items-center justify-center shadow-sm active:scale-95 transition-transform"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">share</span>
                  </button>
                  <button
                    aria-label="Save to Bookmarks"
                    onClick={() => toggleTrekBookmark(trek.id, trek.name)}
                    className={`w-10 h-10 rounded-full bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center shadow-sm active:scale-95 transition-transform ${
                      bookmarked ? "text-primary" : "text-on-surface"
                    }`}
                    type="button"
                  >
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{
                        fontVariationSettings: bookmarked ? "'FILL' 1" : "'FILL' 0",
                      }}
                    >
                      {bookmarked ? "bookmark" : "bookmark_border"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="absolute bottom-4 inset-x-4 flex flex-col gap-2 z-10">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-md shadow-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-container" />
                    </span>
                    <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                      {trek.status}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/75 backdrop-blur-md text-primary-fixed">
                    <span className="material-symbols-outlined text-[14px]">landscape</span>
                    <span className="font-label-sm text-label-sm">{trek.regionLabel}</span>
                  </div>
                </div>
                <div>
                  <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-primary font-bold tracking-tight">
                    {trek.name}
                  </h2>
                  <p className="font-body-sm text-body-sm text-surface-container-high flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[14px]">pin_drop</span>
                    {trek.park}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Trail Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
            <div className="bg-surface-container-lowest p-3 rounded-xl flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm text-label-sm uppercase">Distance</span>
                <span className="material-symbols-outlined text-primary-container text-[18px]">
                  straighten
                </span>
              </div>
              <div className="mt-2">
                <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {trek.distance}
                </span>
                <span className="block font-body-sm text-body-sm text-on-surface-variant">
                  {trek.distanceNote}
                </span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded-xl flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm text-label-sm uppercase">Max Altitude</span>
                <span className="material-symbols-outlined text-primary-container text-[18px]">
                  altitude
                </span>
              </div>
              <div className="mt-2">
                <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {trek.maxAltitude}
                </span>
                <span className="block font-body-sm text-body-sm text-on-surface-variant">
                  {trek.altitudeMetric}
                </span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded-xl flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm text-label-sm uppercase">Duration</span>
                <span className="material-symbols-outlined text-primary-container text-[18px]">
                  schedule
                </span>
              </div>
              <div className="mt-2">
                <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {trek.duration}
                </span>
                <span className="block font-body-sm text-body-sm text-on-surface-variant">
                  {trek.durationNote}
                </span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-3 rounded-xl flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm text-label-sm uppercase">Difficulty</span>
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  signal_cellular_alt
                </span>
              </div>
              <div className="mt-2">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                  {trek.difficulty}
                </span>
                <span className="block font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {trek.grade}
                </span>
              </div>
            </div>
          </div>

          {/* Live Trail Status Banner */}
          <div className="mt-3 bg-surface-container-low rounded-xl p-3 flex items-start gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center shrink-0 text-primary">
              <span className="material-symbols-outlined text-[18px]">wb_sunny</span>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-label-md text-label-md text-primary font-bold">
                  {trek.seasonHeadline}
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {trek.seasonNote}
              </p>
            </div>
          </div>

          {/* Interactive Segmented Navigation Tabs */}
          <div className="mt-5 w-full overflow-x-auto scrollbar-none">
            <div
              className="flex items-center gap-1.5 p-1 bg-surface-container rounded-full min-w-max"
              role="tablist"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={
                      isActive
                        ? "px-4 py-2 rounded-full font-label-md text-label-md transition-all duration-200 bg-primary text-on-primary shadow-sm"
                        : "px-4 py-2 rounded-full font-label-md text-label-md transition-all duration-200 text-on-surface-variant hover:text-on-surface"
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === "tab-overview" && (
            <div className="flex flex-col gap-4 mt-4">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <h3 className="font-title-lg text-title-lg text-on-surface font-bold">
                  {trek.summaryTitle}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {trek.summaryParagraph1}
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  {trek.summaryParagraph2}
                </p>
              </div>

              <div className="bg-surface-container-low p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <h4 className="font-title-md text-title-md text-on-surface font-semibold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary-container text-[20px]">
                      ac_unit
                    </span>
                    Live Conditions (Station: High Camp)
                  </h4>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Updated 1h ago
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="bg-surface-container-lowest p-2.5 rounded-lg">
                    <span className="font-label-sm text-label-sm text-on-surface-variant block">
                      Base Camp Temp
                    </span>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {trek.baseTemp}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant block">
                      Low wind • Stable
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest p-2.5 rounded-lg">
                    <span className="font-label-sm text-label-sm text-on-surface-variant block">
                      Summit Crest Temp
                    </span>
                    <span className="font-headline-sm text-headline-sm text-tertiary font-bold">
                      {trek.summitTemp}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant block">
                      Clear alpine visibility
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest p-2.5 rounded-lg">
                    <span className="font-label-sm text-label-sm text-on-surface-variant block">
                      Snowpack Quality
                    </span>
                    <span className="font-headline-sm text-headline-sm text-primary-container font-bold">
                      {trek.snowpack}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant block">
                      Traction verified
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest p-2.5 rounded-lg">
                    <span className="font-label-sm text-label-sm text-on-surface-variant block">
                      Summit Window
                    </span>
                    <span className="font-headline-sm text-headline-sm text-primary font-bold">
                      {trek.summitWindow}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant block">
                      Optimal sunrise light
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <h4 className="font-title-md text-title-md text-on-surface font-semibold mb-3">
                  Trail Highlights
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <span className="material-symbols-outlined text-[16px]">pool</span>
                    </div>
                    <div>
                      <h5 className="font-label-lg text-label-lg text-on-surface">
                        Glacial Lakes &amp; High Meadows
                      </h5>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Scenic alpine camps framed by deodar pine canopies and panoramic snow ridges.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <span className="material-symbols-outlined text-[16px]">wb_twilight</span>
                    </div>
                    <div>
                      <h5 className="font-label-lg text-label-lg text-on-surface">
                        Dawn Ridge Push to {trek.maxAltitude}
                      </h5>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Headlamp-guided early ascent yielding a golden sunrise across the Great Himalayan Arc.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <span className="material-symbols-outlined text-[16px]">forest</span>
                    </div>
                    <div>
                      <h5 className="font-label-lg text-label-lg text-on-surface">
                        Protected Conservation Corridor
                      </h5>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Offline topo GPS waypoints with spring sources and forest range checkposts.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ITINERARY */}
          {activeTab === "tab-itinerary" && (
            <div className="flex flex-col gap-3 mt-4">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm">
                    Day 1
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    4 km • 4 hrs
                  </span>
                </div>
                <h4 className="font-title-md text-title-md text-on-surface font-semibold mt-2">
                  Sankri Basecamp to Juda Ka Talab
                </h4>
                <div className="flex items-center gap-3 mt-1 text-on-surface-variant font-body-sm text-body-sm">
                  <span>6,400 ft → 9,100 ft</span>
                  <span>•</span>
                  <span className="text-primary-container font-semibold">+2,700 ft ascent</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                  Begin climbing past rustic wooden homes into a thick forest of maple and deodar trees.
                </p>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm">
                    Day 2
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    3.5 km • 3 hrs
                  </span>
                </div>
                <h4 className="font-title-md text-title-md text-on-surface font-semibold mt-2">
                  High Camp &amp; Acclimatization Ridge
                </h4>
                <div className="flex items-center gap-3 mt-1 text-on-surface-variant font-body-sm text-body-sm">
                  <span>9,100 ft → 11,250 ft</span>
                  <span>•</span>
                  <span className="text-primary-container font-semibold">+2,150 ft ascent</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                  Emerge onto expansive snowy meadows (bugyals) beneath the main summit crest.
                </p>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm ring-1 ring-primary/10">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                    Day 3 • Summit Day
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    6 km • 7 hrs
                  </span>
                </div>
                <h4 className="font-title-md text-title-md text-on-surface font-semibold mt-2">
                  Ridge Push to {trek.maxAltitude} &amp; Return Descent
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                  Pre-dawn alpine push for 360-degree sunrise vistas followed by controlled descent to lower forest camp.
                </p>
              </div>

              <Link
                href="/treks/kedarkantha/itinerary"
                className="w-full py-2.5 rounded-xl bg-primary-fixed text-primary font-label-md text-label-md flex items-center justify-center gap-1.5"
              >
                <span>Open Full Stage-by-Stage Guide</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          )}

          {/* TAB 3: GEOGRAPHY & TERRAIN */}
          {activeTab === "tab-geography" && (
            <div className="flex flex-col gap-4 mt-4">
              <div
                className="w-full h-52 bg-cover bg-center rounded-xl shadow-sm relative overflow-hidden"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQqbkjmX94Mzt_9DUv87KTh1KcS0nb9uWr8aD8lu4_4hEehT4h_ZX2RHSFDyUaPeHoPu_QWaNLQZZUWP6nPFH_Hpg97SntOPdV8lMJgCku6wCltQKy9gWXQIR9coTzoGKjw8aveGs35Baboo2Y1cHpITEY9dpw25ExqvQ-3uDXe1gy8jcwGLv4uYMgwEl2GJ9OJwWrGTe8kIpTkqZ_yxqmGDFnP8CStPaafEFQSDU')",
                }}
              >
                <div className="absolute inset-0 bg-primary/20" />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-[14px]">terrain</span>
                  Apex {trek.maxAltitude}
                </div>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <h4 className="font-title-md text-title-md text-on-surface font-semibold">
                  Topography &amp; River Basin
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  Carved across glaciated granite and high-grade gneiss ridges, this corridor spans oak-conifer belts up through alpine meadows.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-on-surface">
                  <div className="bg-surface-container-low p-2.5 rounded-lg">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Ridge Angle
                    </span>
                    <p className="font-title-md text-title-md font-semibold mt-0.5">25° – 38°</p>
                  </div>
                  <div className="bg-surface-container-low p-2.5 rounded-lg">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Vegetation Limit
                    </span>
                    <p className="font-title-md text-title-md font-semibold mt-0.5">10,800 ft</p>
                  </div>
                </div>
              </div>
              <Link
                href="/treks/kedarkantha/dossier"
                className="w-full py-2.5 rounded-xl bg-primary-fixed text-primary font-label-md text-label-md flex items-center justify-center gap-1.5"
              >
                <span>Open Geography &amp; Nature Dossier</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          )}

          {/* TAB 4: CULTURE & LORE */}
          {activeTab === "tab-culture" && (
            <div className="flex flex-col gap-4 mt-4">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 text-secondary">
                  <span className="material-symbols-outlined text-[20px]">temple_hindu</span>
                  <h4 className="font-title-md text-title-md font-semibold">
                    Sacred Peaks &amp; Himalayan Lore
                  </h4>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  High passes and summit cairns across this region hold deep spiritual reverence among pastoralist villagers and pilgrims. Always circumambulate stone shrines clockwise.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <h4 className="font-title-md text-title-md text-on-surface font-semibold">
                  Kath-Kuni Himalayan Architecture
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
                  Basecamp hamlets preserve mortar-free interlocking cedar timber and stone houses engineered for Himalayan seismicity.
                </p>
              </div>
              <Link
                href="/treks/kedarkantha/dossier"
                className="w-full py-2.5 rounded-xl bg-primary-fixed text-primary font-label-md text-label-md flex items-center justify-center gap-1.5"
              >
                <span>Open Full Culture Dossier</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          )}

          {/* TAB 5: PERMITS & ECO-REGULATIONS */}
          {activeTab === "tab-permits" && (
            <div className="flex flex-col gap-4 mt-4">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-title-md text-title-md text-on-surface font-semibold">
                    Forest Entry &amp; Clearances
                  </h4>
                  <span className="px-2 py-0.5 rounded bg-primary-fixed text-primary font-label-sm text-label-sm">
                    Mandatory
                  </span>
                </div>
                <div className="space-y-3 font-body-sm text-body-sm">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low">
                    <div>
                      <p className="font-label-md text-label-md text-on-surface">
                        Indian Citizens Entry Fee
                      </p>
                      <span className="text-on-surface-variant">State Forest Checkpost</span>
                    </div>
                    <span className="font-title-md text-title-md text-primary font-bold">
                      ₹150 / person
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container-low">
                    <div>
                      <p className="font-label-md text-label-md text-on-surface">
                        Forest Green Eco-Tax
                      </p>
                      <span className="text-on-surface-variant">Trail cleanup maintenance</span>
                    </div>
                    <span className="font-title-md text-title-md text-primary font-bold">
                      ₹50 / tent
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/treks/kedarkantha/permits"
                className="w-full py-2.5 rounded-xl bg-primary-fixed text-primary font-label-md text-label-md flex items-center justify-center gap-1.5"
              >
                <span>Open Full Permits &amp; Travel Guide</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          )}

          {/* Persistent Sticky Bottom Action Deck */}
          <div className="fixed bottom-20 inset-x-0 px-margin z-40 max-w-lg mx-auto pointer-events-none">
            <div className="pointer-events-auto p-2 bg-surface-container-lowest/90 backdrop-blur-xl rounded-2xl shadow-xl flex items-center gap-2">
              <button
                onClick={handleDownloadTopo}
                className="flex-1 bg-primary text-on-primary py-2.5 px-3.5 rounded-xl flex items-center justify-between active:scale-[0.98] transition-transform"
                type="button"
              >
                {alreadyCached || downloadState === "done" ? (
                  <div className="flex items-center gap-2 py-1">
                    <span className="material-symbols-outlined text-[20px] text-primary-fixed">
                      cloud_done
                    </span>
                    <span className="font-label-md text-label-md text-on-primary font-medium">
                      Ready for Offline Navigation!
                    </span>
                  </div>
                ) : downloadState === "downloading" ? (
                  <div className="flex items-center gap-2 py-1">
                    <span className="material-symbols-outlined animate-spin text-[20px] text-primary-fixed">
                      sync
                    </span>
                    <span className="font-label-md text-label-md text-on-primary font-medium">
                      Downloading {trek.topoSizeMb} MB Offline Map...
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2.5 text-left min-w-0">
                      <span className="material-symbols-outlined text-[24px] text-primary-fixed shrink-0">
                        offline_pin
                      </span>
                      <div className="min-w-0">
                        <span className="font-label-lg text-label-lg text-on-primary font-bold block truncate">
                          Download Topo Pack
                        </span>
                        <span className="font-label-sm text-label-sm text-primary-fixed-dim block truncate">
                          {trek.topoSizeMb} MB • Topo 1:25k, GPX &amp; Audio
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-[18px] text-on-primary ml-1 shrink-0">
                      download
                    </span>
                  </>
                )}
              </button>

              <Link
                aria-label="View 3D Topo Map"
                href={`/maps/interactive?trek=${trek.id}`}
                className="w-12 h-12 bg-surface-container text-primary rounded-xl flex flex-col items-center justify-center active:scale-95 transition-transform shrink-0"
              >
                <span className="material-symbols-outlined text-[22px]">view_in_ar</span>
                <span className="font-label-sm text-[9px] uppercase font-bold tracking-tight">
                  3D Map
                </span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <BottomNav activeTab="explore" />
    </div>
  );
}
