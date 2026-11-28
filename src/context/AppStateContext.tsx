"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { sampleData } from "@/data";

export interface CustomWaypoint {
  name: string;
  altitude: string;
  note: string;
  icon: string;
  badgeStyle: string;
}

export interface ExpeditionCollection {
  title: string;
  subtitle: string;
  count: string;
  imageUrl: string;
}

export interface AppPreferences {
  unitIdx: number;
  language: string;
  coordFormat: string;
  wifiOnly: boolean;
  autoUpdateTopo: boolean;
  cellularWarning: boolean;
  cacheCleared: boolean;
}

export interface OnboardingState {
  locationGranted: boolean;
  experienceLevel: string;
  fitnessLevel: string;
  selectedRegions: string[];
}

interface PersistedState {
  bookmarkedTreks: string[];
  bookmarkedGuides: string[];
  downloadedMapIds: string[];
  updatedMapIds: string[];
  pausedDownloadIds: string[];
  cancelledDownloadIds: string[];
  retriedDownloadIds: string[];
  customWaypoints: CustomWaypoint[];
  collections: ExpeditionCollection[];
  preferences: AppPreferences;
  onboarding: OnboardingState;
}

const STORAGE_KEY = "summit-trail-app-state-v1";

const DEFAULT_STATE: PersistedState = {
  bookmarkedTreks: ["kedarkantha", "hampta", "kudremukh", "vof"],
  bookmarkedGuides: ["hero"],
  downloadedMapIds: [
    "kedar-map",
    "hampta-map",
    "roopkund-map",
    "kudremukh-map",
  ],
  updatedMapIds: [],
  pausedDownloadIds: ["hampta-dl"],
  cancelledDownloadIds: [],
  retriedDownloadIds: [],
  customWaypoints: sampleData.saved.waypoints,
  collections: sampleData.saved.collections,
  preferences: {
    unitIdx: 0,
    language: "English (India)",
    coordFormat: "GPS (DD°MM'SS\")",
    wifiOnly: true,
    autoUpdateTopo: true,
    cellularWarning: true,
    cacheCleared: false,
  },
  onboarding: {
    locationGranted: false,
    experienceLevel: "moderate",
    fitnessLevel: "runner",
    selectedRegions: ["garhwal", "himachal"],
  },
};

