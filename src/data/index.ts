import rawData from "./sampleData.json";

export const sampleData = rawData;
export type SampleData = typeof rawData;

export interface TrekDetail {
  id: string;
  name: string;
  regionLabel: string;
  park: string;
  heroImage: string;
  status: string;
  distance: string;
  distanceNote: string;
  maxAltitude: string;
  altitudeMetric: string;
  duration: string;
  durationNote: string;
  difficulty: string;
  grade: string;
  seasonHeadline: string;
  seasonNote: string;
  summaryTitle: string;
  summaryParagraph1: string;
  summaryParagraph2: string;
  baseTemp: string;
  summitTemp: string;
  snowpack: string;
  summitWindow: string;
  topoSizeMb: number;
}

export interface TrekCatalogEntry {
  id: string;
  name: string;
  region: string;
  state: string;
  regionFilter: "himalayas" | "western-ghats" | "east";
  difficulty: "Easy-Mod" | "Moderate" | "Challenging";
  duration: string;
  daysNum: number;
  altitude: string;
  altitudeFt: number;
  distance: string;
  season: string;
  months: string[];
  highAlt: boolean;
  permitRequired: boolean;
  imageUrl: string;
  center: [number, number];
  route: [number, number][];
}

export const TREK_CATALOG: TrekCatalogEntry[] = [
  {
    id: "kedarkantha",
    name: "Kedarkantha Summit",
    region: "Garhwal Himalayas",
    state: "Uttarakhand",
    regionFilter: "himalayas",
    difficulty: "Moderate",
    duration: "5 Days",
    daysNum: 5,
    altitude: "12,500 ft",
    altitudeFt: 12500,
    distance: "20 km",
    season: "Dec – Apr • Oct – Nov",
    months: ["oct", "nov", "dec", "jan", "feb", "mar", "apr"],
    highAlt: false,
    permitRequired: true,
    imageUrl: rawData.kedarkantha.heroImage,
    center: [78.1729, 31.0234],
    route: [
      [78.1836, 31.0294],
      [78.1778, 31.0272],
      [78.1752, 31.0249],
      [78.1729, 31.0234],
    ],
  },
  {
    id: "vof",
    name: "Valley of Flowers",
    region: "Garhwal Himalayas",
    state: "Uttarakhand",
    regionFilter: "himalayas",
    difficulty: "Easy-Mod",
    duration: "6 Days",
    daysNum: 6,
    altitude: "14,107 ft",
    altitudeFt: 14107,
    distance: "38 km",
    season: "Jul – Sep (Monsoon Flora)",
    months: ["jul", "aug", "sep"],
    highAlt: true,
    permitRequired: true,
    imageUrl:
      rawData.explore.curatedTreks.find((t) => t.id === "vof")?.imageUrl ??
      rawData.kedarkantha.heroImage,
    center: [79.6053, 30.728],
    route: [
      [79.5608, 30.6194],
      [79.5912, 30.6989],
      [79.6053, 30.728],
      [79.6152, 30.6982],
    ],
  },
  {
    id: "kgl",
    name: "Kashmir Great Lakes",
    region: "Pir Panjal / Kashmir",
    state: "Jammu & Kashmir",
    regionFilter: "himalayas",
    difficulty: "Moderate",
    duration: "7 Days",
    daysNum: 7,
    altitude: "13,800 ft",
    altitudeFt: 13800,
    distance: "72 km",
    season: "Jul – Sep",
    months: ["jul", "aug", "sep"],
    highAlt: false,
    permitRequired: true,
    imageUrl:
      rawData.explore.bestThisMonth.find((t) => t.id === "kgl")?.imageUrl ??
      rawData.kedarkantha.heroImage,
    center: [75.158, 34.375],
    route: [
      [75.291, 34.303],
      [75.205, 34.351],
      [75.158, 34.375],
      [74.938, 34.421],
    ],
  },
  {
    id: "hampta",
    name: "Hampta Pass & Chandratal",
    region: "Pir Panjal / Spiti",
    state: "Himachal Pradesh",
    regionFilter: "himalayas",
    difficulty: "Moderate",
    duration: "5 Days",
    daysNum: 5,
    altitude: "14,100 ft",
    altitudeFt: 14100,
    distance: "26 km",
    season: "Jun – Sep",
    months: ["jun", "jul", "aug", "sep"],
    highAlt: true,
    permitRequired: true,
    imageUrl:
      rawData.explore.curatedTreks.find((t) => t.id === "hampta")?.imageUrl ??
      rawData.kedarkantha.heroImage,
    center: [77.362, 32.256],
    route: [
      [77.269, 32.238],
      [77.318, 32.248],
      [77.362, 32.256],
      [77.419, 32.275],
    ],
  },
  {
    id: "roopkund",
    name: "Roopkund Mystery Lake",
    region: "Garhwal Himalayas",
    state: "Uttarakhand",
    regionFilter: "himalayas",
    difficulty: "Challenging",
    duration: "8 Days",
    daysNum: 8,
    altitude: "16,000 ft",
    altitudeFt: 16000,
    distance: "53 km",
    season: "May – Jun • Sep – Oct",
    months: ["may", "jun", "sep", "oct"],
    highAlt: true,
    permitRequired: true,
    imageUrl:
      rawData.explore.curatedTreks.find((t) => t.id === "roopkund")?.imageUrl ??
      rawData.kedarkantha.heroImage,
    center: [79.731, 30.262],
    route: [
      [79.611, 30.141],
      [79.671, 30.201],
      [79.708, 30.238],
      [79.731, 30.262],
    ],
  },
  {
    id: "chadar",
    name: "Chadar Frozen River",
    region: "Zanskar Gorge",
    state: "Ladakh",
    regionFilter: "himalayas",
    difficulty: "Challenging",
    duration: "9 Days",
    daysNum: 9,
    altitude: "11,123 ft",
    altitudeFt: 11123,
    distance: "62 km",
    season: "Jan – Feb",
    months: ["jan", "feb"],
    highAlt: false,
    permitRequired: true,
    imageUrl:
      rawData.maps.curatedList.find((t) => t.id === "chadar")?.imageUrl ??
      rawData.kedarkantha.heroImage,
    center: [77.145, 33.895],
    route: [
      [77.265, 34.041],
      [77.205, 33.972],
      [77.145, 33.895],
      [77.08, 33.812],
    ],
  },
  {
    id: "markha",
    name: "Markha Valley Circuit",
    region: "Hemis National Park",
    state: "Ladakh",
    regionFilter: "himalayas",
    difficulty: "Challenging",
    duration: "8 Days",
    daysNum: 8,
    altitude: "17,060 ft",
    altitudeFt: 17060,
    distance: "65 km",
    season: "Jun – Sep",
    months: ["jun", "jul", "aug", "sep"],
    highAlt: true,
    permitRequired: true,
    imageUrl: rawData.kedarkantha.heroImage,
    center: [77.52, 33.84],
    route: [
      [77.31, 34.01],
      [77.42, 33.91],
      [77.52, 33.84],
      [77.62, 33.95],
    ],
  },
  {
    id: "sandakphu",
    name: "Sandakphu Phalut Ridge",
    region: "Singalila Ridge",
    state: "West Bengal / Sikkim",
    regionFilter: "east",
    difficulty: "Moderate",
    duration: "6 Days",
    daysNum: 6,
    altitude: "11,930 ft",
    altitudeFt: 11930,
    distance: "46 km",
    season: "Mar – May • Oct – Dec",
    months: ["mar", "apr", "may", "oct", "nov", "dec"],
    highAlt: false,
    permitRequired: true,
    imageUrl: rawData.discover.featuredTreks[2]?.imageUrl ?? rawData.kedarkantha.heroImage,
    center: [88.001, 27.106],
    route: [
      [88.122, 26.989],
      [88.071, 27.032],
      [88.001, 27.106],
      [88.021, 27.209],
    ],
  },
  {
    id: "goechala",
    name: "Goechala Pass",
    region: "Kanchenjunga National Park",
    state: "Sikkim",
    regionFilter: "east",
    difficulty: "Challenging",
    duration: "10 Days",
    daysNum: 10,
    altitude: "16,207 ft",
    altitudeFt: 16207,
    distance: "90 km",
    season: "Apr – May • Oct – Nov",
    months: ["apr", "may", "oct", "nov"],
    highAlt: true,
    permitRequired: true,
    imageUrl: rawData.kedarkantha.heroImage,
    center: [88.185, 27.606],
    route: [
      [88.221, 27.372],
      [88.198, 27.495],
      [88.185, 27.606],
    ],
  },
  {
    id: "rajmachi",
    name: "Rajmachi Sahyadri Fort",
    region: "Sahyadri Range",
    state: "Maharashtra",
    regionFilter: "western-ghats",
    difficulty: "Easy-Mod",
    duration: "2 Days",
    daysNum: 2,
    altitude: "2,710 ft",
    altitudeFt: 2710,
    distance: "15 km",
    season: "Jun – Sep (Monsoon) • Oct – Feb",
    months: ["jun", "jul", "aug", "sep", "oct", "nov", "dec", "jan", "feb"],
    highAlt: false,
    permitRequired: false,
    imageUrl:
      rawData.explore.curatedTreks.find((t) => t.id === "vof")?.imageUrl ??
      rawData.kedarkantha.heroImage,
    center: [73.395, 18.828],
    route: [
      [73.409, 18.758],
      [73.401, 18.798],
      [73.395, 18.828],
    ],
  },
  {
    id: "kudremukh",
    name: "Kudremukh Peak",
    region: "Western Ghats",
    state: "Karnataka",
    regionFilter: "western-ghats",
    difficulty: "Moderate",
    duration: "2 Days",
    daysNum: 2,
    altitude: "6,207 ft",
    altitudeFt: 6207,
    distance: "20 km",
    season: "Jul – Feb",
    months: ["jul", "aug", "sep", "oct", "nov", "dec", "jan", "feb"],
    highAlt: false,
    permitRequired: true,
    imageUrl:
      rawData.maps.curatedList.find((t) => t.id === "kudremukh")?.imageUrl ??
      rawData.kedarkantha.heroImage,
    center: [75.268, 13.129],
    route: [
      [75.284, 13.189],
      [75.276, 13.158],
      [75.268, 13.129],
    ],
  },
];

