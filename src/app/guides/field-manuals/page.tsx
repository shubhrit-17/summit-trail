"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

const filterPills = [
  "All Guides",
  "High-Altitude Safety",
  "Preparation & Fitness",
  "Gear & Packing",
  "Local Mountain Culture",
  "Permits & Laws",
];

const prepCards = [
  {
    badge: "Cardio Blueprint",
    badgeClass: "bg-primary-container/90 text-on-primary",
    time: "8 min read",
    title: "Cardio & Endurance Plan for 12,000+ ft Treks (8-Week Blueprint)",
    desc: "Progressive stair training, weighted rucksack conditioning, and VO2 max thresholds.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDO_xVIcV6_iPmld10HVaCw-292-2-k5lIexGHB1y23qXibeIrZ1Y5KboWRSBT8IUvr1K-JszDtHtYJHd4pbIrYMww4_0i8rAGI3FOgEW4UajvW71azJ-UfGu_bx6u1DGxjTXpRVLLXvQn7Pb0eP_jLHmztbvX_jMulaMG37KDxlVBXM4i973VikmZakNOpe5K2y-9e4lSiv_mhshAORsCHQOg4Yak5HLJNe1IeMW8",
  },
  {
    badge: "Gear Strategy",
    badgeClass: "bg-surface-container-high/90 text-on-surface",
    time: "6 min read",
    title: "Sub-Zero Himalayan Layering System: Down vs Synthetic vs Merino",
    desc: "Managing moisture and freezing windchill during Kedarkantha & Chadar sub-zero winter nights.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBwrw1G76RtiHn5pQM2X4l3xfWwewxfw4u2rrVzLdqKj_eXb8KT0k3ZRL-OiKEuH0cqYa_6TigurzsxUoS-iMz0gX_jO1c8n0dIYedZouApOAU7uOeqFrvyFeG2Vsz7x5XJPtOXsZ0FPJ6qJPS6L41LpWtd7LTCPeYO444U9l414UkvO5VFpx3ZGJhWcFB2fA-STIyvR0AVOInAdpFEp8yhMkBKIXJWpfNFe4nt3yE",
  },
  {
    badge: "Weight Optimization",
    badgeClass: "bg-secondary-container/90 text-on-secondary-container",
    time: "5 min read",
    title: "Ultralight Base-Weight Matrix (Keep under 10 kg)",
    desc: "Grams-to-safety ratio for autonomous expeditions in Zanskar and Kinnaur.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDxfpoKH11ZwEskYBM6zIZ_1lQzzlbzloqajJzm75cts1wCBrV5OJsyRu2PppZAgFEwRAi2FVixyO29U1fOnnSAHrTwbVfkE2tanM4g0dSXhNGjCV_w7Z04bxWxzX9gM62RrdYt-JhguXGNR27mkk2uYRPWXxuyFmHvromQ5RYeXsHCCkNpJzs8KrOrZYh06-mtOjleW1ySZvnxIXyv-BHEO5pfu8Kr5syQ2l0d-60",
  },
];

