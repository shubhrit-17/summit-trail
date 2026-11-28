"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavTab = "explore" | "maps" | "itinerary" | "saved" | "guides";

export interface BottomNavProps {
  activeTab?: NavTab;
  showItinerary?: boolean;
  compact?: boolean;
}

const BASE_ITEMS: Array<{
  id: NavTab;
  label: string;
  icon: string;
  href: string;
}> = [
  { id: "explore", label: "Explore", icon: "explore", href: "/explore" },
  { id: "maps", label: "Maps", icon: "map", href: "/maps" },
  { id: "saved", label: "Saved", icon: "bookmark", href: "/saved" },
  { id: "guides", label: "Guides", icon: "menu_book", href: "/guides" },
];

const ITINERARY_ITEMS: Array<{
  id: NavTab;
  label: string;
  icon: string;
  href: string;
}> = [
  { id: "explore", label: "Explore", icon: "explore", href: "/explore" },
  { id: "maps", label: "Maps", icon: "map", href: "/maps" },
  {
    id: "itinerary",
    label: "Itinerary",
    icon: "calendar_month",
    href: "/treks/kedarkantha/itinerary",
  },
  { id: "saved", label: "Saved", icon: "bookmark", href: "/saved" },
  { id: "guides", label: "Guides", icon: "menu_book", href: "/guides" },
];

function inferActiveTab(pathname: string): NavTab {
  if (
    pathname.startsWith("/maps") ||
    pathname.startsWith("/downloads") ||
    pathname.startsWith("/offline-maps")
  ) {
    return "maps";
  }
  if (pathname.startsWith("/saved")) {
    return "saved";
  }
  if (pathname.startsWith("/guides")) {
    return "guides";
  }
  if (pathname.includes("/itinerary")) {
    return "itinerary";
  }
  return "explore";
}

export default function BottomNav({
  activeTab,
  showItinerary = false,
  compact = false,
}: BottomNavProps) {
  const pathname = usePathname() || "/";
  const current = activeTab ?? inferActiveTab(pathname);
  const items = showItinerary ? ITINERARY_ITEMS : BASE_ITEMS;

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 w-full z-50 pb-safe ${
        compact
          ? "bg-surface/90 backdrop-blur-xl border-t border-outline-variant/30 shadow-[0_-1px_8px_rgba(27,67,50,0.06)]"
          : "bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(27,67,50,0.08)]"
      }`}
    >
      <div
        className={`flex justify-around items-center ${
          compact
            ? "h-16 px-margin"
            : showItinerary
            ? "h-20 px-space-xs"
            : "h-20 px-margin"
        }`}
      >
        {items.map((item) => {
          const isActive = current === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center ${
                compact ? "gap-1" : "gap-space-xs"
              } min-w-[44px] min-h-[44px] ${
                showItinerary ? "px-space-xs py-space-xs" : "px-space-sm py-space-xs"
              } transition-colors ${
                isActive
                  ? "text-primary font-bold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span
                className={`material-symbols-outlined ${
                  compact ? "text-[20px]" : ""
                }`}
                style={
                  isActive
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
              >
                {item.icon}
              </span>
              <span
                className={`font-label-sm ${
                  compact ? "text-[11px]" : "text-label-sm"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
