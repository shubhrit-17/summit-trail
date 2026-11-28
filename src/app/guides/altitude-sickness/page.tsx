"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { sampleData } from "@/data";

export default function AltitudeSicknessArticlePage() {
  const [offlineSaved, setOfflineSaved] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);
  const [largeFont, setLargeFont] = useState(false);
  const [checkedSymptoms, setCheckedSymptoms] = useState<Record<string, boolean>>({});

  const toggleSymptom = (id: string) => {
    setCheckedSymptoms((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: "Altitude Sickness: Know the Signs - Summit Trail",
          text: "Essential medical protocol for high-altitude trekking in the Himalayas.",
          url: window.location.href,
        });
        return;
      }
    } catch {
      // Fallback below
    }
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 1500);
  };

  const bodyScale = largeFont ? "text-[1.0625rem] leading-relaxed" : "font-body-md text-body-md leading-relaxed";

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md flex flex-col min-h-screen">
      <Header
        title="Article Detail"
        variant="back"
        rightVariant="article"
        backHref="/guides"
      />

      <main className="flex flex-col relative w-full px-margin pt-16 pb-safe bg-surface flex-1">
        <div className="flex flex-col w-full pb-24">
          {/* Article Hero Visual Card */}
          <div className="relative w-full rounded-xl overflow-hidden shadow-md bg-primary-container text-on-primary">
            <div
              className="w-full h-72 bg-cover bg-center"
              style={{
                backgroundImage: `url('${sampleData.guides.articleDetailHeroImage}')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-space-md flex flex-col gap-space-xs">
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="bg-secondary-container text-on-secondary-container px-2.5 py-1 rounded-full font-label-sm text-label-sm">
                  High Altitude Protocol
                </span>
                <span className="bg-primary-fixed text-on-primary-fixed px-2.5 py-1 rounded-full font-label-sm text-label-sm">
                  Safety
                </span>
                <span className="bg-surface-container-lowest/20 backdrop-blur-md text-on-primary px-2.5 py-1 rounded-full font-label-sm text-label-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">verified</span>
                  Garhwal &amp; Pir Panjal
                </span>
              </div>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-primary mt-1">
                Altitude Sickness: Know the Signs
              </h2>
              <p className="font-label-sm text-label-sm text-primary-fixed-dim flex items-center gap-1.5 opacity-90">
                <span className="material-symbols-outlined text-[16px]">schedule</span>
                12 min read • Medical Reference Grade
              </p>
            </div>
          </div>

          {/* Author & Review Metadata Box */}
          <div className="mt-space-md p-space-md bg-surface-container-low rounded-xl flex items-center justify-between gap-space-sm shadow-sm">
            <div className="flex items-center gap-space-sm min-w-0">
              <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-primary-fixed">stethoscope</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title-md text-title-md text-on-surface truncate">
                  Dr. Ananya Sen
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  Himalayan Mountaineering Institute (HMI)
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant/80">
                  Reviewed Nov 12, 2024
                </span>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-primary shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
          </div>

          {/* Interactive Utility Toolbar */}
          <div className="mt-space-sm grid grid-cols-3 gap-space-xs bg-surface-container-lowest p-space-xs rounded-xl shadow-sm">
            <button
              type="button"
              onClick={() => setOfflineSaved((s) => !s)}
              className="flex flex-col items-center justify-center py-2 px-1 rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant hover:text-primary"
            >
              <span
                className="material-symbols-outlined text-[20px] text-primary"
                style={{
                  fontVariationSettings: offlineSaved ? "'FILL' 1" : "'FILL' 0",
                }}
              >
                {offlineSaved ? "cloud_done" : "download_for_offline"}
              </span>
              <span className="font-label-sm text-label-sm mt-0.5">
                {offlineSaved ? "Ready Offline" : "Offline (4.2 MB)"}
              </span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="flex flex-col items-center justify-center py-2 px-1 rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined text-[20px] text-primary">send</span>
              <span className="font-label-sm text-label-sm mt-0.5">
                {sharedCopied ? "Link Copied!" : "Share Field Card"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setLargeFont((f) => !f)}
              className="flex flex-col items-center justify-center py-2 px-1 rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined text-[20px] text-primary">
                format_size
              </span>
              <span className="font-label-sm text-label-sm mt-0.5">
                {largeFont ? "Standard Font" : "Adjust Font"}
              </span>
            </button>
          </div>

          {/* Section: Introduction & Clinical Distinction */}
          <div className="mt-space-lg flex flex-col gap-space-sm">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Pathology Overview
            </h3>
            <p className={`${bodyScale} text-on-surface-variant`}>
              Ascending past 8,000 feet (2,438 m) exposes the human body to barometric drop and hypoxic stress. High-altitude distress progresses rapidly across three distinct stages: from standard{" "}
              <strong className="text-on-surface font-semibold">
                Acute Mountain Sickness (AMS)
              </strong>{" "}
              to life-threatening emergencies—fluid infiltration of lung alveoli (
              <strong className="text-on-surface font-semibold">HAPE</strong>) and localized swelling in brain tissue (
              <strong className="text-on-surface font-semibold">HACE</strong>).
            </p>

            {/* Himalayan Golden Rule Card */}
            <div className="mt-space-xs p-space-md bg-secondary-fixed rounded-xl text-on-secondary-fixed shadow-sm flex flex-col gap-space-xs relative overflow-hidden">
              <div className="flex items-center gap-space-xs text-secondary">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  warning
                </span>
                <span className="font-label-lg text-label-lg uppercase tracking-wider">
                  Himalayan Golden Rule
                </span>
              </div>
              <p className="font-title-md text-title-md text-on-secondary-fixed mt-1 leading-snug">
                Never ascend with symptoms of altitude sickness. Any sickness at altitude is AMS until proven otherwise.
              </p>
              <p className="font-body-sm text-body-sm text-on-secondary-fixed/90">
                When ataxia (loss of motor coordination) or resting breathlessness develops, immediate descent of at least 1,000–3,000 ft is non-negotiable.
              </p>
            </div>
          </div>

          {/* Section: Elevation Diagnostic Framework */}
          <div className="mt-space-xl flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Clinical Symptom Matrix
                </h3>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Tap to mark symptoms currently detected in camp
                </p>
              </div>
              <span className="material-symbols-outlined text-primary-container">vital_signs</span>
            </div>

            {/* Tier 1: Mild AMS Card */}
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="w-3 h-3 rounded-full bg-secondary" />
                  <span className="font-title-md text-title-md text-on-surface">Mild AMS</span>
                </div>
                <span className="bg-surface-container text-on-surface-variant font-label-sm text-label-sm px-2 py-0.5 rounded-full">
                  8,000 – 10,000 ft
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Early bodily response to lower ambient atmospheric pressure.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                {[
                  { id: "ams-1", text: "Throbbing frontal or bitemporal headache" },
                  { id: "ams-2", text: "Marked lethargy, dizziness, or light-headedness" },
                  { id: "ams-3", text: "Loss of appetite (anorexia) or mild nausea" },
                  { id: "ams-4", text: "Insomnia with periodic Cheyne-Stokes breathing" },
                ].map((s) => (
                  <label
                    key={s.id}
                    className="flex items-start gap-space-xs p-2 rounded-lg bg-surface-container-low cursor-pointer"
                  >
                    <input
                      checked={!!checkedSymptoms[s.id]}
                      onChange={() => toggleSymptom(s.id)}
                      className="mt-0.5 accent-primary h-4 w-4 rounded focus:ring-0"
                      type="checkbox"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">{s.text}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tier 2: HAPE Alert Card */}
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="w-3 h-3 rounded-full bg-secondary-container" />
                  <span className="font-title-md text-title-md text-on-surface">
                    Dangerous HAPE
                  </span>
                </div>
                <span className="bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm px-2 py-0.5 rounded-full">
                  &gt; 11,000 ft
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Pulmonary edema: Microvascular fluid leakage into lung airspace.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                {[
                  {
                    id: "hape-1",
                    text: "Persistent dry hacking cough evolving to pink frothy sputum",
                  },
                  {
                    id: "hape-2",
                    text: "Severe breathlessness while resting or lying completely flat",
                  },
                  {
                    id: "hape-3",
                    text: "Cyanosis (bluish tint on nail beds, tongue, and lips)",
                  },
                  {
                    id: "hape-4",
                    text: "Audible crackling or gurgling sounds inside chest cavity",
                  },
                ].map((s) => (
                  <label
                    key={s.id}
                    className="flex items-start gap-space-xs p-2 rounded-lg bg-surface-container-low cursor-pointer"
                  >
                    <input
                      checked={!!checkedSymptoms[s.id]}
                      onChange={() => toggleSymptom(s.id)}
                      className="mt-0.5 accent-primary h-4 w-4 rounded focus:ring-0"
                      type="checkbox"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">{s.text}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tier 3: Critical HACE Card */}
            <div className="bg-tertiary-fixed p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm text-on-tertiary-fixed">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="w-3 h-3 rounded-full bg-error" />
                  <span className="font-title-md text-title-md text-on-tertiary-fixed">
                    Critical HACE (Cerebral)
                  </span>
                </div>
                <span className="bg-error text-on-error font-label-sm text-label-sm px-2 py-0.5 rounded-full">
                  &gt; 12,000 ft • Fatal in hours
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-tertiary-fixed/90">
                Intracranial pressure escalation causing cognitive and motor failure.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                {[
                  {
                    id: "hace-1",
                    text: "Ataxia: Inability to execute straight heel-to-toe tandem walk",
                  },
                  {
                    id: "hace-2",
                    text: "Confusion, profound apathy, slurred speech, or hallucinations",
                  },
                  {
                    id: "hace-3",
                    text: "Irrational decisions (stripping cold weather gear, wandering off)",
                  },
                ].map((s) => (
                  <label
                    key={s.id}
                    className="flex items-start gap-space-xs p-2 rounded-lg bg-surface-container-lowest cursor-pointer text-on-surface"
                  >
                    <input
                      checked={!!checkedSymptoms[s.id]}
                      onChange={() => toggleSymptom(s.id)}
                      className="mt-0.5 accent-primary h-4 w-4 rounded focus:ring-0"
                      type="checkbox"
                    />
                    <span className="font-body-sm text-body-sm text-on-surface">{s.text}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Section: Immediate Action Protocol Steps */}
          <div className="mt-space-xl flex flex-col gap-space-md">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">
                Triage Algorithm
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Immediate Action Protocol
              </h3>
            </div>

            {[
              {
                step: 1,
                title: "Immediate Descent Without Hesitation",
                desc: "Descent is definitive medicine. Do not wait for sunrise, helicopter clearance, or tea. Drop down 2,000–3,000 feet immediately with two support guides. Even a 1,000-foot descent can stabilize pulmonary pressures.",
              },
              {
                step: 2,
                title: "Supplemental Oxygen & Hyperbaric Chamber",
                desc: "Administer high-flow bottled oxygen at 4–6 L/min via non-rebreather mask. If isolated in bad weather, pressurize patient inside a Gamow Bag or portable hyperbaric chamber to artificially drop altitude by 4,500 ft.",
              },
              {
                step: 3,
                title: "Pharmacological Intervention",
                desc: "Administer Dexamethasone (8 mg stat, then 4 mg every 6 hrs) for acute cerebral distress. For HAPE symptoms, administer Nifedipine (30 mg sustained-release). Continue Acetazolamide (Diamox 250 mg) to assist physiological acidosis response.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex gap-space-sm items-start"
              >
                <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary font-title-md text-title-md flex items-center justify-center shrink-0">
                  {item.step}
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <h4 className="font-title-md text-title-md text-on-surface">{item.title}</h4>
                  <p className={`${bodyScale} text-on-surface-variant`}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Section: Prevention Checklist */}
          <div className="mt-space-xl flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Trail-Tested Prevention
              </h3>
              <span className="font-label-sm text-label-sm bg-primary-fixed text-on-primary-fixed px-2.5 py-1 rounded-full">
                Standard Operating Procedure
              </span>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
              {[
                {
                  title: "Climb High, Sleep Low",
                  desc: "Limit sleeping altitude gains to a maximum of 1,000–1,500 ft (300–450 m) per 24-hour cycle above 9,000 ft.",
                },
                {
                  title: "Hydration Protocol",
                  desc: "Consume 3.5 to 4.0 liters of warm fluids daily. Prioritize ORS solutions, local Himalayan Sulemani tea, and clear vegetable broth over plain cold glacial water.",
                },
                {
                  title: "Mandatory Rest Camps",
                  desc: "Enforce a full acclimatization day at key transit points (e.g., Juda Ka Talab on Kedarkantha, or Balu Ka Ghera on Hampta Pass) before push to the ridge.",
                },
                {
                  title: "Depressant & Overexertion Zero Tolerance",
                  desc: "Strict avoidance of sleeping pills, sedatives, and alcohol. Upon reaching camp, rest quietly rather than initiating fast uphill exploration.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-space-sm">
                  <div className="w-6 h-6 rounded bg-primary-container text-on-primary flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[16px]">check</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title-md text-title-md text-on-surface">
                      {item.title}
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Medical Authorities */}
          <div className="mt-space-xl p-space-md bg-surface-container rounded-xl flex flex-col gap-space-xs">
            <div className="flex items-center gap-space-xs text-on-surface font-title-md text-title-md">
              <span className="material-symbols-outlined text-[20px] text-primary">
                local_library
              </span>
              <span>Official Medical Authorities</span>
            </div>
            <ul className="font-body-sm text-body-sm text-on-surface-variant flex flex-col gap-1 list-none pl-0 mt-1">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>
                  <strong>UIAA Medical Commission:</strong> Consensus on High Altitude Illness (2023)
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>
                  <strong>SDRF Uttarakhand:</strong> Himalayan Alpine Rapid Evacuation Directives
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>
                  <strong>NIM Uttarkashi:</strong> Mountain Medicine &amp; Hypobaric Survival Manual
                </span>
              </li>
            </ul>
          </div>

          {/* Related Expeditions & Technical Guides */}
          <div className="mt-space-xl flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Related Technical Guides
              </h3>
              <Link
                href="/guides/manuals"
                className="font-label-md text-label-md text-primary font-semibold"
              >
                View Library
              </Link>
            </div>
            <div className="flex flex-col gap-space-sm">
              {[
                {
                  category: "Hydration Safety",
                  title: "Water Purification at Alpine Heights",
                  time: "4 min read",
                  imageUrl:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuAPGaHGdoq9tOyebvV4a2BmDWG8VZpRhqOKZ8P0-hfnw6cbnQJdFqIVFVZ7HuvjJhdfByF9diHRe-txeek9pRbKqbNhbvtmMop6rSMtv2AFUtpzn3YmGO18yGZv5aeyX3ShOUftRyFPj_e9hZckGbYtdVwv4RF0sIwecZ6zwClrGLNbl_SOIv1hg7F2NiIhOquFUclZ1PvnXQbUFXqS-cuDXx-j1abYHRF1UFumc-w",
                },
                {
                  category: "Meteorology",
                  title: "Himalayan Weather & Cloud Reading",
                  time: "7 min read",
                  imageUrl:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCJDzVdUK1fMpOHhP8rvTsoQuehkA5HdeExWmQlibCQUuds3ZB-THLtX-DRK6SlwiRx00aApuWQlcntHy4GRuJNRidHinr0NqXFnAalC8oH5WH1UpW6gF1XfA3WX4vZeLWkipCsYuxPdXsTyCmN2CyI3CTx_LxId84rWLKUMME2ZnYPNnSA5FxOVDD7ZH1ZSv4P199V2L1vW19Ctp6e7DLsNjCMH27fHIXx3V4SlOw",
                },
                {
                  category: "Field Medicine",
                  title: "First Aid Kit: High Altitude Essentials",
                  time: "5 min read",
                  imageUrl:
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCrKsFmo7NC-5NgWCVmAEt195--iT8i__jF5an57UfsP5Dnparj496uEsvH1LbtIxLxbNtmbn2bAV3gY2PMDhFnV02YAwSZ0kPNfF2UFxucTC2mbhgw-DCJbWdW8bC3bvhPoQSjvc-2XZwp9sZZ6TjS-3ZlvGrtj9Ak71e9ZC6_PcuBs_YQIwSrG6tSFwBiOBkI5PFzz93nQWCf5c0jDfsuq2PZ88katcPG9AT2LBY",
                },
              ].map((rel) => (
                <Link
                  key={rel.title}
                  href="/guides/manuals"
                  className="p-space-sm bg-surface-container-lowest rounded-xl shadow-sm flex items-center gap-space-sm"
                >
                  <div
                    className="w-20 h-20 rounded-lg bg-cover bg-center shrink-0"
                    style={{ backgroundImage: `url('${rel.imageUrl}')` }}
                  />
                  <div className="flex flex-col justify-center min-w-0 flex-1">
                    <span className="font-label-sm text-label-sm text-secondary font-semibold">
                      {rel.category}
                    </span>
                    <h4 className="font-title-md text-title-md text-on-surface truncate">
                      {rel.title}
                    </h4>
                    <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 mt-0.5">
                      <span className="material-symbols-outlined text-[14px]">timer</span>{" "}
                      {rel.time}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Persistent Sticky Emergency SOS Bar */}
          <div className="fixed bottom-3 inset-x-margin z-40 max-w-xl mx-auto">
            <div className="bg-primary text-on-primary p-space-sm rounded-xl shadow-[0_8px_24px_rgba(1,45,29,0.35)] flex items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-xs min-w-0">
                <div className="w-10 h-10 rounded-full bg-error text-on-error flex items-center justify-center shrink-0 animate-pulse">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    sos
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-sm text-label-sm text-primary-fixed uppercase tracking-wider">
                    Alpine Crisis Dispatch
                  </span>
                  <span className="font-title-md text-title-md text-on-primary truncate">
                    Dial 112 / SDRF 1070
                  </span>
                </div>
              </div>
              <Link
                className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-lg font-label-lg text-label-lg flex items-center gap-1.5 shrink-0 hover:brightness-105 active:scale-95 transition-all shadow-sm"
                href="/safety/sos"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span>Call SOS</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
