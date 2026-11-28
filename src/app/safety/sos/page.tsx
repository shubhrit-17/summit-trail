"use client";

import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

const medicalItems = [
  { id: "m1", name: "Diamox (Acetazolamide) 250mg & Paracetamol", tag: "Altitude / Pain", defaultChecked: true },
  { id: "m2", name: "ORS Sachets (x6) & Antiseptic Ointment", tag: "Electrolytes", defaultChecked: true },
  { id: "m3", name: "Crepe Bandage (10cm) & Sterile Gauze", tag: "Trauma", defaultChecked: true },
  { id: "m4", name: "Fingertip Pulse Oximeter (Spare AAA batt)", tag: "SpO2 Monitor", defaultChecked: true },
];

const survivalItems = [
  { id: "s1", name: "Thermal Space Foil Mylar Blanket", tag: "Hypothermia", defaultChecked: true },
  { id: "s2", name: "Pealess Whistle (3 Blasts = Distress)", tag: "Acoustic SOS", defaultChecked: true },
  { id: "s3", name: "Headlamp (350+ lm) & Cold-proof Batteries", tag: "Night Trek", defaultChecked: true },
  { id: "s4", name: "Insulated Flask (2L) & Chlorine Tabs", tag: "Hydration", defaultChecked: true },
  { id: "s5", name: "Stormproof Matches / Magnesium Fire Starter", tag: "Missing", missing: true, defaultChecked: false },
  { id: "s6", name: "Multi-tool Knife & Heavy-duty Duct Tape", tag: "Missing", missing: true, defaultChecked: false },
];

const allGearItems = [...medicalItems, ...survivalItems];

