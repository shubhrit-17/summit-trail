"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";

const clearanceItems = [
  {
    id: "gov-id",
    title: "Government Original Photo ID",
    badge: "Original + 2 Copies",
    badgeClass: "text-secondary",
    desc: "Aadhaar Card, Voter ID, or Passport. Digital copies on DigiLocker accepted as secondary backup only.",
  },
  {
    id: "med-fit",
    title: "Medical Fitness Certificate",
    badge: "< 30 Days Valid",
    badgeClass: "text-primary",
    desc: "Countersigned with license stamp by a registered MBBS doctor. Certifying cardiovascular health for >10,000 ft.",
  },
  {
    id: "indemnity",
    title: "Self-Declaration & Indemnity Form",
    badge: "Signed Physical Copy",
    badgeClass: "text-on-surface-variant",
    desc: "Standard high-altitude risk acknowledgement and forest protection non-litter declaration.",
  },
  {
    id: "photos",
    title: "2x Passport Size Photographs",
    badge: "Log Book Registry",
    badgeClass: "text-on-surface-variant",
    desc: "Required for entry into the wildlife sanctuary ledger and emergency search roster.",
  },
];

export default function PermitsTravelGuidePage() {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [bundleDownloaded, setBundleDownloaded] = useState(false);

  const checkedCount = clearanceItems.filter((item) => checkedDocs[item.id]).length;
  const allReady = checkedCount === clearanceItems.length;

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Explore" variant="brand" />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface flex-1">
        <div className="flex flex-col w-full pb-12 gap-space-md">
          {/* Breadcrumb & Top Indicator */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-space-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
              <span className="font-label-sm text-label-sm uppercase tracking-wider">
                Clearance &amp; Logistics Hub
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-label-sm text-label-sm">Forest Gate Open</span>
            </div>
          </div>

          {/* Trek Selector Card */}
          <div className="flex flex-col gap-space-xs bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)]">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
                Target Trailhead
              </span>
              <Link
                href="/explore"
                className="flex items-center gap-1 text-primary hover:opacity-80 transition-opacity"
              >
                <span className="font-label-md text-label-md">Change Trek</span>
                <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </Link>
            </div>
            <div className="flex items-start justify-between gap-space-sm pt-1">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  {sampleData.kedarkantha.name}
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 mt-0.5">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    location_on
                  </span>
                  12,500 ft • Govind Pashu Vihar NP, Uttarakhand
                </p>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                5 Days Route
              </span>
            </div>
            <div className="mt-space-sm flex items-start gap-space-sm p-3 rounded-lg bg-surface-container-low text-on-surface">
              <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                info
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-[13px] text-on-surface font-semibold">
                  Pre-Monsoon Entry Quotas Active
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Sankri Forest post logs max 150 daily summit push passes. Online and on-spot window opens 07:00 AM IST.
                </span>
              </div>
            </div>
          </div>

          {/* Visual Hero Card */}
          <div className="relative w-full h-44 rounded-xl overflow-hidden shadow-sm">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url('${sampleData.kedarkantha.permitsHeroImage}')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-on-primary">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim">
                  Trailhead Checkpost
                </span>
                <span className="font-title-lg text-title-lg font-bold">
                  Sankri Barrier • 6,400 ft
                </span>
              </div>
              <div className="flex items-center gap-1 bg-surface-container-lowest/20 backdrop-blur-md px-2.5 py-1 rounded-full text-on-primary text-label-sm">
                <span className="material-symbols-outlined text-[15px]">timer</span>
                <span>06:00 - 17:30</span>
              </div>
            </div>
          </div>

          {/* Section 1: Interactive Document Checklist */}
          <div className="flex flex-col bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)] gap-space-sm">
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">checklist</span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Mandatory Clearances
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Required at the Sankri Forest Inspection Post
                  </p>
                </div>
              </div>
              <span
                className={
                  allReady
                    ? "font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-semibold"
                    : "font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-semibold"
                }
              >
                {checkedCount}/{clearanceItems.length} Ready
              </span>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              {clearanceItems.map((doc) => (
                <label
                  key={doc.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-surface-container-low cursor-pointer transition-colors hover:bg-surface-container"
                >
                  <input
                    checked={!!checkedDocs[doc.id]}
                    onChange={() => toggleDoc(doc.id)}
                    className="mt-1 w-4 h-4 rounded text-primary accent-primary cursor-pointer focus:ring-0"
                    type="checkbox"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title-md text-[14px] text-on-surface">
                        {doc.title}
                      </span>
                      <span className={`font-label-sm text-[11px] font-semibold ${doc.badgeClass}`}>
                        {doc.badge}
                      </span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {doc.desc}
                    </span>
                  </div>
                </label>
              ))}
            </div>

            <button
              onClick={() => setBundleDownloaded(true)}
              className="mt-2 flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg bg-primary-fixed-dim text-on-primary-fixed hover:bg-primary-fixed transition-colors"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">
                {bundleDownloaded ? "check_circle" : "download_for_offline"}
              </span>
              <span className="font-label-lg text-label-lg">
                {bundleDownloaded
                  ? "Templates Saved Offline (.PDF)"
                  : "Download Blank Form Templates (.PDF)"}
              </span>
            </button>
          </div>

          {/* Section 2: Permits & Tariff Schedule */}
          <div className="flex flex-col bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)] gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                  <span className="material-symbols-outlined text-[18px]">payments</span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Permits &amp; Tariff Schedule
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Official Forest Division Rates
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-label-sm bg-secondary-fixed text-on-secondary-fixed">
                TBC at Checkpost
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-secondary-container/20 text-on-surface flex items-start gap-2">
              <span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">
                notification_important
              </span>
              <p className="font-body-sm text-body-sm leading-tight text-on-surface">
                Tariff updates are gazetted seasonally by the Uttarakhand Forest Department. Carry exact cash in ₹100/₹500 notes as network connectivity is erratic.
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-1">
              {[
                {
                  name: "Forest Entry Permit",
                  sub: "Indian Nationals • 3-day validation",
                  price: "₹150",
                  note: "[TBC: ₹600 Foreigners]",
                  noteClass: "text-on-surface-variant",
                },
                {
                  name: "Wildlife Sanctuary Fee",
                  sub: "Govind Pashu Vihar NP maintenance",
                  price: "₹50",
                  note: "Per Day / Head",
                  noteClass: "text-on-surface-variant",
                },
                {
                  name: "Eco-Waste & Camping Tariff",
                  sub: "Refundable garbage audit deposit applies",
                  price: "₹250",
                  note: "Per Tent Pitch [TBC]",
                  noteClass: "text-on-surface-variant",
                },
                {
                  name: "Camera / Filming Equipment",
                  sub: "Handheld DSLR / Mirrorless non-commercial",
                  price: "₹100",
                  note: "Drones Prohibited",
                  noteClass: "text-error font-semibold",
                },
              ].map((fee) => (
                <div
                  key={fee.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low"
                >
                  <div className="flex flex-col min-w-0 pr-2">
                    <span className="font-title-md text-[14px] text-on-surface">{fee.name}</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {fee.sub}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-title-lg text-title-lg text-primary font-bold">
                      {fee.price}
                    </span>
                    <span className={`block font-label-sm text-[10px] ${fee.noteClass}`}>
                      {fee.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Transit & Route Logistics */}
          <div className="flex flex-col bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)] gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">directions_bus</span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Transit &amp; Route Logistics
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Dehradun to Sankri Village Basecamp
                  </p>
                </div>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                210 km • 8-10 hrs
              </span>
            </div>

            <div className="flex flex-col gap-3 relative pl-4 mt-2 before:content-[''] before:absolute before:left-1.5 before:top-2 before:bottom-3 before:w-0.5 before:bg-surface-variant">
              <div className="relative flex flex-col gap-1">
                <span className="absolute -left-4 top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-surface-container-lowest" />
                <div className="flex items-center justify-between">
                  <span className="font-title-md text-[14px] text-on-surface">
                    Stage 1: Assembly at Dehradun
                  </span>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface">
                    05:30 AM
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Shared Bolero/Sumo cabs depart from Dehradun Railway Station (near Hotel Milan / Mussoorie Bus Stand) strictly between 06:00 AM and 07:30 AM.
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-sm text-[11px]">
                    ₹700 - ₹900 / seat
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-sm text-[11px]">
                    Private: ₹5,500
                  </span>
                </div>
              </div>

              <div className="relative flex flex-col gap-1 pt-2">
                <span className="absolute -left-4 top-3.5 w-3 h-3 rounded-full bg-secondary ring-4 ring-surface-container-lowest" />
                <div className="flex items-center justify-between">
                  <span className="font-title-md text-[14px] text-on-surface">
                    Stage 2: Mussoorie → Purola → Mori
                  </span>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface">
                    Midway Lunch
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Scenic winding road alongside the Tons and Yamuna rivers. Purola is the last reliable spot for ATMs (SBI) and medical dispensaries.
                </p>
              </div>

              <div className="relative flex flex-col gap-1 pt-2">
                <span className="absolute -left-4 top-3.5 w-3 h-3 rounded-full bg-primary-container ring-4 ring-surface-container-lowest" />
                <div className="flex items-center justify-between">
                  <span className="font-title-md text-[14px] text-on-surface">
                    Stage 3: Arrival at Sankri (6,400 ft)
                  </span>
                  <span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed">
                    16:30 PM
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Entry checkpost clearance and mobile network shift (Jio and BSNL provide partial voice connectivity, Airtel minimal).
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-surface-container-low flex items-start gap-2.5 mt-1">
              <span className="material-symbols-outlined text-[20px] text-secondary shrink-0 mt-0.5">
                warning
              </span>
              <div className="flex flex-col">
                <span className="font-title-md text-[13px] text-on-surface">
                  Terrain Alert • Landslide Protocol
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Kempty Falls bypass and Mori stretch can encounter single-lane delays during sudden weather fronts. Keep 1 buffer day in travel itineraries.
                </span>
              </div>
            </div>
          </div>

          {/* Section 4: Basecamp Accommodation */}
          <div className="flex flex-col bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)] gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">bed</span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Sankri Village Base Stays
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Verified resting hubs prior to summit ascent
                  </p>
                </div>
              </div>
              <span className="font-label-sm text-label-sm text-primary font-semibold">3 Types</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {[
                {
                  icon: "apartment",
                  title: "GMVN Tourist Rest House",
                  badge: "Govt",
                  badgeClass: "bg-primary-fixed text-on-primary-fixed",
                  desc: "Standard rooms & 8-bed mixed trekker dorms",
                  price: "₹400 (Dorm) / ₹1,600 (Deluxe Room)",
                  actionIcon: "call",
                },
                {
                  icon: "cottage",
                  title: "Garhwali Wooden Homestays",
                  badge: "Authentic",
                  badgeClass: "bg-surface-container text-on-surface",
                  desc: "Bukhari wood-fire heaters & red rice meals",
                  price: "₹800 - ₹1,200 with 2 Meals",
                  actionIcon: "call",
                },
                {
                  icon: "luggage",
                  title: "Basecamp Luggage Vault",
                  badge: "Secure",
                  badgeClass: "bg-surface-container text-on-surface",
                  desc: "Drop extra luggage safely while trekking",
                  price: "₹50 / day per rucksack",
                  actionIcon: "lock",
                },
              ].map((stay) => (
                <div
                  key={stay.title}
                  className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between gap-space-sm"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined">{stay.icon}</span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-title-md text-[14px] text-on-surface font-semibold truncate">
                          {stay.title}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded font-label-sm text-[10px] ${stay.badgeClass}`}
                        >
                          {stay.badge}
                        </span>
                      </div>
                      <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        {stay.desc}
                      </span>
                      <span className="font-label-sm text-[11px] text-secondary font-semibold mt-0.5">
                        {stay.price}
                      </span>
                    </div>
                  </div>
                  <button
                    className="shrink-0 p-2 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      {stay.actionIcon}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Certified Guides & Porters Registry */}
          <div className="flex flex-col bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)] gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">sports_handball</span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Local Guides &amp; Porters
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Sankri Guide Association Official Standards
                  </p>
                </div>
              </div>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-sm text-[11px]">
                <span className="material-symbols-outlined text-[14px]">shield</span> IMF / NIM
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="p-3 rounded-lg bg-surface-container-low flex flex-col justify-between">
                <div className="flex flex-col">
                  <span className="font-title-md text-[13px] text-on-surface">WFR Lead Guide</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Wilderness First Responder
                  </span>
                </div>
                <div className="mt-2">
                  <span className="font-title-md text-title-md text-primary font-bold">
                    ₹1,800 - ₹2,200
                  </span>
                  <span className="block font-label-sm text-[10px] text-on-surface-variant">
                    per day / group (up to 6)
                  </span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low flex flex-col justify-between">
                <div className="flex flex-col">
                  <span className="font-title-md text-[13px] text-on-surface">
                    Porter / Mule Team
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Max 12 kg load limit
                  </span>
                </div>
                <div className="mt-2">
                  <span className="font-title-md text-title-md text-primary font-bold">
                    ₹600 - ₹800
                  </span>
                  <span className="block font-label-sm text-[10px] text-on-surface-variant">
                    per day [TBC seasonal]
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-primary text-on-primary mt-1">
              <div className="flex flex-col min-w-0 pr-2">
                <span className="font-title-md text-[14px] text-on-primary font-semibold">
                  Direct Union Registry
                </span>
                <span className="font-body-sm text-body-sm text-on-primary-container truncate">
                  Book certified locals without middlemen margin
                </span>
              </div>
              <a
                className="shrink-0 px-3 py-2 rounded-lg bg-primary-fixed text-on-primary-fixed font-label-md text-label-md flex items-center gap-1 hover:opacity-90 transition-opacity"
                href="tel:+911352430000"
              >
                <span className="material-symbols-outlined text-[16px]">call</span>
                <span>Call Desk</span>
              </a>
            </div>
          </div>

          {/* Section 6: Official Website Links */}
          <div className="flex flex-col bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(27,67,50,0.06)] gap-space-sm">
            <div className="flex items-center gap-2 pb-1">
              <div className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[18px]">public</span>
              </div>
              <div>
                <h3 className="font-title-md text-title-md text-on-surface">
                  Government &amp; Safety Portals
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  External links verified for accurate e-Clearance
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {[
                {
                  href: "https://forest.uk.gov.in",
                  icon: "policy",
                  title: "Uttarakhand Forest Dept e-Permit",
                  sub: "uttarakhandforest.org • Advance booking",
                },
                {
                  href: "https://sdrf.uk.gov.in",
                  icon: "emergency",
                  title: "SDRF Trekker Safety Registry",
                  sub: "State Disaster Response Force SOS system",
                },
                {
                  href: "https://www.indmount.org",
                  icon: "altitude",
                  title: "Indian Mountaineering Foundation (IMF)",
                  sub: "National high-altitude ethical code & regulations",
                },
              ].map((portal) => (
                <a
                  key={portal.href}
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors group"
                  href={portal.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      {portal.icon}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title-md text-[14px] text-on-surface group-hover:text-primary transition-colors truncate">
                        {portal.title}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        {portal.sub}
                      </span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                    open_in_new
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Help Notice */}
          <div className="p-space-md rounded-xl bg-surface-container flex flex-col items-center text-center gap-1.5">
            <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-[18px]">help_center</span>
            </div>
            <span className="font-title-md text-[14px] text-on-surface font-semibold">
              Need Local Clearance Assistance?
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
              Summit Trail volunteers at Sankri Forest Checkpost assist solo hikers every morning 06:30 - 08:30 AM.
            </p>
          </div>
        </div>
      </main>

      <BottomNav activeTab="explore" />
    </div>
  );
}