interface AppStateContextValue extends PersistedState {
  hydrated: boolean;
  isTrekBookmarked: (id: string) => boolean;
  toggleTrekBookmark: (id: string, label?: string) => void;
  isGuideBookmarked: (id: string) => boolean;
  toggleGuideBookmark: (id: string, label?: string) => void;
  isMapDownloaded: (id: string) => boolean;
  addDownloadedMap: (id: string, label?: string) => void;
  removeDownloadedMap: (id: string, label?: string) => void;
  markMapUpdated: (id: string, label?: string) => void;
  toggleDownloadPaused: (id: string) => void;
  cancelDownload: (id: string, label?: string) => void;
  restoreDownloads: () => void;
  retryDownload: (id: string, label?: string) => void;
  addWaypoint: (wp: CustomWaypoint) => void;
  addCollection: (col: ExpeditionCollection) => void;
  updatePreferences: (patch: Partial<AppPreferences>) => void;
  updateOnboarding: (patch: Partial<OnboardingState>) => void;
  showToast: (message: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState({
          ...DEFAULT_STATE,
          ...parsed,
          preferences: {
            ...DEFAULT_STATE.preferences,
            ...(parsed.preferences ?? {}),
          },
          onboarding: {
            ...DEFAULT_STATE.onboarding,
            ...(parsed.onboarding ?? {}),
          },
        });
      }
    } catch {
      // Ignore storage errors and use defaults
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const isTrekBookmarked = useCallback(
    (id: string) => state.bookmarkedTreks.includes(id),
    [state.bookmarkedTreks]
  );

  const toggleTrekBookmark = useCallback(
    (id: string, label?: string) => {
      setState((prev) => {
        const exists = prev.bookmarkedTreks.includes(id);
        const next = exists
          ? prev.bookmarkedTreks.filter((x) => x !== id)
          : [...prev.bookmarkedTreks, id];
        showToast(
          exists
            ? `Removed ${label ?? "trail"} from Saved`
            : `Saved ${label ?? "trail"} to Bookmarks`
        );
        return { ...prev, bookmarkedTreks: next };
      });
    },
    [showToast]
  );

  const isGuideBookmarked = useCallback(
    (id: string) => state.bookmarkedGuides.includes(id),
    [state.bookmarkedGuides]
  );

  const toggleGuideBookmark = useCallback(
    (id: string, label?: string) => {
      setState((prev) => {
        const exists = prev.bookmarkedGuides.includes(id);
        const next = exists
          ? prev.bookmarkedGuides.filter((x) => x !== id)
          : [...prev.bookmarkedGuides, id];
        showToast(
          exists
            ? `Removed ${label ?? "guide"} bookmark`
            : `Bookmarked ${label ?? "guide"}`
        );
        return { ...prev, bookmarkedGuides: next };
      });
    },
    [showToast]
  );

  const isMapDownloaded = useCallback(
    (id: string) => state.downloadedMapIds.includes(id),
    [state.downloadedMapIds]
  );

  const addDownloadedMap = useCallback(
    (id: string, label?: string) => {
      setState((prev) => ({
        ...prev,
        downloadedMapIds: prev.downloadedMapIds.includes(id)
          ? prev.downloadedMapIds
          : [...prev.downloadedMapIds, id],
      }));
      if (label) showToast(`${label} cached for offline use`);
    },
    [showToast]
  );

  const removeDownloadedMap = useCallback(
    (id: string, label?: string) => {
      setState((prev) => ({
        ...prev,
        downloadedMapIds: prev.downloadedMapIds.filter((x) => x !== id),
      }));
      showToast(`Deleted ${label ?? "offline map"} from device`);
    },
    [showToast]
  );

  const markMapUpdated = useCallback(
    (id: string, label?: string) => {
      setState((prev) => ({
        ...prev,
        updatedMapIds: prev.updatedMapIds.includes(id)
          ? prev.updatedMapIds
          : [...prev.updatedMapIds, id],
      }));
      showToast(`${label ?? "Offline map"} updated to latest revision`);
    },
    [showToast]
  );

  const toggleDownloadPaused = useCallback((id: string) => {
    setState((prev) => {
      const paused = prev.pausedDownloadIds.includes(id);
      return {
        ...prev,
        pausedDownloadIds: paused
          ? prev.pausedDownloadIds.filter((x) => x !== id)
          : [...prev.pausedDownloadIds, id],
      };
    });
  }, []);

  const cancelDownload = useCallback(
    (id: string, label?: string) => {
      setState((prev) => ({
        ...prev,
        cancelledDownloadIds: prev.cancelledDownloadIds.includes(id)
          ? prev.cancelledDownloadIds
          : [...prev.cancelledDownloadIds, id],
      }));
      showToast(`Cancelled ${label ?? "download"}`);
    },
    [showToast]
  );

  const restoreDownloads = useCallback(() => {
    setState((prev) => ({
      ...prev,
      cancelledDownloadIds: [],
      pausedDownloadIds: ["hampta-dl"],
      retriedDownloadIds: [],
    }));
    showToast("Download queue restored");
  }, [showToast]);

  const retryDownload = useCallback(
    (id: string, label?: string) => {
      setState((prev) => ({
        ...prev,
        retriedDownloadIds: prev.retriedDownloadIds.includes(id)
          ? prev.retriedDownloadIds
          : [...prev.retriedDownloadIds, id],
        downloadedMapIds: prev.downloadedMapIds.includes("chadar-map")
          ? prev.downloadedMapIds
          : [...prev.downloadedMapIds, "chadar-map"],
      }));
      showToast(`${label ?? "Route"} synced offline`);
    },
    [showToast]
  );

  const addWaypoint = useCallback(
    (wp: CustomWaypoint) => {
      setState((prev) => ({
        ...prev,
        customWaypoints: [wp, ...prev.customWaypoints],
      }));
      showToast(`Saved waypoint "${wp.name}"`);
    },
    [showToast]
  );

  const addCollection = useCallback(
    (col: ExpeditionCollection) => {
      setState((prev) => ({
        ...prev,
        collections: [col, ...prev.collections],
      }));
      showToast(`Created expedition "${col.title}"`);
    },
    [showToast]
  );

  const updatePreferences = useCallback((patch: Partial<AppPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  }, []);

  const updateOnboarding = useCallback((patch: Partial<OnboardingState>) => {
    setState((prev) => ({
      ...prev,
      onboarding: { ...prev.onboarding, ...patch },
    }));
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      ...state,
      hydrated,
      isTrekBookmarked,
      toggleTrekBookmark,
      isGuideBookmarked,
      toggleGuideBookmark,
      isMapDownloaded,
      addDownloadedMap,
      removeDownloadedMap,
      markMapUpdated,
      toggleDownloadPaused,
      cancelDownload,
      restoreDownloads,
      retryDownload,
      addWaypoint,
      addCollection,
      updatePreferences,
      updateOnboarding,
      showToast,
    }),
    [
      state,
      hydrated,
      isTrekBookmarked,
      toggleTrekBookmark,
      isGuideBookmarked,
      toggleGuideBookmark,
      isMapDownloaded,
      addDownloadedMap,
      removeDownloadedMap,
      markMapUpdated,
      toggleDownloadPaused,
      cancelDownload,
      restoreDownloads,
      retryDownload,
      addWaypoint,
      addCollection,
      updatePreferences,
      updateOnboarding,
      showToast,
    ]
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] max-w-[90vw] px-4 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-xl flex items-center gap-2 pointer-events-none animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <span className="material-symbols-outlined text-[16px] text-primary-fixed">
            check_circle
          </span>
          <span className="truncate">{toast}</span>
        </div>
      )}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