export default function OfflineSafetySosPage() {
  const [copied, setCopied] = useState(false);
  const [showSankriRoute, setShowSankriRoute] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});
  const [checkedGear, setCheckedGear] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of allGearItems) {
      initial[item.id] = item.defaultChecked;
    }
    return initial;
  });

  const checkedCount = allGearItems.filter((item) => checkedGear[item.id]).length;
  const totalCount = allGearItems.length;
  const allReady = checkedCount === totalCount;

  const copyCoords = async () => {
    const coords = "31.0234 N, 78.1729 E (Elev: 11,250 ft - Kedarkantha/Har Ki Dun)";
    try {
      await navigator.clipboard?.writeText(coords);
    } catch {
      // Ignore clipboard failure
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerSOSSms = () => {
    const coords =
      "EMERGENCY SOS: Kedarkantha Ridge. Lat: 31.0234 N, Long: 78.1729 E. Altitude 11,250 ft. Medical / evacuation assistance required.";
    window.location.href = "sms:112?body=" + encodeURIComponent(coords);
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleGear = (id: string) => {
    setCheckedGear((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header title="Explore" variant="brand" />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-20 bg-surface flex-1">
        <div className="flex flex-col w-full gap-space-md">
          {/* Offline & Satellite NavIC Lock */}
          <div className="w-full bg-surface-container-high rounded-xl p-space-md shadow-sm">
            <div className="flex items-start justify-between gap-space-sm mb-space-xs">
              <div className="flex items-center gap-space-xs">
                <span className="inline-flex relative h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <span className="font-label-md text-label-md text-primary uppercase tracking-wider">
                  Offline Cache Locked
                </span>
              </div>
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  satellite_alt
                </span>
                <span>NavIC / GPS 9 Sats</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-space-sm mt-space-xs flex items-center justify-between gap-space-sm">
              <div className="min-w-0 flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                  my_location
                </span>
                <div className="truncate">
                  <p className="font-label-md text-label-md text-on-surface truncate">
                    31.0234° N, 78.1729° E • Elev: 11,250 ft
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Kedarkantha / Har Ki Dun Ridge Line
                  </p>
                </div>
              </div>
              <button
                aria-label="Copy GPS coordinates"
                onClick={copyCoords}
                className={
                  copied
                    ? "shrink-0 px-space-sm py-1 rounded-md font-label-sm text-label-sm active:scale-95 transition-transform bg-primary-fixed text-on-primary-fixed"
                    : "shrink-0 px-space-sm py-1 bg-surface-container rounded-md text-primary font-label-sm text-label-sm active:scale-95 transition-transform"
                }
                type="button"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Primary Emergency SOS Section */}
          <section className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center gap-space-xs mb-space-sm">
              <span className="material-symbols-outlined text-error text-[20px]">
                e911_emergency
              </span>
              <h2 className="font-title-lg text-title-lg text-on-surface">
                Emergency SOS Broadcast
              </h2>
            </div>

            <a
              className="w-full bg-error text-on-error rounded-xl p-space-md flex items-center justify-between shadow-md active:scale-[0.99] transition-transform"
              href="tel:112"
            >
              <div className="flex items-center gap-space-md">
                <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[28px] text-on-error"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    call
                  </span>
                </div>
                <div>
                  <div className="font-label-sm text-label-sm text-on-error uppercase tracking-wider opacity-90">
                    National Emergency Dispatch
                  </div>
                  <div className="font-headline-sm text-headline-sm text-on-error font-bold">
                    CALL 112 (Toll-Free)
                  </div>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-error text-[28px]">
                arrow_forward
              </span>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mt-space-sm">
              <a
                className="flex items-center gap-space-sm p-space-sm bg-surface-container-low rounded-lg text-on-surface hover:bg-surface-container transition-colors"
                href="tel:1070"
              >
                <div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-[20px]">shield</span>
                </div>
                <div className="min-w-0">
                  <div className="font-label-md text-label-md text-on-surface truncate">
                    SDRF Uttarakhand
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Disaster Base: 1070
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={triggerSOSSms}
                className="flex items-center gap-space-sm p-space-sm bg-surface-container-low rounded-lg text-on-surface hover:bg-surface-container transition-colors text-left"
              >
                <div className="w-9 h-9 rounded-lg bg-secondary-container/20 flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined text-[20px]">sms</span>
                </div>
                <div className="min-w-0">
                  <div className="font-label-md text-label-md text-on-surface truncate">
                    Encrypted GPS SMS
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Burst via NavIC / Cell
                  </div>
                </div>
              </button>
            </div>

            <div className="flex items-start gap-space-xs mt-space-sm bg-surface-container-high p-space-sm rounded-lg">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0 mt-0.5">
                info
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                112 connects over any available cellular network regardless of carrier SIM. In dead zones, SMS payload queues automatically for NavIC text burst or low-power carrier ping.
              </p>
            </div>
          </section>

          {/* Nearest Exit & Evacuation Points */}
          <section className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center justify-between mb-space-sm">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-[20px]">fmd_good</span>
                <h2 className="font-title-lg text-title-lg text-on-surface">
                  Nearest Evacuation Points
                </h2>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-space-xs py-0.5 rounded">
                2 Active Sites
              </span>
            </div>

            <div className="flex flex-col gap-space-sm">
              {/* Evacuation Point 1 */}
              <div className="p-space-md bg-surface-container-low rounded-xl">
                <div className="flex items-start justify-between gap-space-xs">
                  <div>
                    <div className="flex items-center gap-space-xs flex-wrap">
                      <span className="px-space-xs py-0.5 rounded bg-primary-container text-on-primary font-label-sm text-label-sm">
                        Primary Helipad
                      </span>
                      <span className="px-space-xs py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                        Elev: 6,400 ft
                      </span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface mt-space-xs">
                      Sankri Basecamp Helipad &amp; Hospital
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Road accessible. 4x4 rescue ambulance stationed at Forest Rest House.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-title-md text-title-md text-primary font-bold">
                      8.4 km
                    </span>
                    <span className="block font-label-sm text-label-sm text-on-surface-variant">
                      ~3h 15m descent
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-space-xs mt-space-md pt-space-sm bg-surface-container-lowest rounded-lg p-space-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      explore
                    </span>
                    <div className="min-w-0">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant">
                        Compass Bearing
                      </span>
                      <span className="font-label-md text-label-md text-on-surface font-bold">
                        214° SW (Descent)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      emergency
                    </span>
                    <div className="min-w-0">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant">
                        Altitude Drop
                      </span>
                      <span className="font-label-md text-label-md text-on-surface font-bold">
                        -4,850 ft
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowSankriRoute((v) => !v)}
                  className="w-full mt-space-sm py-2 px-space-md bg-primary text-on-primary rounded-lg font-label-md text-label-md flex items-center justify-center gap-space-xs active:scale-[0.99] transition-transform"
                >
                  <span className="material-symbols-outlined text-[18px]">navigation</span>
                  <span>View Offline Descent Bearing</span>
                </button>
                {showSankriRoute && (
                  <div className="mt-space-sm p-space-sm bg-surface-container rounded-lg">
                    <p className="font-body-sm text-body-sm text-on-surface">
                      Follow ridgeline trail southwest down to Juda Ka Talab clearing, then cross bridge along Kedarkantha nullah toward Saund village. Well-marked trail, safe in low visibility.
                    </p>
                  </div>
                )}
              </div>

              {/* Evacuation Point 2 */}
              <div className="p-space-md bg-surface-container-low rounded-xl">
                <div className="flex items-start justify-between gap-space-xs">
                  <div>
                    <div className="flex items-center gap-space-xs flex-wrap">
                      <span className="px-space-xs py-0.5 rounded bg-secondary text-on-secondary font-label-sm text-label-sm">
                        Emergency Shelter
                      </span>
                      <span className="px-space-xs py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                        Elev: 9,100 ft
                      </span>
                    </div>
                    <h3 className="font-title-md text-title-md text-on-surface mt-space-xs">
                      Juda Ka Talab Shelter &amp; O2 Depot
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      SDRF seasonal tent with 47L O2 cylinders, Gamow bag, &amp; satellite radio link.
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-title-md text-title-md text-secondary font-bold">
                      2.1 km
                    </span>
                    <span className="block font-label-sm text-label-sm text-on-surface-variant">
                      ~45m descent
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-space-xs mt-space-md pt-space-sm bg-surface-container-lowest rounded-lg p-space-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      explore
                    </span>
                    <div className="min-w-0">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant">
                        Bearing
                      </span>
                      <span className="font-label-md text-label-md text-on-surface font-bold">
                        198° S-SW
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      medical_services
                    </span>
                    <div className="min-w-0">
                      <span className="block font-label-sm text-label-sm text-on-surface-variant">
                        First Responder
                      </span>
                      <span className="font-label-md text-label-md text-on-surface font-bold">
                        Stationed Today
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Altitude Sickness Protocol & Triage */}
          <section className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center gap-space-xs mb-space-sm">
              <span className="material-symbols-outlined text-secondary text-[22px]">
                altitude
              </span>
              <h2 className="font-title-lg text-title-lg text-on-surface">
                Altitude Protocol (AMS • HAPE • HACE)
              </h2>
            </div>

            <div className="p-space-md bg-secondary-fixed/50 rounded-xl mb-space-md">
              <div className="flex items-center gap-space-xs text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  warning
                </span>
                <span className="font-label-md text-label-md uppercase tracking-wider text-secondary">
                  The Golden Mountain Rule
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-secondary-fixed mt-space-xs font-semibold">
                Never ascend with symptoms of altitude sickness. When in doubt, descend 1,000 ft (300 m) immediately.
              </p>
              <p className="font-body-sm text-body-sm text-on-secondary-fixed mt-1">
                Descending 1,500 ft is the single most effective treatment in mountain medicine.
              </p>
            </div>

            <div className="flex flex-col gap-space-sm">
              <div className="p-space-sm bg-surface-container-low rounded-lg">
                <div className="flex items-center justify-between mb-space-xs">
                  <span className="px-space-xs py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                    Level 1: Mild AMS
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    SpO2 &gt; 75%
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface">
                  Dull headache, loss of appetite, mild nausea, fatigue.
                </p>
                <div className="mt-space-xs p-space-xs bg-surface-container-lowest rounded text-primary font-body-sm text-body-sm">
                  <strong>Action:</strong> Rest, hydrate with ORS (3–4L/day), do NOT ascend further. Paracetamol for headache. Recheck SpO2 in 2 hours.
                </div>
              </div>

              <div className="p-space-sm bg-error-container/40 rounded-lg">
                <div className="flex items-center justify-between mb-space-xs">
                  <span className="px-space-xs py-0.5 rounded-full bg-error text-on-error font-label-sm text-label-sm">
                    CRITICAL: HAPE (Pulmonary)
                  </span>
                  <span className="font-label-sm text-label-sm text-error font-semibold">
                    SpO2 &lt; 65%
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface">
                  Severe breathlessness at rest, persistent rattling cough, pink/frothy sputum, blue lips.
                </p>
                <div className="mt-space-xs p-space-xs bg-surface-container-lowest rounded text-error font-body-sm text-body-sm">
                  <strong>Mandatory:</strong> IMMEDIATE DESCENT. Administer high-flow O2 (4–6 L/min). Keep patient upright and warm. Evacuate immediately.
                </div>
              </div>

              <div className="p-space-sm bg-tertiary-container/30 rounded-lg">
                <div className="flex items-center justify-between mb-space-xs">
                  <span className="px-space-xs py-0.5 rounded-full bg-tertiary text-on-tertiary font-label-sm text-label-sm">
                    LETHAL: HACE (Cerebral)
                  </span>
                  <span className="font-label-sm text-label-sm text-tertiary font-semibold">
                    Emergency Triage
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface">
                  Ataxia (stumbling heel-to-toe test), slurred speech, confusion, severe lethargy, coma.
                </p>
                <div className="mt-space-xs p-space-xs bg-surface-container-lowest rounded text-tertiary font-body-sm text-body-sm">
                  <strong>Mandatory:</strong> Immediate descent of at least 2,000–3,000 ft. Administer Dexamethasone (8 mg stat, then 4 mg every 6h if trained). Gamow hyperbaric bag if available.
                </div>
              </div>
            </div>
          </section>

          {/* Field First Aid Protocols */}
          <section className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex items-center gap-space-xs mb-space-sm">
              <span className="material-symbols-outlined text-primary text-[20px]">
                medical_information
              </span>
              <h2 className="font-title-lg text-title-lg text-on-surface">
                Field First Aid Protocols
              </h2>
            </div>

            <div className="flex flex-col gap-space-xs">
              {[
                {
                  id: "hypo",
                  icon: "ac_unit",
                  title: "Hypothermia & Frostbite",
                  bullets: [
                    <>
                      <strong>Mild (Shivering):</strong> Remove wet layers, wrap in foil space blanket + sleeping bag, offer warm sugary tea.
                    </>,
                    <>
                      <strong>Frostbite:</strong> DO NOT rub or massage skin. Do not thaw if refreezing is possible. Soak in lukewarm water (37–40°C) only when shelter is reached.
                    </>,
                    <>Avoid alcohol or direct flame contact on numb skin.</>,
                  ],
                },
                {
                  id: "splint",
                  icon: "healing",
                  title: "Sprains & Improvised Splints",
                  bullets: [
                    <>
                      <strong>RICE:</strong> Rest, Ice (snow pack wrapped in cloth, never bare skin), Compression (crepe bandage), Elevate.
                    </>,
                    <>
                      <strong>Trekking Pole Splint:</strong> Collapsed pole or sleeping pad folded lengthwise alongside leg. Secure above and below joint with bandanas or cordage. Check toe pulse.
                    </>,
                  ],
                },
                {
                  id: "dehydration",
                  icon: "water_drop",
                  title: "Dehydration & Heat Exhaustion",
                  bullets: [
                    <>Dilute ORS in 1L treated water. Sip 200ml every 15 minutes.</>,
                    <>Loosen clothing, move to ridge shade, mist head with damp bandanna.</>,
                    <>
                      Severe cramps: Supplement sodium/electrolytes; avoid heavy solid food until hydrated.
                    </>,
                  ],
                },
                {
                  id: "blister",
                  icon: "footprint",
                  title: "Blister Management & Open Wounds",
                  bullets: [
                    <>Do NOT pop intact blisters unless disabling. Clean surface with antiseptic.</>,
                    <>Apply donut-shaped moleskin or sterile gauze around friction zone.</>,
                    <>Irrigate lacerations with potable purified water before dressing.</>,
                  ],
                },
              ].map((acc) => {
                const isOpen = !!openAccordions[acc.id];
                return (
                  <div key={acc.id} className="bg-surface-container-low rounded-lg overflow-hidden">
                    <button
                      aria-expanded={isOpen}
                      type="button"
                      onClick={() => toggleAccordion(acc.id)}
                      className="w-full p-space-sm flex items-center justify-between text-left font-title-md text-title-md text-on-surface"
                    >
                      <span className="flex items-center gap-space-xs">
                        <span className="material-symbols-outlined text-[20px] text-primary">
                          {acc.icon}
                        </span>
                        {acc.title}
                      </span>
                      <span
                        className="material-symbols-outlined transform transition-transform text-on-surface-variant"
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-space-sm pt-0 font-body-sm text-body-sm text-on-surface-variant">
                        <ul className="flex flex-col gap-1 list-disc pl-5">
                          {acc.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Survival Kit Audit */}
          <section className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-sm">
            <div className="flex items-center justify-between mb-space-sm">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-[20px]">checklist</span>
                <h2 className="font-title-lg text-title-lg text-on-surface">
                  Survival Kit Audit
                </h2>
              </div>
              <span
                className={
                  allReady
                    ? "font-label-sm text-label-sm text-on-primary bg-primary px-space-xs py-0.5 rounded-full font-bold"
                    : "font-label-sm text-label-sm text-primary font-bold bg-primary-fixed px-space-xs py-0.5 rounded-full"
                }
              >
                {checkedCount} / {totalCount} Ready
              </span>
            </div>

            <div className="mb-space-md">
              <div className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-space-xs">
                Medical Essentials
              </div>
              <div className="flex flex-col gap-space-xs">
                {medicalItems.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg cursor-pointer"
                  >
                    <div className="flex items-center gap-space-sm">
                      <input
                        checked={!!checkedGear[item.id]}
                        onChange={() => toggleGear(item.id)}
                        className="w-4 h-4 accent-primary rounded cursor-pointer focus:ring-0"
                        type="checkbox"
                      />
                      <span className="font-body-md text-body-md text-on-surface">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant shrink-0 ml-2">
                      {item.tag}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-space-xs">
                Alpine Survival Gear
              </div>
              <div className="flex flex-col gap-space-xs">
                {survivalItems.map((item) => {
                  const isChecked = !!checkedGear[item.id];
                  return (
                    <label
                      key={item.id}
                      className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg cursor-pointer"
                    >
                      <div className="flex items-center gap-space-sm">
                        <input
                          checked={isChecked}
                          onChange={() => toggleGear(item.id)}
                          className="w-4 h-4 accent-primary rounded cursor-pointer focus:ring-0"
                          type="checkbox"
                        />
                        <span className="font-body-md text-body-md text-on-surface">
                          {item.name}
                        </span>
                      </div>
                      <span
                        className={`font-label-sm text-label-sm shrink-0 ml-2 ${
                          item.missing && !isChecked
                            ? "text-secondary font-semibold"
                            : "text-on-surface-variant"
                        }`}
                      >
                        {item.missing && isChecked ? "Packed" : item.tag}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      </main>

      <BottomNav activeTab="explore" />
    </div>
  );
}
