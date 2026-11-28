"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";

const dayPills = [
  { id: "day-1", label: "Day 1", alt: "9,100'" },
  { id: "day-2", label: "Day 2", alt: "11,250'" },
  { id: "day-3", label: "Day 3 ⚡", alt: "12,500'", summit: true },
  { id: "day-4", label: "Day 4", alt: "8,900'" },
  { id: "day-5", label: "Day 5", alt: "Transit" },
];

export default function TrekItineraryPage() {
  const [selectedDay, setSelectedDay] = useState("day-1");
  const [offlineSaved, setOfflineSaved] = useState(false);

  const handleSelectDay = (id: string) => {
    setSelectedDay(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const scrollToElevation = () => {
    const el = document.getElementById("elevation-profile-card");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Trek Itinerary & Stage Guide" variant="brand" />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface flex-1">
        <div className="flex flex-col w-full pb-10">
          {/* Sub-Navigation Stage Tabs */}
          <div className="flex items-center gap-space-xs overflow-x-auto pb-space-sm mb-space-md -mx-margin px-margin scrollbar-none">
            <Link
              href="/treks/kedarkantha"
              className="px-space-md py-space-xs rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap active:scale-95 transition-transform"
            >
              Overview
            </Link>
            <button
              className="px-space-md py-space-xs rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm whitespace-nowrap flex items-center gap-1.5"
              type="button"
            >
              <span className="material-symbols-outlined text-[16px]">map</span>
              Itinerary
            </button>
            <Link
              href="/maps/navigation"
              className="px-space-md py-space-xs rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap active:scale-95 transition-transform"
            >
              Map &amp; GPX
            </Link>
            <Link
              href="/treks/kedarkantha/permits"
              className="px-space-md py-space-xs rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md whitespace-nowrap active:scale-95 transition-transform"
            >
              Gear &amp; Prep
            </Link>
          </div>

          {/* Trek Summary Hero Card */}
          <div className="relative rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm mb-space-md">
            <div
              className="relative w-full h-48 bg-cover bg-center"
              style={{
                backgroundImage: `url('${sampleData.kedarkantha.itineraryHeroImage}')`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
              <div className="absolute top-space-sm left-space-sm right-space-sm flex justify-between items-center">
                <span className="inline-flex items-center gap-1 px-space-sm py-0.5 rounded-full bg-surface/90 backdrop-blur-md text-primary font-label-sm text-label-sm shadow-sm">
                  <span className="material-symbols-outlined text-[14px]">landscape</span>
                  Garhwal Himalayas, UK
                </span>
                <span className="inline-flex items-center gap-1 px-space-sm py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm shadow-sm">
                  <span className="material-symbols-outlined text-[14px]">altitude</span>
                  12,500 ft Summit
                </span>
              </div>
              <div className="absolute bottom-space-md left-space-md right-space-md">
                <h2 className="font-headline-sm text-headline-sm text-on-primary font-bold tracking-tight">
                  Kedarkantha Summit Expedition
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-on-primary/90 font-label-sm text-label-sm">
                    5 Days / 4 Nights
                  </span>
                  <span className="text-on-primary/60 text-xs">•</span>
                  <span className="text-on-primary/90 font-label-sm text-label-sm">
                    20 km Total
                  </span>
                  <span className="text-on-primary/60 text-xs">•</span>
                  <span className="px-1.5 py-0.5 rounded bg-primary-container text-on-primary-container font-label-sm text-label-sm font-semibold">
                    Moderate
                  </span>
                </div>
              </div>
            </div>

            <div className="p-space-md bg-surface-container-lowest">
              <div className="grid grid-cols-3 gap-space-xs mb-space-md">
                <div className="flex flex-col items-center justify-center p-space-sm rounded-lg bg-surface-container-low text-center">
                  <span className="material-symbols-outlined text-primary text-[20px] mb-0.5">
                    trending_up
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Net Ascent
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-bold">
                    +6,100 ft
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center p-space-sm rounded-lg bg-surface-container-low text-center">
                  <span className="material-symbols-outlined text-primary text-[20px] mb-0.5">
                    night_shelter
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Highest Camp
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-bold">
                    11,250 ft
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center p-space-sm rounded-lg bg-surface-container-low text-center">
                  <span className="material-symbols-outlined text-primary text-[20px] mb-0.5">
                    water_drop
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Water Source
                  </span>
                  <span className="font-title-md text-title-md text-on-surface font-bold">
                    Glacial Springs
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-space-sm">
                <button
                  onClick={() => setOfflineSaved((s) => !s)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-space-md rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-sm hover:opacity-95 active:scale-[0.98] transition-all"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {offlineSaved ? "cloud_done" : "download_for_offline"}
                  </span>
                  {offlineSaved ? "Stage Guide Saved Offline" : "Download Offline Stage Guide"}
                </button>
                <button
                  onClick={scrollToElevation}
                  className="flex items-center justify-center gap-1.5 py-3 px-space-md rounded-lg bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">show_chart</span>
                  <span>Elevation Profile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Cumulative Elevation Tracker & Day Selector */}
          <div
            id="elevation-profile-card"
            className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-md"
          >
            <div className="flex items-center justify-between mb-space-sm">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">timeline</span>
                <h3 className="font-title-md text-title-md text-on-surface">
                  5-Day Altitude Profile
                </h3>
              </div>
              <span className="text-xs font-label-sm text-on-surface-variant">
                Max: 12,500 ft
              </span>
            </div>

            <div className="w-full bg-surface-container-low rounded-lg p-space-sm mb-space-sm">
              <svg
                className="w-full h-24 overflow-visible"
                preserveAspectRatio="none"
                viewBox="0 0 320 80"
              >
                <defs>
                  <linearGradient id="elevationGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#1b4332" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#1b4332" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <polygon
                  fill="url(#elevationGrad)"
                  points="10,65 75,44 145,22 190,8 245,46 310,65 310,75 10,75"
                />
                <polyline
                  fill="none"
                  points="10,65 75,44 145,22 190,8 245,46 310,65"
                  stroke="#012d1d"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
                <circle cx="10" cy="65" fill="#012d1d" r="4" />
                <circle cx="75" cy="44" fill="#012d1d" r="4" />
                <circle cx="145" cy="22" fill="#012d1d" r="4" />
                <circle cx="190" cy="8" fill="#fe932c" r="5" stroke="#ffffff" strokeWidth="2" />
                <circle cx="245" cy="46" fill="#012d1d" r="4" />
                <circle cx="310" cy="65" fill="#012d1d" r="4" />
                <text fill="#414844" fontSize="8" fontWeight="600" x="12" y="60">
                  6.4k&apos;
                </text>
                <text fill="#414844" fontSize="8" fontWeight="600" x="75" y="38">
                  9.1k&apos;
                </text>
                <text fill="#414844" fontSize="8" fontWeight="600" x="135" y="17">
                  11.2k&apos;
                </text>
                <text fill="#904d00" fontSize="9" fontWeight="700" x="180" y="5">
                  12.5k&apos;
                </text>
                <text fill="#414844" fontSize="8" fontWeight="600" x="245" y="40">
                  8.9k&apos;
                </text>
                <text fill="#414844" fontSize="8" fontWeight="600" x="290" y="60">
                  6.4k&apos;
                </text>
              </svg>
            </div>

            <div className="flex items-center gap-space-xs overflow-x-auto pb-1 scrollbar-none">
              {dayPills.map((d) => {
                const isActive = selectedDay === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleSelectDay(d.id)}
                    className={
                      isActive
                        ? "flex-1 min-w-[56px] py-2 px-1.5 rounded-lg bg-primary text-on-primary flex flex-col items-center transition-all"
                        : "flex-1 min-w-[56px] py-2 px-1.5 rounded-lg bg-surface-container text-on-surface flex flex-col items-center hover:bg-surface-container-high transition-all"
                    }
                  >
                    <span
                      className={`text-[10px] uppercase font-bold ${
                        isActive
                          ? "opacity-80"
                          : d.summit
                            ? "text-secondary"
                            : "text-on-surface-variant"
                      }`}
                    >
                      {d.label}
                    </span>
                    <span className="text-xs font-bold">{d.alt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STAGE DETAILS SECTION */}
          <div className="flex flex-col gap-space-md">
            {/* DAY 1 */}
            <article
              className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm transition-all"
              id="day-1"
            >
              <div className="flex items-center justify-between pb-space-xs mb-space-xs">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                    01
                  </span>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
                      Stage 01 • Day 1
                    </span>
                    <h4 className="font-title-md text-title-md text-on-surface">
                      Sankri to Juda Ka Talab
                    </h4>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                  Pine Ascent
                </span>
              </div>

              <div className="flex items-center gap-2 my-space-sm p-space-xs px-space-sm rounded-lg bg-surface-container-low text-xs text-on-surface-variant">
                <span className="font-semibold text-on-surface">Sankri Village (6,400 ft)</span>
                <span className="material-symbols-outlined text-[14px] text-primary">
                  trending_flat
                </span>
                <span className="font-semibold text-on-surface">Juda Ka Talab (9,100 ft)</span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 py-space-xs mb-space-sm">
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Distance
                  </span>
                  <span className="font-bold text-xs text-on-surface">4.5 km</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Gain
                  </span>
                  <span className="font-bold text-xs text-primary">+2,700 ft</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Duration
                  </span>
                  <span className="font-bold text-xs text-on-surface">4.5 hrs</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Grade
                  </span>
                  <span className="font-bold text-xs text-on-surface">Moderate</span>
                </div>
              </div>

              <div className="relative w-full h-36 rounded-lg overflow-hidden my-space-sm">
                <img
                  alt="Juda Ka Talab campsite"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgJIiBYYJxRmg2X2uBOuVejqNYy4w1jT-D8XVZgsG1-IS7oAp1v5bG3O3Kvllt3Eq0zs56PvZuEJzBpRBFut6VWm6nWeIdaHtA5iUDxfyGIjM2py9l_eZMLrJ5uMINXIh5a7WuBCyiYB4eNsE7TUlZz2olG5tXoUx4C6HaGHtHoJqJ5YQgYeFwWYPR47hjjnyE6ayMo02dv6na802MqOnIM1s3VgBTs34tD1YAQtQ"
                />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-surface/90 backdrop-blur-sm text-[11px] font-semibold text-primary">
                  Campsite: Juda Ka Talab (9,100 ft)
                </div>
              </div>

              <div className="rounded-lg bg-surface-container-low p-space-sm mb-space-sm space-y-2">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    fitbit_push_ups
                  </span>
                  <div>
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold block">
                      Campsite Telemetry
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Alpine lake glade protected by towering Himalayan pines and maple forest. Mild wind exposure; night temperature drops between -2°C to 4°C in autumn/winter months.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 pt-1">
                  <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                    water_voc
                  </span>
                  <div>
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold block">
                      Water Availability &amp; Spring Points
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Pinchu Nullah stream crosses trail at 2.5 km (crystal clear glacial runoff). At campsite, fresh stream feeds out from the lake marsh. Boiling or purifying tablet recommended before filling hydration reservoirs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-space-sm rounded-lg bg-surface-container flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  nature_people
                </span>
                <span className="font-body-sm text-body-sm text-on-surface">
                  <strong className="font-semibold">Highlights:</strong> Dense canopy, authentic wooden Gujjar shelters, mirror-frozen alpine lake rim.
                </span>
              </div>
            </article>

            {/* DAY 2 */}
            <article
              className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm transition-all"
              id="day-2"
            >
              <div className="flex items-center justify-between pb-space-xs mb-space-xs">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                    02
                  </span>
                  <div>
                    <span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">
                      Stage 02 • Day 2
                    </span>
                    <h4 className="font-title-md text-title-md text-on-surface">
                      Juda Ka Talab to KK Base
                    </h4>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm font-semibold">
                  Treeline Break
                </span>
              </div>

              <div className="flex items-center gap-2 my-space-sm p-space-xs px-space-sm rounded-lg bg-surface-container-low text-xs text-on-surface-variant">
                <span className="font-semibold text-on-surface">Juda Ka Talab (9,100 ft)</span>
                <span className="material-symbols-outlined text-[14px] text-primary">
                  trending_flat
                </span>
                <span className="font-semibold text-on-surface">Kedarkantha Base (11,250 ft)</span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 py-space-xs mb-space-sm">
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Distance
                  </span>
                  <span className="font-bold text-xs text-on-surface">3.8 km</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Gain
                  </span>
                  <span className="font-bold text-xs text-primary">+2,150 ft</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Duration
                  </span>
                  <span className="font-bold text-xs text-on-surface">3.5 hrs</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Grade
                  </span>
                  <span className="font-bold text-xs text-on-surface">Moderate</span>
                </div>
              </div>

              <div className="rounded-lg bg-surface-container-low p-space-sm space-y-2">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                    landscape
                  </span>
                  <div>
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold block">
                      Basecamp Amphitheater (11,250 ft)
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Exits the treeline onto windswept ridge slopes offering 360-degree vistas of Swargarohini, Bandarpoonch, and Black Peak massifs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 pt-1">
                  <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                    water_drop
                  </span>
                  <div>
                    <span className="font-label-sm text-label-sm text-on-surface font-semibold block">
                      Water Advisory
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      Glacial stream 400m below campsite. Snow-melt operation in mid-winter. Drink 3.5 liters today to support high-altitude acclimatization before the midnight push.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* DAY 3 */}
            <article
              className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm transition-all border-l-4 border-l-secondary"
              id="day-3"
            >
              <div className="flex items-center justify-between pb-space-xs mb-space-xs">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xs">
                    03
                  </span>
                  <div>
                    <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
                      Summit Stage • Day 3
                    </span>
                    <h4 className="font-title-md text-title-md text-on-surface font-bold">
                      Midnight Push &amp; Descent
                    </h4>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm font-bold flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-[13px]">military_tech</span>
                  12,500 ft
                </span>
              </div>

              <div className="flex items-center gap-1.5 my-space-sm p-space-xs px-space-sm rounded-lg bg-surface-container-low text-xs text-on-surface-variant">
                <span className="font-semibold text-on-surface">Base (11,250&apos;)</span>
                <span className="material-symbols-outlined text-[13px] text-secondary">
                  arrow_forward
                </span>
                <span className="font-bold text-secondary">Peak (12,500&apos;)</span>
                <span className="material-symbols-outlined text-[13px] text-secondary">
                  arrow_forward
                </span>
                <span className="font-semibold text-on-surface">Hargaon (8,900&apos;)</span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 py-space-xs mb-space-sm">
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Distance
                  </span>
                  <span className="font-bold text-xs text-on-surface">6.2 km</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Ascent
                  </span>
                  <span className="font-bold text-xs text-secondary font-semibold">+1,250 ft</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Descent
                  </span>
                  <span className="font-bold text-xs text-primary font-semibold">-3,600 ft</span>
                </div>
                <div className="p-2 rounded bg-surface-container text-center">
                  <span className="block text-[10px] text-on-surface-variant font-label-sm uppercase">
                    Duration
                  </span>
                  <span className="font-bold text-xs text-on-surface">7.0 hrs</span>
                </div>
              </div>

              <div className="relative w-full h-36 rounded-lg overflow-hidden my-space-sm">
                <img
                  alt="Kedarkantha sunrise peak"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2hUAqXayoz4r0jilRQ0z2utODxRe3AobHEBcvjpSnACgYi7kJiM6ha5-hvlAa6FEXXapl6cmFqHrm_ZS0oLQBO0gCxXRXs1e2LSrBy5mRPuvN0KnzluAFbNOFxd2MjwPECoaiiBFBPXf1UtVhIQWW__3uNo3YSVuLXRP66IGgziasiy6LCEJwTOoPq1DkzFPcp7TWyv0-Sacq8jclJNH1oXAGQ5fmZD3OGehSOoQ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-on-primary">
                  <span className="text-xs font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">alarm</span>
                    Start: 3:30 AM for Sunrise
                  </span>
                  <span className="text-[11px] bg-secondary px-2 py-0.5 rounded font-semibold text-on-secondary">
                    Crampons Mandatory
                  </span>
                </div>
              </div>

              <div className="p-space-sm rounded-lg bg-surface-container-low flex items-start gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                  no_drinks
                </span>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  <strong className="font-semibold text-on-surface">Hydration Protocol:</strong> No running water between Basecamp and Summit. Carry insulated thermos with hot water to prevent ice clogs on the final ridge. Descent brings you to active natural springs at Hargaon camp.
                </div>
              </div>
            </article>

            {/* DAY 4 */}
            <article
              className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm transition-all"
              id="day-4"
            >
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-surface-container text-on-surface font-bold text-xs flex items-center justify-center">
                      04
                    </span>
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold uppercase">
                        Stage 04 • Day 4
                      </span>
                      <h4 className="font-title-md text-title-md text-on-surface">
                        Hargaon to Sankri Basecamp
                      </h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      5.5 km • -2,500&apos;
                    </span>
                    <span className="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">
                      expand_more
                    </span>
                  </div>
                </summary>
                <div className="pt-space-md border-t-0 space-y-2 mt-space-sm">
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    A serene, continuous descent through majestic brown oak and chir pine forest trails. Multiple clean freshwater streams and wooden tea huts. Reconnects with Sankri village for celebratory dinner and lodge rest.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    Springs active year-round every 1.5 km
                  </div>
                </div>
              </details>
            </article>

            {/* DAY 5 */}
            <article
              className="rounded-xl bg-surface-container-lowest p-space-md shadow-sm transition-all"
              id="day-5"
            >
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-surface-container text-on-surface font-bold text-xs flex items-center justify-center">
                      05
                    </span>
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold uppercase">
                        Stage 05 • Day 5
                      </span>
                      <h4 className="font-title-md text-title-md text-on-surface">
                        Departure Drive to Dehradun
                      </h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      210 km • 8-9 hrs
                    </span>
                    <span className="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">
                      expand_more
                    </span>
                  </div>
                </summary>
                <div className="pt-space-md border-t-0 space-y-2 mt-space-sm">
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    Shared mountain jeeps depart Sankri bus stand at 5:30 AM and 7:00 AM towards Mori, Purola, and Dehradun Railway Station. Keep motion sickness medicine handy for winding Yamuna valley curves.
                  </p>
                </div>
              </details>
            </article>
          </div>

          {/* Trail Safety & Logistics Box */}
          <div className="rounded-xl bg-surface-container p-space-md shadow-sm mt-space-md space-y-space-sm">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[22px]">
                health_and_safety
              </span>
              <h3 className="font-title-md text-title-md text-on-surface">
                Safety Protocols &amp; Escape Routes
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px] shrink-0 mt-0.5">
                  snowshoeing
                </span>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  <span className="font-semibold text-on-surface">Mandatory Traction:</span>{" "}
                  Microspikes and gaiters are mandatory beyond Juda Ka Talab during winter (Dec–April).
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                  emergency
                </span>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  <span className="font-semibold text-on-surface">Evacuation Descent:</span> In case of AMS symptoms at Basecamp, drop down directly to Hargaon (8,900 ft) or Juda Ka Talab within 90 minutes.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-[18px] shrink-0 mt-0.5">
                  location_on
                </span>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  <span className="font-semibold text-on-surface">Forest Post:</span> Govind National Park check-post is at Sankri (Permits verified on Day 1).
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-lowest mt-space-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse" />
                <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                  Offline Pack Cached
                </span>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Topography &amp; Waypoints Sync OK
              </span>
            </div>
          </div>
        </div>
      </main>

      <BottomNav activeTab="itinerary" showItinerary={true} />
    </div>
  );
}