const TREK_ALIASES: Record<string, string> = {
  "valley-of-flowers": "vof",
  "kashmir-great-lakes": "kgl",
  "hampta-pass": "hampta",
  "kedarkantha-summit": "kedarkantha",
  "roopkund-mystery-lake": "roopkund",
  "chadar-frozen-river": "chadar",
  "markha-valley": "markha",
  "sandakphu-phalut": "sandakphu",
  "goechala-pass": "goechala",
  "rajmachi-fort": "rajmachi",
  "kudremukh-peak": "kudremukh",
};

export function searchTrekCatalog(
  query: string,
  filters?: {
    region?: string;
    difficulty?: string;
    minAltitudeFt?: number;
    maxDays?: number;
    monsoon?: boolean;
    winter?: boolean;
    permitFree?: boolean;
  }
): TrekCatalogEntry[] {
  const q = query.trim().toLowerCase();
  return TREK_CATALOG.filter((t) => {
    const matchesQ =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.region.toLowerCase().includes(q) ||
      t.state.toLowerCase().includes(q) ||
      t.difficulty.toLowerCase().includes(q) ||
      t.season.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q);
    if (!matchesQ) return false;
    if (filters?.region && filters.region !== "all" && t.regionFilter !== filters.region) {
      return false;
    }
    if (
      filters?.difficulty &&
      filters.difficulty !== "all" &&
      t.difficulty.toLowerCase() !== filters.difficulty.toLowerCase()
    ) {
      return false;
    }
    if (filters?.minAltitudeFt && t.altitudeFt < filters.minAltitudeFt) return false;
    if (filters?.maxDays && t.daysNum > filters.maxDays) return false;
    if (filters?.monsoon && !t.months.some((m) => ["jul", "aug", "sep"].includes(m))) {
      return false;
    }
    if (filters?.winter && !t.months.some((m) => ["dec", "jan", "feb"].includes(m))) {
      return false;
    }
    if (filters?.permitFree && t.permitRequired) return false;
    return true;
  });
}

