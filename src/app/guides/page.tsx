"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { sampleData } from "@/data";

const categories = [
  { id: "all", label: "All Guides", icon: "verified" },
  { id: "safety", label: "Safety & AMS" },
  { id: "prep", label: "Preparation" },
  { id: "permits", label: "Permits & ILP" },
  { id: "packing", label: "Packing Kits" },
  { id: "culture", label: "Culture" },
  { id: "wildlife", label: "Wildlife" },
];

export default function GuidesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [heroBookmarked, setHeroBookmarked] = useState(false);
  const [bookmarkedManuals, setBookmarkedManuals] = useState<Record<string, boolean>>({});
  const [savedManuals, setSavedManuals] = useState<Record<string, boolean>>({});

  const toggleManualBookmark = (title: string) => {
    setBookmarkedManuals((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const toggleManualSaved = (title: string) => {
    setSavedManuals((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const q = searchQuery.toLowerCase().trim();
  const filteredManuals = sampleData.guides.fieldManuals.filter((m) => {
    const matchesSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.summary.toLowerCase().includes(q) ||
      m.tag.toLowerCase().includes(q);
    const matchesCategory =
      selectedCategory === "all" ||
      (selectedCategory === "safety" && m.tag.toLowerCase().includes("safety")) ||
      (selectedCategory === "prep" && m.tag.toLowerCase().includes("prep")) ||
      (selectedCategory === "permits" && m.tag.toLowerCase().includes("permit"));
    return matchesSearch && matchesCategory;
  });

  const filteredEssentials = sampleData.guides.essentials.filter((item) => {
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.badge.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Trek Guides & Field Manuals" variant="brand" />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface flex-1">
        <div className="flex flex-col w-full gap-space-lg pb-10">
          {/* Search & Filter Bar */}
          <section className="flex items-center gap-space-sm pt-space-xs">
            <div className="relative flex-1 flex items-center bg-surface-container-lowest rounded-xl shadow-sm">
              <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                search
              </span>
              <input
                aria-label="Search guides and protocols"
                className="w-full h-12 pl-11 pr-4 bg-transparent border-0 focus:ring-0 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none"
                placeholder="Search guides, AMS, packing..."
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Link
              aria-label="Filter guides"
              href="/guides/manuals"
              className="h-12 w-12 flex items-center justify-center shrink-0 bg-surface-container-lowest text-primary rounded-xl shadow-sm active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[22px]">tune</span>
            </Link>
          </section>

          {/* Category Filter Chips */}
          <section className="overflow-x-auto -mx-margin px-margin flex items-center gap-space-xs scrollbar-none py-1">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={
                    active
                      ? "px-4 py-2 rounded-full font-label-md text-label-md bg-primary-container text-on-primary shadow-sm shrink-0 flex items-center gap-1.5 transition-colors"
                      : "px-4 py-2 rounded-full font-label-md text-label-md bg-surface-container-high text-on-surface-variant hover:text-on-surface shrink-0 transition-colors"
                  }
                >
                  {cat.icon && (
                    <span className="material-symbols-outlined text-[16px]">
                      {cat.icon}
                    </span>
                  )}
                  {cat.label}
                </button>
              );
            })}
          </section>

          {/* Hero High-Priority Safety Card: AMS Protocol */}
          {(selectedCategory === "all" || selectedCategory === "safety") && (
            <section className="relative overflow-hidden rounded-xl bg-primary-container text-on-primary shadow-md flex flex-col">
              <div
                className="h-44 w-full bg-cover bg-center relative"
                style={{ backgroundImage: `url('${sampleData.guides.heroImage}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-primary-container/40 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm shadow-sm backdrop-blur-sm">
                  <span className="material-symbols-outlined text-[15px]">warning</span>
                  Critical Field Protocol
                </div>
                <button
                  aria-label="Bookmark protocol"
                  onClick={() => setHeroBookmarked((v) => !v)}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-primary flex items-center justify-center shadow-sm active:scale-90 transition-transform"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{
                      fontVariationSettings: heroBookmarked ? "'FILL' 1" : "'FILL' 0",
                    }}
                  >
                    {heroBookmarked ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
              </div>
              <div className="p-4 flex flex-col gap-space-sm">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline-sm text-headline-sm text-on-primary leading-tight">
                    Altitude Sickness: Know the Signs
                  </h2>
                  <p className="font-body-md text-body-md text-on-primary-container line-clamp-2">
                    Golden rule of the Himalayas: Never ascend with AMS symptoms. When in doubt, drop 1,000 ft immediately. Recognize early signs: splitting headache, nausea, and loss of coordination.
                  </p>
                </div>
                {/* Quick Metrics Strip */}
                <div className="flex items-center gap-space-sm text-on-primary-container font-label-sm text-label-sm pt-1">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    15 min read
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">offline_pin</span>
                    Offline Ready
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-secondary-fixed">
                    <span className="material-symbols-outlined text-[16px]">sos</span>
                    SDRF Certified
                  </span>
                </div>
                {/* Action Row */}
                <div className="pt-2 flex items-center gap-space-sm">
                  <Link
                    href="/guides/altitude-sickness"
                    className="flex-1 py-3 px-4 rounded-lg bg-surface-container-lowest text-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:opacity-90 transition-opacity"
                  >
                    <span>Read Protocol</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </Link>
                  <button
                    aria-label="Download for offline access"
                    onClick={() => toggleManualSaved("hero")}
                    className="h-11 w-11 rounded-lg bg-primary-fixed-dim/20 text-on-primary flex items-center justify-center active:bg-primary-fixed-dim/30 transition-colors"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {savedManuals["hero"] ? "cloud_done" : "file_download"}
                    </span>
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Beginner Essentials Carousel */}
          {(selectedCategory === "all" ||
            selectedCategory === "prep" ||
            selectedCategory === "packing") && (
            <section className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                    Step Zero
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Beginner Essentials
                  </h3>
                </div>
                <Link
                  className="font-label-md text-label-md text-primary flex items-center gap-0.5 hover:underline"
                  href="/guides/field-manuals"
                >
                  See all
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </Link>
              </div>
              <div className="overflow-x-auto -mx-margin px-margin flex gap-space-md scrollbar-none py-1">
                {filteredEssentials.map((item) => (
                  <Link
                    key={item.title}
                    href="/guides/manuals"
                    className="w-64 shrink-0 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col"
                  >
                    <div
                      className="h-32 w-full bg-cover bg-center relative"
                      style={{ backgroundImage: `url('${item.imageUrl}')` }}
                    >
                      <span
                        className={`absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md font-label-sm text-label-sm font-semibold ${
                          item.badge === "Monsoon Special" ? "text-secondary" : "text-primary"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <div className="p-3.5 flex flex-col gap-1">
                      <h4 className="font-title-md text-title-md text-on-surface line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-1.5 mt-2 text-primary font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[16px]">
                          {item.footerIcon}
                        </span>
                        {item.footerText}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Comprehensive Field Guides List */}
          <section className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
                  Technical Knowledge
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Field Manuals
                </h3>
              </div>
              <Link
                href="/guides/manuals"
                className="font-label-md text-label-md text-on-surface-variant hover:text-primary"
              >
                24 Offline Guides
              </Link>
            </div>
            <div className="flex flex-col gap-space-sm">
              {filteredManuals.map((article) => {
                const isSaved = !!savedManuals[article.title];
                const isBookmarked = !!bookmarkedManuals[article.title];
                return (
                  <article
                    key={article.title}
                    className="bg-surface-container-lowest rounded-xl p-3.5 shadow-sm flex flex-col gap-3"
                  >
                    <Link href="/guides/altitude-sickness" className="flex gap-3 items-start">
                      <div
                        className="w-20 h-20 rounded-lg shrink-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${article.imageUrl}')` }}
                      />
                      <div className="flex flex-col flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm font-semibold ${article.tagClass}`}
                          >
                            {article.tag}
                          </span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant">
                            {article.duration}
                          </span>
                        </div>
                        <h4 className="font-title-md text-title-md text-on-surface mt-1 line-clamp-2 leading-snug">
                          {article.title}
                        </h4>
                      </div>
                    </Link>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                      {article.summary}
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t-0">
                      <div className="flex items-center gap-1.5 text-outline font-label-sm text-label-sm truncate max-w-[210px]">
                        <span className="material-symbols-outlined text-[15px] shrink-0">
                          {article.orgIcon}
                        </span>
                        <span className="truncate">{article.org}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleManualSaved(article.title)}
                          className="px-2.5 py-1 rounded-md bg-surface-container text-primary font-label-sm text-label-sm flex items-center gap-1 active:bg-surface-container-high transition-colors"
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[14px]">
                            {isSaved ? "check_circle" : "download_for_offline"}
                          </span>
                          {isSaved ? "Saved" : "Save"}
                        </button>
                        <button
                          aria-label="Bookmark article"
                          onClick={() => toggleManualBookmark(article.title)}
                          className="w-8 h-8 rounded-md flex items-center justify-center text-outline hover:text-primary transition-colors"
                          type="button"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            style={{
                              fontVariationSettings: isBookmarked ? "'FILL' 1" : "'FILL' 0",
                            }}
                          >
                            {isBookmarked ? "bookmark" : "bookmark_border"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Local Culture & Mountain Heritage Grid */}
          {(selectedCategory === "all" ||
            selectedCategory === "culture" ||
            selectedCategory === "wildlife") && (
            <section className="flex flex-col gap-space-sm">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                  Tread Respectfully
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Local Mountain Culture
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-space-sm">
                <Link
                  href="/treks/kedarkantha/dossier"
                  className="bg-surface-container-lowest rounded-xl p-3 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-2">
                    <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[20px]">cottage</span>
                    </div>
                    <h4 className="font-title-md text-title-md text-on-surface leading-snug">
                      Village Etiquette
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Garhwal &amp; Kinnaur customs: removing footwear before entering hearths, greeting with &ldquo;Julley&rdquo; or &ldquo;Pranam&rdquo;, and discrete homestay waste handling.
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    Explore Protocol
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </Link>

                <Link
                  href="/treks/kedarkantha/dossier"
                  className="bg-surface-container-lowest rounded-xl p-3 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-2">
                    <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[20px]">temple_buddhist</span>
                    </div>
                    <h4 className="font-title-md text-title-md text-on-surface leading-snug">
                      Sacred Bugyals
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Alpine meadows are considered the courtyard of deities. Strict rules against campfire charring, leather items near shrines, and flora extraction.
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    Meadow Etiquette
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </Link>

                <Link
                  href="/treks/kedarkantha/dossier"
                  className="bg-surface-container-lowest rounded-xl p-3 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-2">
                    <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[20px]">festival</span>
                    </div>
                    <h4 className="font-title-md text-title-md text-on-surface leading-snug">
                      High Altitude Fairs
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Calendar of Phool Dei spring arrivals, Hemis Tsechu cham dances in Ladakh, and sacred Nanda Devi Raj Jat procession routes.
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    Festival Dates
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </Link>

                <Link
                  href="/treks/kedarkantha/dossier"
                  className="bg-surface-container-lowest rounded-xl p-3 shadow-sm flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-2">
                    <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[20px]">soup_kitchen</span>
                    </div>
                    <h4 className="font-title-md text-title-md text-on-surface leading-snug">
                      Mountain Superfoods
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-3">
                      Fuel your climb: Mandua (finger millet) roti, steaming Thukpa broths, Tsampa barley, and vitamin-packed wild Seabuckthorn berry teas.
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    Trail Nutrition
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </Link>
              </div>
            </section>
          )}

          {/* Emergency Dispatch & SOS Field Card */}
          <section className="rounded-xl bg-error-container text-on-error-container p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-error text-on-error flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">e911_emergency</span>
              </div>
              <div className="flex flex-col min-w-0">
                <h4 className="font-headline-sm text-headline-sm text-error leading-tight">
                  In a Mountain Emergency?
                </h4>
                <p className="font-body-sm text-body-sm text-on-error-container mt-1">
                  Direct coordinates relay to the State Disaster Response Force (SDRF) &amp; Indian Air Force high-altitude rescue squadrons.
                </p>
              </div>
            </div>
            {/* SOS Actions */}
            <div className="flex flex-col gap-2 pt-1">
              <Link
                className="w-full py-3 px-4 rounded-lg bg-error text-on-error font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:opacity-90 transition-opacity"
                href="/safety/sos"
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
                Call 112 (National Emergency SOS)
              </Link>
              <div className="flex items-center justify-center gap-1.5 font-label-sm text-label-sm text-on-error-container">
                <span className="material-symbols-outlined text-[16px] text-error">satellite_alt</span>
                <span>Offline GPS Lat-Long ping ready for burst transmission</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <BottomNav activeTab="guides" />
    </div>
  );
}