export default function GuidesFieldManualsPage() {
  const [activePill, setActivePill] = useState("All Guides");
  const [search, setSearch] = useState("");
  const [bookmarked, setBookmarked] = useState(true);
  const [offlineCached, setOfflineCached] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  });
  const [handbookDone, setHandbookDone] = useState(false);

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <Header variant="minimal-brand" />

      <main className="flex-1 flex flex-col relative w-full pt-16 pb-20 bg-surface">
        <div className="flex flex-col w-full pb-8">
          {/* Search & Category Filters */}
          <section className="px-gutter pt-space-md flex flex-col gap-space-md">
            <div className="relative flex items-center">
              <div className="w-full bg-surface-container-lowest shadow-sm rounded-lg flex items-center px-space-md py-2.5 gap-space-sm">
                <span className="material-symbols-outlined text-outline text-[22px] shrink-0">
                  search
                </span>
                <input
                  className="w-full bg-transparent border-0 p-0 text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md focus:outline-none focus:ring-0"
                  placeholder="Search 140+ mountain guides, safety protocols..."
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button
                  aria-label="Voice Search"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors shrink-0"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">mic</span>
                </button>
                <Link
                  aria-label="Filter Options"
                  href="/guides/manuals"
                  className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0 transition-transform active:scale-95"
                >
                  <span className="material-symbols-outlined text-[18px]">tune</span>
                </Link>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-space-sm overflow-x-auto pb-1 -mx-gutter px-gutter scrollbar-none">
              {filterPills.map((pill) => {
                const isActive = activePill === pill;
                return (
                  <button
                    key={pill}
                    type="button"
                    onClick={() => setActivePill(pill)}
                    className={
                      isActive
                        ? "bg-primary text-on-primary font-label-md text-label-md px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-sm"
                        : "bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-md text-label-md px-3.5 py-1.5 rounded-full whitespace-nowrap transition-colors"
                    }
                  >
                    {pill}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Featured Critical Protocol Card */}
          <section className="px-gutter pt-space-lg">
            <div className="relative overflow-hidden rounded-lg bg-surface-container-lowest shadow-md p-5 flex flex-col gap-space-md">
              <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-gradient-to-br from-secondary-container/10 via-error-container/20 to-transparent pointer-events-none" />
              <div className="flex items-center justify-between gap-space-sm flex-wrap">
                <span className="inline-flex items-center gap-1.5 bg-error-container text-on-error-container font-label-sm text-label-sm px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
                  <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
                  Critical Field Protocol
                </span>
                <span className="inline-flex items-center gap-1 bg-surface-container text-on-surface-variant font-label-sm text-label-sm px-2 py-0.5 rounded-full">
                  <span
                    className="material-symbols-outlined text-surface-tint text-[15px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    cloud_done
                  </span>
                  15 min • Offline Cached
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline-sm text-headline-sm text-primary tracking-tight">
                  Altitude Sickness (AMS, HAPE &amp; HACE) Field Protocol
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  The Himalayan golden rule: Never ascend with symptoms. Golden hour descent protocols, diagnostic checks, and rapid triage algorithms.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1 bg-surface-container-high text-on-surface font-label-sm text-label-sm px-2.5 py-1 rounded-lg">
                  <span className="material-symbols-outlined text-secondary text-[16px]">
                    medication
                  </span>
                  Diamox / Dexamethasone
                </span>
                <span className="inline-flex items-center gap-1 bg-surface-container-high text-on-surface font-label-sm text-label-sm px-2.5 py-1 rounded-lg">
                  <span className="material-symbols-outlined text-primary text-[16px]">
                    radio
                  </span>
                  SDRF Radio VHF 149.85 MHz
                </span>
              </div>
              <div className="flex items-center gap-space-sm pt-2">
                <Link
                  href="/guides/altitude-sickness"
                  className="flex-1 bg-primary text-on-primary font-label-lg text-label-lg py-3 px-4 rounded-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
                >
                  <span>Read Emergency Protocol</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <button
                  aria-label="Save to field favorites"
                  onClick={() => setBookmarked((b) => !b)}
                  className="w-12 h-12 bg-surface-container text-primary rounded-lg flex items-center justify-center shrink-0 hover:bg-surface-container-high transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={{
                      fontVariationSettings: bookmarked ? "'FILL' 1" : "'FILL' 0",
                    }}
                  >
                    {bookmarked ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Preparation & Conditioning */}
          <section className="pt-space-xl flex flex-col gap-space-sm">
            <div className="px-gutter flex items-center justify-between">
              <div>
                <h3 className="font-title-lg text-title-lg text-primary">
                  Preparation &amp; Conditioning
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Structured blueprints for Indian alpine conditions
                </p>
              </div>
              <Link
                href="/guides/manuals"
                className="font-label-md text-label-md text-primary flex items-center gap-0.5 hover:underline"
              >
                <span>View all (24)</span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </Link>
            </div>
            <div className="flex gap-space-md overflow-x-auto pb-2 pt-1 -mx-gutter px-gutter scrollbar-none">
              {prepCards.map((card) => (
                <Link
                  key={card.title}
                  href="/guides/manuals"
                  className="w-72 shrink-0 bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden flex flex-col group cursor-pointer"
                >
                  <div className="relative w-full h-36 overflow-hidden">
                    <img
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      src={card.imageUrl}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                    <span
                      className={`absolute top-2.5 left-2.5 font-label-sm text-label-sm px-2 py-0.5 rounded-full backdrop-blur-sm ${card.badgeClass}`}
                    >
                      {card.badge}
                    </span>
                    <span className="absolute bottom-2 right-2 text-on-primary font-label-sm text-label-sm flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>{" "}
                      {card.time}
                    </span>
                  </div>
                  <div className="p-3.5 flex flex-col gap-1.5">
                    <h4 className="font-title-md text-title-md text-on-surface line-clamp-2 group-hover:text-primary transition-colors">
                      {card.title}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                      {card.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Critical Alpine Survival & Skills */}
          <section className="px-gutter pt-space-xl flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-title-lg text-title-lg text-primary">
                  Critical Alpine Survival &amp; Skills
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Validated mountaineering protocols
                </p>
              </div>
              <span className="inline-flex items-center gap-1 bg-surface-container text-surface-tint font-label-sm text-label-sm px-2.5 py-1 rounded-full">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                24 Offline Guides
              </span>
            </div>
            <div className="flex flex-col gap-space-md pt-1">
              {[
                {
                  badge: "SAFETY",
                  badgeClass: "bg-error-container text-on-error-container",
                  time: "9 min read",
                  title: "Glacial River Crossing & Snow Bridge Technique: Western Himalayas",
                  desc: "Timing morning discharge surges in Pin Bhaba & Parvati valley torrents, triangular unbuckled harness techniques, and reading rotten moraine snow bridges.",
                  orgIcon: "verified",
                  org: "HMI Darjeeling Certified",
                  href: "/guides/altitude-sickness",
                },
                {
                  badge: "PREPARATION",
                  badgeClass: "bg-primary-fixed text-on-primary-fixed-variant",
                  time: "5 min read",
                  title: "Alpine Water Purification: Glacial Silt vs Bio-Pathogens",
                  desc: "Handling high-turbidity glacial runoff with pre-settlement alum versus 0.1-micron hollow-fiber membrane filtration against Giardia and cryptosporidium.",
                  orgIcon: "local_hospital",
                  org: "Wilderness Medicine Club",
                  href: "/guides/manuals",
                },
                {
                  badge: "PERMITS & LAWS",
                  badgeClass: "bg-surface-container-high text-on-surface-variant",
                  time: "6 min read",
                  title: "Himalayan Forest Permits, Eco-Fees & Inner Line Clearances",
                  desc: "Step-by-step checklist for Uttarakhand Forest Division transit passes, Himachal eco-development charges, and SDM Inner Line permits for border zones.",
                  orgIcon: "gavel",
                  org: "State Forest Checklist",
                  href: "/treks/kedarkantha/permits",
                },
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-surface-container-lowest p-4 rounded-lg shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-label-sm text-label-sm px-2 py-0.5 rounded ${item.badgeClass}`}
                        >
                          {item.badge}
                        </span>
                        <span className="text-on-surface-variant font-label-sm text-label-sm">
                          {item.time}
                        </span>
                      </div>
                      <h4 className="font-title-md text-title-md text-on-surface pt-1">
                        {item.title}
                      </h4>
                    </div>
                    <button
                      aria-label="Toggle offline cached state"
                      onClick={() =>
                        setOfflineCached((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="text-surface-tint hover:text-primary p-1"
                      type="button"
                    >
                      <span
                        className="material-symbols-outlined text-[22px]"
                        style={{
                          fontVariationSettings: offlineCached[idx]
                            ? "'FILL' 1"
                            : "'FILL' 0",
                        }}
                      >
                        download_for_offline
                      </span>
                    </button>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-surface-tint text-[16px]">
                        {item.orgIcon}
                      </span>
                      {item.org}
                    </span>
                    <Link
                      href={item.href}
                      className="font-label-md text-label-md text-primary font-semibold flex items-center gap-1 hover:underline"
                    >
                      <span>Read Protocol</span>
                      <span className="material-symbols-outlined text-[16px]">north_east</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tread Respectfully: Culture & Ecology */}
          <section className="px-gutter pt-space-xl flex flex-col gap-space-sm">
            <div>
              <h3 className="font-title-lg text-title-lg text-primary">
                Tread Respectfully: Culture &amp; Ecology
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Sacred traditions and biodiversity of high altitudes
              </p>
            </div>
            <div className="grid grid-cols-2 gap-space-sm pt-1">
              {[
                {
                  icon: "holiday_village",
                  title: "Village Etiquette & Homestays",
                  desc: "Customs and hospitality norms across Garhwal, Kinnaur, and Spiti settlements.",
                  cta: "Explore traditions",
                },
                {
                  icon: "temple_buddhist",
                  title: "Sacred Bugyals & Shrines",
                  desc: "Deity meadow taboos, non-leather zones, and respecting alpine chortens.",
                  cta: "Sacred laws",
                },
                {
                  icon: "potted_plant",
                  title: "High Altitude Flora & Fauna",
                  desc: "Spotting the Himalayan Monal, Blue Sheep, and delicate Brahma Kamal.",
                  cta: "Field ID key",
                },
                {
                  icon: "restaurant",
                  title: "Mountain Nutrition & Superfoods",
                  desc: "Mandua (finger millet), Roasted Sattu, and dense sustained carbs.",
                  cta: "Fueling diet",
                },
              ].map((card) => (
                <Link
                  key={card.title}
                  href="/treks/kedarkantha/dossier"
                  className="bg-surface-container-lowest p-3.5 rounded-lg shadow-sm flex flex-col justify-between gap-3 group cursor-pointer hover:bg-surface-container-low transition-colors"
                >
                  <div className="flex flex-col gap-2">
                    <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]">{card.icon}</span>
                    </div>
                    <h4 className="font-title-md text-title-md text-on-surface leading-tight">
                      {card.title}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                      {card.desc}
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary font-semibold flex items-center gap-1">
                    {card.cta}{" "}
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Offline Emergency SOS Banner */}
          <section className="px-gutter pt-space-xl">
            <div className="bg-error-container text-on-error-container rounded-lg p-5 flex flex-col gap-space-sm relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-error text-on-error flex items-center justify-center shrink-0 shadow-md">
                  <span className="material-symbols-outlined text-[24px] animate-pulse">sos</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm tracking-wide uppercase font-semibold text-error">
                    Zero Connectivity Support
                  </span>
                  <h4 className="font-headline-sm text-headline-sm text-on-error-container">
                    In an Alpine Emergency?
                  </h4>
                </div>
              </div>
              <p className="font-body-md text-body-md text-on-error-container/90 leading-relaxed">
                Call 112 / SDRF Uttarakhand (1070). The integrated NavIC GPS Lat-Long burst transmitter remains functional even without cellular mobile connectivity.
              </p>
              <Link
                href="/safety/sos"
                className="mt-2 w-full bg-on-error-container text-surface-container-lowest font-label-lg text-label-lg py-3 px-4 rounded-lg flex items-center justify-center gap-2 active:scale-[0.99] transition-transform"
              >
                <span className="material-symbols-outlined text-[18px]">emergency_share</span>
                <span>Open Offline SOS Hub &amp; Evacuation Points</span>
              </Link>
            </div>
          </section>

          {/* Offline Field Handbook Download Card */}
          <section className="px-gutter pt-space-md">
            <div className="bg-surface-container-high rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">folder_zip</span>
                </div>
                <div className="flex flex-col">
                  <h5 className="font-title-md text-title-md text-primary">
                    Summit Trail Field Handbook (32 MB)
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    All 140+ protocols, topo charts, &amp; botanical keys for offline trail life.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setHandbookDone(true)}
                className="w-full sm:w-auto bg-primary text-on-primary font-label-md text-label-md px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 shrink-0 active:scale-95 transition-transform"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {handbookDone ? "check_circle" : "download"}
                </span>
                <span>{handbookDone ? "Handbook Cached (32 MB)" : "Download All Offline"}</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      <BottomNav activeTab="guides" />
    </div>
  );
}