export function getTrekById(rawId: string): TrekDetail {
  const id = (TREK_ALIASES[rawId] ?? rawId).toLowerCase();
  const base = rawData.kedarkantha;

  if (id === "vof") {
    const item = rawData.explore.curatedTreks.find((t) => t.id === "vof");
    return {
      id: "vof",
      name: item?.name ?? "Valley of Flowers",
      regionLabel: "Garhwal Himalayas • 12,000 ft",
      park: "Nanda Devi Biosphere Reserve, Chamoli, Uttarakhand",
      heroImage: item?.imageUrl ?? base.heroImage,
      status: item?.status ?? "Open & Trekable",
      distance: "38 km",
      distanceNote: "From Govindghat",
      maxAltitude: "14,107 ft",
      altitudeMetric: "4,300 m (Hemkund)",
      duration: item?.duration ?? "6 Days",
      durationNote: "From Govindghat base",
      difficulty: item?.difficulty ?? "Easy-Mod",
      grade: "Alpine Grade I-II",
      seasonHeadline: "Best Season: Jul – Sep (Monsoon Flora)",
      seasonNote:
        "Over 500 endemic Himalayan wildflower species bloom across Pushpawati meadows from mid-July through August.",
      summaryTitle: "UNESCO World Heritage Alpine Meadow",
      summaryParagraph1:
        "Nestled high in the West Himalaya transition zone, Valley of Flowers is framed by snow-capped peaks and bisected by the turquoise Pushpawati river.",
      summaryParagraph2:
        "Paired with the sacred Sikh shrine at Hemkund Sahib (14,107 ft), the trail combines gentle cobblestone climbs with vibrant alpine biodiversity.",
      baseTemp: "6°C",
      summitTemp: "2°C",
      snowpack: "Glacial Patches",
      summitWindow: "06:00 AM",
      topoSizeMb: 42,
    };
  }

  if (id === "kgl") {
    const item = rawData.explore.bestThisMonth.find((t) => t.id === "kgl");
    return {
      id: "kgl",
      name: item?.title ?? "Kashmir Great Lakes",
      regionLabel: "Pir Panjal / Kashmir • 13,800 ft",
      park: "Sonamarg to Naranag Alpine Corridor, J&K",
      heroImage: item?.imageUrl ?? base.heroImage,
      status: "Permit Window Open",
      distance: "72 km",
      distanceNote: "Point-to-point traverse",
      maxAltitude: "13,800 ft",
      altitudeMetric: "4,206 m (Gadsar Pass)",
      duration: "7 Days",
      durationNote: "From Shitkadi base",
      difficulty: "Moderate",
      grade: "Alpine Grade II+",
      seasonHeadline: "Best Season: Jul – Sep (7 Glacial Lakes)",
      seasonNote:
        "Crosses three major passes—Nichnai, Gadsar, and Zaj—linking Vishansar, Kishansar, Gadsar, Satsar, and Gangabal twin lakes.",
      summaryTitle: "Crown Jewel of Kashmir Alpine Traverses",
      summaryParagraph1:
        "Beginning in the maple-lined meadows of Sonamarg, the Kashmir Great Lakes trail climbs past turquoise glacial basins fed by Harmukh peak snowmelt.",
      summaryParagraph2:
        "Carry valid original government ID and J&K tourism permits for army checkpoints along the Gadsar corridor.",
      baseTemp: "9°C",
      summitTemp: "1°C",
      snowpack: "Residual Snow Bridges",
      summitWindow: "06:30 AM",
      topoSizeMb: 64,
    };
  }

  if (id === "hampta") {
    const m = rawData.maps.treks.hampta;
    const item = rawData.explore.curatedTreks.find((t) => t.id === "hampta");
    return {
      id: "hampta",
      name: m.title,
      regionLabel: `${m.region} • ${m.elevation}`,
      park: "Kullu Valley to Lahaul & Spiti Corridor, HP",
      heroImage: item?.imageUrl ?? base.heroImage,
      status: "Open & Trekable",
      distance: m.distance,
      distanceNote: "Crossover traverse",
      maxAltitude: m.elevation,
      altitudeMetric: "4,298 m (Pass)",
      duration: m.days,
      durationNote: "From Jobra trailhead",
      difficulty: m.difficulty,
      grade: "Alpine Grade II+",
      seasonHeadline: "Best Season: Jun – Sep (Crossover)",
      seasonNote:
        "Dramatic biome transition from lush green Kullu pine pastures to barren Lahaul rain-shadow valleys.",
      summaryTitle: "Himalayan Rain-Shadow Crossover",
      summaryParagraph1:
        "Starting near Manali at Jobra, the route ascends through thick maple and walnut groves to the dramatic pass at 14,100 ft before descending sharply into Shea Goru.",
      summaryParagraph2:
        "Most expeditions conclude with an overnight drive to the crescent-shaped Chandratal alpine lake in Spiti Valley.",
      baseTemp: "4°C",
      summitTemp: "-3°C",
      snowpack: "Cornice Bridge",
      summitWindow: "05:30 AM",
      topoSizeMb: 54,
    };
  }

  const mapEntry = Object.values(rawData.maps.treks).find((t) => t.id === id);
  if (mapEntry && id !== "kedarkantha") {
    const searchMatch =
      rawData.explore.bestThisMonth.find((b) => b.id === id) ??
      rawData.explore.curatedTreks.find((c) => c.id === id) ??
      rawData.maps.curatedList.find((c) => c.id === id);
    return {
      id: mapEntry.id,
      name: mapEntry.title,
      regionLabel: `${mapEntry.region} • ${mapEntry.elevation}`,
      park: mapEntry.region,
      heroImage:
        (searchMatch && "imageUrl" in searchMatch
          ? searchMatch.imageUrl
          : undefined) ?? base.heroImage,
      status: "Open & Trekable",
      distance: mapEntry.distance,
      distanceNote: "Verified GPX track",
      maxAltitude: mapEntry.elevation,
      altitudeMetric: mapEntry.gain,
      duration: mapEntry.days,
      durationNote: `From ${mapEntry.w1}`,
      difficulty: mapEntry.difficulty,
      grade: "Survey Grade II-III",
      seasonHeadline: `${mapEntry.w1} (${mapEntry.w1Alt}) → ${mapEntry.w3} (${mapEntry.w3Alt})`,
      seasonNote: `Intermediate checkpoint at ${mapEntry.w2} (${mapEntry.w2Alt}). Carry offline topo pack before losing cellular coverage.`,
      summaryTitle: `${mapEntry.title} Expedition Dossier`,
      summaryParagraph1: `A flagship Indian mountain corridor spanning ${mapEntry.distance} from ${mapEntry.w1} to ${mapEntry.w3}. Verified waypoints and springs mapped for autonomous offline navigation.`,
      summaryParagraph2: `${mapEntry.peakGain}. Monitor acclimatization gains across campsites above 10,000 ft and verify seasonal permits prior to departure.`,
      baseTemp: "0°C",
      summitTemp: "-6°C",
      snowpack: "Seasonal",
      summitWindow: "05:00 AM",
      topoSizeMb: 52,
    };
  }

  return {
    id: "kedarkantha",
    name: base.name,
    regionLabel: base.region,
    park: base.park,
    heroImage: base.heroImage,
    status: "Open & Trekable",
    distance: base.metrics.distance,
    distanceNote: "Roundtrip circuit",
    maxAltitude: base.metrics.maxAltitude,
    altitudeMetric: "3,810 m (Crest)",
    duration: base.metrics.duration,
    durationNote: "From Sankri base",
    difficulty: base.metrics.difficulty,
    grade: "Alpine Grade II",
    seasonHeadline: "Best Season: Dec – Apr (Snow) • Oct – Nov (Vistas)",
    seasonNote:
      "Crisp trail snowline starts at Juda Ka Talab (9,100 ft). Microspikes and trekking poles recommended beyond Base Camp.",
    summaryTitle: "The Himalayan Jewel",
    summaryParagraph1:
      "Kedarkantha stands as Northern India's gold standard for winter mountaineering. Offering accessible high-altitude terrain, the trail winds through pristine oak and rhododendron canopies, passes legendary glacial tarns, and ascends to a dramatic triangular summit pinnacle.",
    summaryParagraph2:
      "At the crest, trekkers are rewarded with an uninterrupted 360-degree panorama showcasing the Swargarohini massif, Bandarpoonch, Black Peak (Kalanag), and the remote valleys of Himachal Pradesh.",
    baseTemp: "-2°C",
    summitTemp: "-8°C",
    snowpack: "Packed",
    summitWindow: "04:30 AM",
    topoSizeMb: 48,
  };
}
