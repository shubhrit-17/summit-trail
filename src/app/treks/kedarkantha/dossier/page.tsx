"use client";

import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";

type MonthKey = keyof typeof sampleData.kedarkantha.climateByMonth;

export default function KedarkanthaDossierPage() {
  const [activeTab, setActiveTab] = useState<"geo" | "cult">("geo");
  const [month, setMonth] = useState<MonthKey>("jan");
  const [bookmarked, setBookmarked] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2800);
  };

  const toggleBookmark = () => {
    setBookmarked((prev) => {
      const next = !prev;
      showToast(next ? "Trail Dossier pinned to Saved Guides" : "Removed from Saved Guides");
      return next;
    });
  };

  const climate = sampleData.kedarkantha.climateByMonth[month];

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Explore" variant="brand" />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface flex-1">
        <div className="flex flex-col w-full pb-12">
          {/* Top Dossier Identification */}
          <div className="flex flex-col gap-space-xs mb-space-md">
            <div className="flex items-center gap-space-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[16px] text-primary-container">
                terrain
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider">
                Garhwal Himalayas • 12,500 ft (3,810 m)
              </span>
            </div>
            <div className="flex items-start justify-between gap-space-sm">
              <div className="flex flex-col">
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Kedarkantha Trail Dossier
                </h2>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Govind Pashu Vihar National Park • Uttarkashi, Uttarakhand
                </span>
              </div>
              <button
                aria-label="Bookmark Dossier"
                onClick={toggleBookmark}
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container shadow-sm active:scale-95 transition-transform shrink-0"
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

          {/* Segmented Tab Switcher */}
          <div className="p-1 bg-surface-container rounded-full flex gap-1 mb-space-lg shadow-sm">
            <button
              aria-selected={activeTab === "geo"}
              type="button"
              onClick={() => setActiveTab("geo")}
              className={
                activeTab === "geo"
                  ? "flex-1 py-2.5 px-3 rounded-full font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-1.5 bg-primary-container text-on-primary shadow-sm"
                  : "flex-1 py-2.5 px-3 rounded-full font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-1.5 text-on-surface-variant hover:text-on-surface"
              }
            >
              <span className="material-symbols-outlined text-[18px]">public</span>
              <span>Geography &amp; Nature</span>
            </button>
            <button
              aria-selected={activeTab === "cult"}
              type="button"
              onClick={() => setActiveTab("cult")}
              className={
                activeTab === "cult"
                  ? "flex-1 py-2.5 px-3 rounded-full font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-1.5 bg-primary-container text-on-primary shadow-sm"
                  : "flex-1 py-2.5 px-3 rounded-full font-label-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-1.5 text-on-surface-variant hover:text-on-surface"
              }
            >
              <span className="material-symbols-outlined text-[18px]">temple_hindu</span>
              <span>Culture &amp; Heritage</span>
            </button>
          </div>

          {/* TAB 1: GEOGRAPHY & NATURE */}
          {activeTab === "geo" && (
            <div className="flex flex-col gap-space-lg">
              {/* 1. Landforms & Terrain */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">landscape</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Landforms &amp; Geomorphology
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed">
                    Glacio-Alpine
                  </span>
                </div>
                <div className="relative w-full h-44 rounded-lg overflow-hidden">
                  <img
                    alt="Kedarkantha ridge"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhS7ZLk167ekLs7bPjkmZSTByQLa0hW313RwjrmFB3JU7XEihA3z1f6FNvxr8_HVvhcHVwc7eDkfNogNxtzwb1NZ-iadu7rabbvjp2guZKv7i5mLnTpPM0NRdpybq-BiMYvFFWCmt9leNBJi1a4iMduUPqTwjZGw5CKa9kNW47wcvYF-CXC-UR9J9dbycjoNY4_u0ph0otxmttqpZRoYbsHJu-7U35EQhmX0xJ-KI"
                  />
                  <div className="absolute bottom-2 left-2 bg-inverse-surface/85 backdrop-blur-md px-2.5 py-1 rounded-md text-inverse-on-surface font-label-sm text-label-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">altitude</span>
                    <span>Apex Cirque: 12,500 ft (3,810m)</span>
                  </div>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Kedarkantha occupies a classic pyramidal horn ridge structure sculpted by past glacial erosion. The gradient traverses from alluvial river terraces into glacial moraines, extensive sub-alpine meadows (<em>bugyals</em>), and a sharp windswept scree crest.
                </p>
                <div className="bg-surface-container-low rounded-lg p-space-sm flex flex-col gap-space-xs">
                  <div className="flex justify-between items-center text-on-surface font-label-sm text-label-sm">
                    <span>Sankri Basecamp</span>
                    <span className="font-label-md text-primary-container">
                      ▲ +6,100 ft Vertical Gain
                    </span>
                    <span>Summit Peak</span>
                  </div>
                  <div className="w-full bg-surface-container-highest h-2.5 rounded-full overflow-hidden relative">
                    <div className="bg-primary-container h-full rounded-full w-full" />
                  </div>
                  <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                    <span>6,400 ft / 1,950m</span>
                    <span>Juda Ka Talab (9,100 ft)</span>
                    <span>12,500 ft / 3,810m</span>
                  </div>
                </div>
              </div>

              {/* 2. Hydrology & Basins */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">water</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Hydrology &amp; Basins
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                    Tons Sub-basin
                  </span>
                </div>
                <div className="relative w-full h-40 rounded-lg overflow-hidden">
                  <img
                    alt="Juda Ka Talab glacial tarn"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT33hd-UGpzmxOCxQHyLUIrsbqSmIfyMWCbp0v5WkxYzQtADtIKt04rkOhHquMXNIq8qtFXmJnOc7piL7JAQ3V-xceKwjpGRCzk6XKFijBy1XILLzA4RoSP80xxSNr0gv7BocUbbJ9TeN3xP0aKp-A0dBasRoqSCLJ0ScTrODl5DMZwogZJul2Jf6blUoU9JRmU-qRbvw_Ok-n9Q0vve4rJZRB0xxy9zw0RDyj-i0"
                  />
                  <div className="absolute top-2 right-2 bg-surface-container-lowest/90 backdrop-blur-md px-2 py-0.5 rounded-full font-label-sm text-label-sm text-primary-container flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">ac_unit</span>
                    <span>Juda Ka Talab (Freeze: Dec–Mar)</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-space-sm mt-1">
                  <div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Drainage System
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      Supin &amp; Tons Rivers
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Primary Yamuna drainage tributary with perennial snowmelt feeds.
                    </span>
                  </div>
                  <div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Potable Water Rule
                    </span>
                    <span className="font-title-md text-title-md text-secondary">
                      Boil or Micropore
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Alpine streams safe at source; filter sediment during snowmelt thaw.
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. 360 Summit Panorama */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">explore</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      360° Summit Panorama
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Apex Sightlines
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Kedarkantha’s isolated vantage offers unobstructed visual azimuths to major Garhwal peaks.
                </p>
                <div className="flex gap-space-sm overflow-x-auto pb-1 -mx-space-md px-space-md scrollbar-none">
                  {[
                    {
                      bearing: "015° NNE",
                      alt: "20,722 ft",
                      name: "Swargarohini",
                      desc: "Tri-peak massif; Stairway to heaven in epic Mahabharata.",
                    },
                    {
                      bearing: "065° ENE",
                      alt: "20,738 ft",
                      name: "Bandarpoonch",
                      desc: "Monkey's Tail twin crest, major source glacier for Yamunotri.",
                    },
                    {
                      bearing: "072° ENE",
                      alt: "20,955 ft",
                      name: "Black Peak",
                      desc: "Kalanag serpent face, most prominent dark dome in the range.",
                    },
                    {
                      bearing: "330° NNW",
                      alt: "19,850 ft",
                      name: "Ranglana Peak",
                      desc: "Guarding the Rupin and Supin river gorge divide.",
                    },
                  ].map((pk) => (
                    <div
                      key={pk.name}
                      className="shrink-0 w-44 bg-surface-container-low p-space-sm rounded-lg flex flex-col gap-1"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-label-sm text-label-sm px-1.5 py-0.5 rounded bg-surface-container-highest text-on-surface">
                          {pk.bearing}
                        </span>
                        <span className="font-label-sm text-label-sm text-secondary font-bold">
                          {pk.alt}
                        </span>
                      </div>
                      <span className="font-title-md text-title-md text-on-surface">{pk.name}</span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {pk.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Botanical Eco-Zones */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">forest</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Botanical Eco-Zones
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed">
                    Montane to Tundra
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-space-xs">
                  <div className="flex items-start gap-space-sm p-space-sm bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary-container mt-0.5 text-[22px]">
                      park
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-label-lg text-label-lg text-on-surface">
                          Brown Oak &amp; Conifers
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          6,400 - 8,800 ft
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        <em>Quercus semecarpifolia</em> (Kharshu oak) and tall{" "}
                        <em>Pinus wallichiana</em> (Blue Pine) forming rich leaf mulch canopies.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-sm p-space-sm bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary-container mt-0.5 text-[22px]">
                      local_florist
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-label-lg text-label-lg text-on-surface">
                          Rhododendron Belt
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          8,800 - 10,800 ft
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        <em>Rhododendron arboreum</em> (Buransh) vibrant scarlet blooms in March-April, transitioning into <em>R. campanulatum</em>.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-sm p-space-sm bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary-container mt-0.5 text-[22px]">
                      grass
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-label-lg text-label-lg text-on-surface">
                          Alpine Bugyal &amp; Juniper
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          10,800 - 12,500 ft
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Prostrate dwarf juniper scrub, medicinal herbs (<em>Potentilla</em>, wild mint), and sub-zero frost-tolerant turfgrasses.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 5. High-Altitude Fauna */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">flutter_dash</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      High-Altitude Fauna
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant">
                    Govind Sanctuary
                  </span>
                </div>
                <div className="relative w-full h-40 rounded-lg overflow-hidden">
                  <img
                    alt="Himalayan Monal"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqByKWMjQIkxwSJY5T-pDIWzejfsg-DxiffvpoQPQTCbVHjs_oORRcxPd2ZxDD6AWIBl-_nZbz9qwMTV8wq2JCJGgskbEgb3sjQmVeRiwwkSidwVMVconJjqF8-GtBVeMIxLgCx4v55p9bbL0wujQ7iUF0JpnJ_at6tI4DfhHDs4HhW2G47fx7UDYJzGnpEf9uyDVHCYQPVGsVmJg7ZPoxONVtTAEtt5oAmhkgxbM"
                  />
                  <div className="absolute bottom-2 left-2 bg-inverse-surface/85 backdrop-blur-md px-2.5 py-1 rounded-md text-inverse-on-surface font-label-sm text-label-sm">
                    Uttarakhand State Bird: Himalayan Monal (<em>Lophophorus impejanus</em>)
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-space-sm">
                  <div className="p-space-sm bg-surface-container-low rounded-lg flex flex-col">
                    <div className="flex items-center gap-1 text-primary-container mb-1">
                      <span className="material-symbols-outlined text-[18px]">cruelty_free</span>
                      <span className="font-title-md text-title-md text-on-surface">Musk Deer</span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      <em>Moschus chrysogaster</em>. Shy alpine resident in dense birch sub-canopies above 9,500 ft.
                    </span>
                  </div>
                  <div className="p-space-sm bg-surface-container-low rounded-lg flex flex-col">
                    <div className="flex items-center gap-1 text-primary-container mb-1">
                      <span className="material-symbols-outlined text-[18px]">flight</span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Lammergeier
                      </span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Bearded Vulture with 2.8m wingspan riding thermals over Kedarkantha ridgeline.
                    </span>
                  </div>
                </div>
              </div>

              {/* 6. Climate & Snowline Matrix */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">thermostat</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Climate &amp; Snowline Matrix
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary-container font-label-md">
                    12-Mo Data
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-space-xs">
                  <div className="p-2 bg-surface-container-low rounded-lg flex flex-col text-center">
                    <span className="font-label-sm text-label-sm text-secondary">DEC - FEB</span>
                    <span className="font-title-md text-title-md text-on-surface">
                      -12° to 3°C
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Heavy Snowpack
                    </span>
                  </div>
                  <div className="p-2 bg-surface-container-low rounded-lg flex flex-col text-center">
                    <span className="font-label-sm text-label-sm text-primary-container">
                      MAR - JUN
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">4° to 18°C</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Rhododendrons
                    </span>
                  </div>
                  <div className="p-2 bg-surface-container-low rounded-lg flex flex-col text-center">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      SEP - NOV
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">0° to 14°C</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Crystal Visibility
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-space-xs mt-1 bg-surface-container-low p-space-sm rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-label-md text-label-md text-on-surface">
                      Inspect Month Profile:
                    </span>
                    <select
                      className="bg-surface-container-lowest border-0 focus:ring-0 text-on-surface font-label-sm text-label-sm rounded-md px-2 py-1 outline-none"
                      value={month}
                      onChange={(e) => setMonth(e.target.value as MonthKey)}
                    >
                      <option value="jan">January (Peak Winter)</option>
                      <option value="apr">April (Spring Bloom)</option>
                      <option value="jul">July (Monsoon Surge)</option>
                      <option value="oct">October (Autumn Crisp)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1 mt-1">
                    <div className="flex justify-between items-center">
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Summit Temp Range:
                      </span>
                      <span className="font-label-md text-label-md text-on-surface">
                        {climate.temp}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Snowline Level:
                      </span>
                      <span className="font-label-md text-label-md text-on-surface">
                        {climate.snow}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Trail Equipment:
                      </span>
                      <span className="font-label-md text-label-md text-secondary text-right">
                        {climate.gear}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 7. Verified Cartographic Citations */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-xs">
                <div className="flex items-center gap-space-xs text-primary-container">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                  <h4 className="font-title-md text-title-md text-on-surface">
                    Verified Cartographic Citations
                  </h4>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Geospatial telemetry cross-referenced with institutional surveys:
                </p>
                <div className="flex flex-col gap-1.5 mt-1">
                  {[
                    "Survey of India (SOI) Toposheet 53I/1 (1:50,000)",
                    "Wildlife Institute of India (WII) Dehradun Garhwal Flora Census",
                    "IMD High-Altitude Weather Observatory (Munsiyari / Tehri Radar)",
                  ].map((cite) => (
                    <div
                      key={cite}
                      className="flex items-center justify-between text-on-surface font-label-sm text-label-sm p-2 bg-surface-container-lowest rounded-md"
                    >
                      <span>{cite}</span>
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        open_in_new
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CULTURE & HERITAGE */}
          {activeTab === "cult" && (
            <div className="flex flex-col gap-space-lg">
              {/* 1. Basecamps */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">cottage</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Basecamps &amp; Kath-Kuni Dwellings
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                    Sankri &amp; Saur
                  </span>
                </div>
                <div className="relative w-full h-44 rounded-lg overflow-hidden">
                  <img
                    alt="Sankri Kath-Kuni village"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF04IM1iglGB4jn1MF6SAv4LypgxtCm7Y_S89-4itxfY5mMFbmr1YwrgeNtFXzFvFPWeNZ6PeGQLMYki-hx4Cxnz3Aj11Irkj1CA_1HGjytQRSW4EXRYxm_dSV7n9mEwyr4LY_b0dMJtJUmh0IqwBsHX12lVgnOcxGDtDkmn9uznzlIkZ1kP40cCPj09uwNkXJABVBHV9Wp9R5JeGnJC-Q3D-WF67GDElhykxg3kU"
                  />
                  <div className="absolute bottom-2 left-2 bg-inverse-surface/85 backdrop-blur-md px-2.5 py-1 rounded-md text-inverse-on-surface font-label-sm text-label-sm">
                    Indigenous Kath-Kuni Timber Architecture
                  </div>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  The basecamp hamlet of Sankri and adjacent Saur preserve ancient{" "}
                  <strong>Kath-Kuni</strong> architectural design: interlocking deodar logs alternated with chiseled schist stone without mortar, granting seismic resilience over centuries of Himalayan earthquakes.
                </p>
                <div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Saur Village Pastoral Life
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Shepherd migrations (Gaddi &amp; Gujjars) to alpine meadows
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-primary-container text-[24px]">
                    diversity_3
                  </span>
                </div>
              </div>

              {/* 2. Mythology & Lore */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">auto_stories</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Mythology &amp; Lore
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed">
                    The Throat of Shiva
                  </span>
                </div>
                <div className="bg-surface-container-low rounded-lg p-space-sm flex flex-col gap-space-xs">
                  <div className="flex items-center gap-1.5 text-primary-container">
                    <span className="material-symbols-outlined text-[18px]">temple_buddhist</span>
                    <span className="font-title-md text-title-md text-on-surface">
                      Origin of the Name &ldquo;Kedar-Kantha&rdquo;
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Folklore recounts that Lord Shiva initially chose this summit to meditate disguised as a bull. Disturbed by local shepherds calling for their livestock, he broke his meditation and fled deeper into the Garhwal range, leaving his neck/throat (<em>Kantha</em>) sanctuary here before establishing his sacred abode at Kedarnath.
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-space-sm flex flex-col gap-space-xs">
                  <div className="flex items-center gap-1.5 text-secondary">
                    <span className="material-symbols-outlined text-[18px]">swords</span>
                    <span className="font-title-md text-title-md text-on-surface">
                      The Pandavas&apos; Swargarohini Highway
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Directly opposite Kedarkantha rises the 4-stepped ridge of Mount Swargarohini, revered as the stairway to heaven trodden by Yudhishthira and his loyal dog in the closing parvas of the Mahabharata.
                  </p>
                </div>
              </div>

              {/* 3. Sacred Shrines */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">flare</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Sacred Shrines &amp; Apex Cairn
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Spiritual Sanctuaries
                  </span>
                </div>
                <div className="relative w-full h-40 rounded-lg overflow-hidden">
                  <img
                    alt="Summit Trident Cairn"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLyqcQ6haNFGbXZdNtzCzQ3sAQihQXyPTobNqkVZXJEOFTXGP3UDh2dELPQia49CL3FlHP0yRSQW5IjqHavn_onP2vYST6WX3SY0X6YFIWaYJSqyTMLueZAVL6-c_5z-GDY5-z-daF83IxXXKrT3prWZn3ntGtQzwUTR7ztndKPN1OuuC5wGU0DvWPy5W63LPFbr7gDf75jLXdCKb6CPy_O7kZoZQuwyvFVMN6vr0"
                  />
                  <div className="absolute bottom-2 left-2 bg-inverse-surface/85 backdrop-blur-md px-2.5 py-1 rounded-md text-inverse-on-surface font-label-sm text-label-sm">
                    Summit Trident Cairn at 12,500 ft
                  </div>
                </div>
                <div className="flex flex-col gap-space-xs">
                  <div className="p-space-sm bg-surface-container-low rounded-lg flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-primary-container mt-0.5 text-[22px]">
                      church
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label-lg text-label-lg text-on-surface">
                        Someshwar Mahadev Temple (Saur)
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Wood-carved pagodal temple dedicated to Duryodhana and later Someshwar (Shiva), housing palanquin deities carried during festivals.
                      </span>
                    </div>
                  </div>
                  <div className="p-space-sm bg-surface-container-low rounded-lg flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-primary-container mt-0.5 text-[22px]">
                      flag
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label-lg text-label-lg text-on-surface">
                        Summit Trishul Shrine
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Trekkers and locals leave stones and coins clockwise at the apex cairn invoking protection for herds and travelers.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Highland Fairs */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">celebration</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Highland Fairs &amp; Rituals
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant">
                    Garhwali Rites
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-space-sm">
                  <div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col">
                    <span className="font-label-sm text-label-sm text-secondary font-bold">
                      Mid-April
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">Bissu Mela</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Spring harvest fair celebrated with traditional <em>Thoda</em> mock archery dances in Sankri.
                    </span>
                  </div>
                  <div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col">
                    <span className="font-label-sm text-label-sm text-primary-container font-bold">
                      Mid-July
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      Harela Festival
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Monsoon green-shoot sowing rite offering saplings to local mountain forest deities.
                    </span>
                  </div>
                </div>
              </div>

              {/* 5. Pahadi Nutrition */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">restaurant</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Pahadi Nutrition &amp; Foraging
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                    High-Calorie Diet
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-space-xs">
                  {[
                    {
                      name: "Mandua Roti",
                      desc: "Finger-millet flatbread with ghee, providing slow-burning low-GI energy.",
                    },
                    {
                      name: "Chaunsa Dal",
                      desc: "Roasted black gram lentil stew simmered in iron pots with wild coriander seeds.",
                    },
                    {
                      name: "Buransh Juice",
                      desc: "Rhododendron petal tea drunk to combat acute mountain fatigue and headaches.",
                    },
                    {
                      name: "Jhangora Kheer",
                      desc: "Barnyard millet pudding infused with cardamom and saffron from valley gardens.",
                    },
                  ].map((food) => (
                    <div
                      key={food.name}
                      className="p-2.5 bg-surface-container-low rounded-lg flex flex-col"
                    >
                      <span className="font-label-lg text-label-lg text-on-surface">
                        {food.name}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {food.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Mountain Code */}
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs text-primary-container">
                    <span className="material-symbols-outlined text-[20px]">shield</span>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Govind Park Mountain Code
                    </h3>
                  </div>
                  <span className="font-label-sm text-label-sm text-error font-bold">
                    Mandatory
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-space-sm p-2 bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary-container text-[20px]">
                      rotate_right
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">
                      Circumambulate all summit cairns and stone shrines{" "}
                      <strong>clockwise (Kora)</strong>.
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm p-2 bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary-container text-[20px]">
                      delete_forever
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">
                      Pack out 100% dry &amp; plastic waste. Strict zero-burning protocol in bugyal zones.
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm p-2 bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary-container text-[20px]">
                      volume_off
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">
                      Maintain silence near sacred tarn Juda Ka Talab; no bathing or footwear near water.
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm p-2 bg-surface-container-low rounded-lg">
                    <span className="material-symbols-outlined text-primary-container text-[20px]">
                      photo_camera
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface">
                      Ask verbal permission before photographing temple inner-sanctums &amp; elders in Saur.
                    </span>
                  </div>
                </div>
              </div>

              {/* 7. Ethnographic Citations */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-xs">
                <div className="flex items-center gap-space-xs text-primary-container">
                  <span className="material-symbols-outlined text-[18px]">history_edu</span>
                  <h4 className="font-title-md text-title-md text-on-surface">
                    Ethnographic &amp; Cultural Citations
                  </h4>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Documented cultural records cross-referenced with regional archives:
                </p>
                <div className="flex flex-col gap-1.5 mt-1">
                  {[
                    "Anthropological Survey of India (Garhwal Transhumance Bulletin)",
                    "Govind Pashu Vihar Sanctuary Cultural Heritage Registry",
                    "Nehru Institute of Mountaineering (NIM) Uttarkashi Trail Archives",
                  ].map((cite) => (
                    <div
                      key={cite}
                      className="flex items-center justify-between text-on-surface font-label-sm text-label-sm p-2 bg-surface-container-lowest rounded-md"
                    >
                      <span>{cite}</span>
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        open_in_new
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Floating Sticky Action Trigger */}
          <div className="fixed bottom-24 right-margin z-40">
            <button
              type="button"
              onClick={() =>
                showToast("Telemetry & Cultural Guide downloaded (4.2 MB)")
              }
              className="bg-primary-container text-on-primary font-label-lg text-label-lg px-4 py-3 rounded-full shadow-xl flex items-center gap-2 hover:bg-primary active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">
                download_for_offline
              </span>
              <span>Save Field Dossier</span>
            </button>
          </div>

          {/* Toast Notification Container */}
          <div
            className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-inverse-surface text-inverse-on-surface font-label-md text-label-md px-4 py-2 rounded-full shadow-lg transition-opacity duration-300 pointer-events-none flex items-center gap-2 ${
              toastMessage ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="material-symbols-outlined text-primary-fixed text-[18px]">
              check_circle
            </span>
            <span>{toastMessage ?? "Field dossier downloaded for offline navigation"}</span>
          </div>
        </div>
      </main>

      <BottomNav activeTab="explore" />
    </div>
  );
}
