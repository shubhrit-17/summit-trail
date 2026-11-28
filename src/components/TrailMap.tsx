"use client";

import { useEffect, useMemo, useRef } from "react";
import {
    Map,
    MapControls,
    MapMarker,
    MapRoute,
    MarkerContent,
    MarkerTooltip,
    type MapRef,
} from "@/components/ui/map";
import { TREK_CATALOG, type TrekCatalogEntry } from "@/data";

export interface TrailMapProps {
    activeTrekId?: string;
    onSelectTrek?: (id: string) => void;
    treks?: TrekCatalogEntry[];
    layerMode?: "topo" | "sat" | "relief";
    is3D?: boolean;
    heightClass?: string;
    showControls?: boolean;
    showRoute?: boolean;
    initialZoom?: number;
}

const STYLE_MAP = {
    topo: {
        light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
        dark: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
    },
    relief: {
        light: "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json",
        dark: "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json",
    },
    sat: {
        light: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
        dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
    },
};

export default function TrailMap({
    activeTrekId = "kedarkantha",
    onSelectTrek,
    treks = TREK_CATALOG,
    layerMode = "topo",
    is3D = false,
    heightClass = "h-[420px]",
    showControls = true,
    showRoute = true,
    initialZoom = 5,
}: TrailMapProps) {
    const mapRef = useRef<MapRef>(null);

    const activeTrek = useMemo(
        () => treks.find((t) => t.id === activeTrekId) ?? treks[0] ?? TREK_CATALOG[0],
        [treks, activeTrekId]
    );

    useEffect(() => {
        const map = mapRef.current;
        if (!map || !activeTrek) return;
        try {
            map.flyTo({
                center: activeTrek.center,
                zoom: initialZoom > 7 ? initialZoom : 7.5,
                pitch: is3D ? 45 : 0,
                duration: 800,
            });
        } catch {
            // Map still initializing
        }
    }, [activeTrek, is3D, initialZoom]);

    const pinColor = (difficulty: TrekCatalogEntry["difficulty"]) => {
        if (difficulty === "Challenging") return "bg-error border-surface";
        if (difficulty === "Moderate") return "bg-secondary-container border-surface";
        return "bg-primary-container border-surface";
    };

    return (
        <div
            className={`${heightClass} w-full overflow-hidden rounded-2xl relative bg-surface-container-low`}
        >
            <Map
                ref={mapRef}
                theme="light"
                styles={STYLE_MAP[layerMode]}
                center={activeTrek?.center ?? [78.1729, 31.0234]}
                zoom={initialZoom}
                pitch={is3D ? 45 : 0}
            >
                {showRoute && activeTrek && activeTrek.route.length >= 2 && (
                    <MapRoute
                        id={`route-${activeTrek.id}`}
                        coordinates={activeTrek.route}
                        color="#fe932c"
                        width={4}
                        opacity={0.95}
                        active={true}
                    />
                )}

                {treks.map((trek) => {
                    const isActive = trek.id === activeTrek?.id;
                    return (
                        <MapMarker
                            key={trek.id}
                            longitude={trek.center[0]}
                            latitude={trek.center[1]}
                            onClick={() => onSelectTrek?.(trek.id)}
                        >
                            <MarkerContent>
                                <div className="relative flex items-center justify-center cursor-pointer group">
                                    {isActive && (
                                        <span className="absolute w-7 h-7 rounded-full bg-secondary-container/40 animate-ping" />
                                    )}
                                    <span
                                        className={`relative block rounded-full border-2 shadow-md transition-transform group-hover:scale-125 ${pinColor(
                                            trek.difficulty
                                        )} ${isActive ? "w-4 h-4 ring-2 ring-primary/40" : "w-3 h-3"}`}
                                    />
                                </div>
                            </MarkerContent>
                            <MarkerTooltip>
                                <div className="flex flex-col text-left">
                                    <span className="font-bold text-xs">{trek.name}</span>
                                    <span className="text-[10px] opacity-80">
                                        {trek.altitude} • {trek.state}
                                    </span>
                                </div>
                            </MarkerTooltip>
                        </MapMarker>
                    );
                })}

                {showControls && (
                    <MapControls
                        position="top-right"
                        showZoom={true}
                        showCompass={true}
                        showLocate={true}
                    />
                )}
            </Map>
        </div>
    );
}
