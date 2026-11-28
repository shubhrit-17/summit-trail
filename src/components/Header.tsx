"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const SUMMIT_TRAIL_LOGO_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBNrFriJbiK8phZO37swtxW5RHYaSQU5sOymiZ3-2XK4rC-9xJDoD1j_bQtrrL1kfVl1owLXxhYJBsA3YHiYGY-I2ODah_tg1YyGucB2WUQ4GUcUeC_XuJi60l6pCYufMK1GdvFMKqF4EeSpJdc49D0aK1lo_DPebXEFtmo7P5Zhg0ChB0CF88uohRKeQk_P43jXJiNG1MG5FhTa-rfo1VPqxT4jVf4fVYkJG0grxs";

export type HeaderVariant = "brand" | "back" | "onboarding" | "minimal-brand";
export type HeaderRightVariant =
  | "default"
  | "article"
  | "download-detail"
  | "offline-maps"
  | "profile";

export interface HeaderProps {
  title?: string;
  variant?: HeaderVariant;
  rightVariant?: HeaderRightVariant;
  compact?: boolean;
  showTerrainBadge?: boolean;
  onboardingStep?: 1 | 2 | 3;
  backHref?: string;
  onMoreClick?: () => void;
}

export default function Header({
  title = "Explore",
  variant = "brand",
  rightVariant = "default",
  compact = false,
  showTerrainBadge = false,
  onboardingStep = 1,
  backHref,
  onMoreClick,
}: HeaderProps) {
  const router = useRouter();
  const [bookmarked, setBookmarked] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  const handleBack = () => {
    if (backHref) {
      router.push(backHref);
    } else {
      router.back();
    }
  };

  const handleShare = () => {
    setShareToast(true);
    setTimeout(() => setShareToast(false), 1800);
  };

  if (variant === "onboarding") {
    return (
      <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl pt-safe shadow-[0_1px_8px_rgba(27,67,50,0.04)]">
        <div className="h-16 px-gutter flex items-center justify-between">
          <Link href="/" className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-primary text-[22px]">
              terrain
            </span>
            <span className="font-title-lg text-title-lg text-primary tracking-tight">
              Summit Trail
            </span>
          </Link>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high/60">
            {[1, 2, 3].map((step) => (
              <span
                key={step}
                className={`w-2 h-2 rounded-full ${
                  step === onboardingStep ? "bg-primary" : "bg-outline-variant"
                }`}
              />
            ))}
          </div>
          <Link
            href="/"
            aria-label="Skip onboarding"
            className="min-h-[44px] min-w-[44px] px-2 flex items-center justify-end font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors"
          >
            Skip
          </Link>
        </div>
      </header>
    );
  }

  if (variant === "minimal-brand") {
    return (
      <header className="fixed top-0 w-full z-50 pt-safe bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(27,67,50,0.06)]">
        <div className="h-16 px-gutter flex items-center justify-between">
          <Link href="/" className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-primary text-[26px]">
              landscape
            </span>
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight">
              Summit Trail
            </span>
          </Link>
          <div className="flex items-center gap-space-xs">
            <Link
              href="/search"
              aria-label="Search"
              className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">
                search
              </span>
            </Link>
            <Link
              href="/profile"
              aria-label="Profile"
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-on-primary text-[18px]">
                person
              </span>
            </Link>
          </div>
        </div>
      </header>
    );
  }

  if (variant === "back") {
    return (
      <header
        className={`fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl pt-safe ${
          rightVariant === "offline-maps" || rightVariant === "download-detail"
            ? "shadow-[0_1px_8px_rgba(27,67,50,0.06)]"
            : "shadow-[0_1px_8px_rgba(27,67,50,0.08)]"
        }`}
      >
        <div className="h-16 px-margin flex items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-xs min-w-0">
            <button
              aria-label="Go back"
              className="w-11 h-11 -ml-space-xs flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container transition-colors shrink-0"
              onClick={handleBack}
              type="button"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            {showTerrainBadge && (
              <div className="w-7 h-7 rounded-lg bg-primary-container flex items-center justify-center text-primary-fixed shrink-0 mr-1">
                <span className="material-symbols-outlined text-[18px]">
                  terrain
                </span>
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span
                className={`font-label-sm text-label-sm uppercase tracking-wider truncate ${
                  rightVariant === "offline-maps" ||
                  rightVariant === "download-detail"
                    ? "text-on-surface-variant"
                    : "text-primary"
                }`}
              >
                Summit Trail
              </span>
              <h1 className="font-title-lg text-title-lg text-on-surface truncate leading-tight">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-space-xs shrink-0">
            {rightVariant === "article" && (
              <>
                <button
                  aria-label="Bookmark article"
                  onClick={() => setBookmarked((b) => !b)}
                  className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined"
                    style={
                      bookmarked
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                  >
                    {bookmarked ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
                <button
                  aria-label="Share article"
                  onClick={handleShare}
                  className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors relative"
                  type="button"
                >
                  <span className="material-symbols-outlined">share</span>
                  {shareToast && (
                    <span className="absolute -bottom-7 right-0 bg-primary text-on-primary text-[10px] px-2 py-0.5 rounded-md whitespace-nowrap shadow">
                      Link copied
                    </span>
                  )}
                </button>
              </>
            )}

            {rightVariant === "download-detail" && (
              <>
                <button
                  aria-label="More Options"
                  onClick={onMoreClick}
                  className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[22px]">
                    more_vert
                  </span>
                </button>
                <Link
                  href="/profile"
                  aria-label="Profile"
                  className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-space-xs"
                >
                  <span className="material-symbols-outlined text-on-primary text-[18px]">
                    person
                  </span>
                </Link>
              </>
            )}

            {rightVariant === "offline-maps" && (
              <>
                <Link
                  href="/maps/download-layers"
                  aria-label="Manage Storage"
                  className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px]">
                    cloud_download
                  </span>
                </Link>
                <Link
                  href="/offline-maps/delete"
                  aria-label="Filter Offline Regions"
                  className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px]">
                    tune
                  </span>
                </Link>
                <Link
                  href="/profile"
                  aria-label="Profile"
                  className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-space-xs"
                >
                  <span className="material-symbols-outlined text-on-primary text-[18px]">
                    person
                  </span>
                </Link>
              </>
            )}

            {rightVariant === "profile" && (
              <button
                aria-label="Settings and Help"
                onClick={onMoreClick}
                className="w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            )}
          </div>
        </div>
      </header>
    );
  }

  // Default "brand" header
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-safe ${
        compact
          ? "bg-surface/85 backdrop-blur-xl border-b border-outline-variant/30 shadow-[0_1px_8px_rgba(27,67,50,0.06)] z-40"
          : "bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(27,67,50,0.08)]"
      }`}
    >
      <div
        className={`${
          compact ? "h-14" : "h-16"
        } px-margin flex items-center justify-between gap-space-sm`}
      >
        <Link href="/" className="flex items-center gap-space-sm min-w-0">
          <img
            alt="Summit Trail Logo"
            className={`${
              compact ? "h-7" : "h-8"
            } w-auto object-contain shrink-0`}
            src={SUMMIT_TRAIL_LOGO_URL}
          />
          <div className="flex flex-col min-w-0">
            <span
              className={`font-label-sm ${
                compact
                  ? "text-[10px] font-semibold leading-tight"
                  : "text-label-sm"
              } text-primary uppercase tracking-wider truncate`}
            >
              Summit Trail
            </span>
            <h1
              className={`font-title-lg ${
                compact
                  ? "text-[17px] font-bold leading-tight"
                  : "text-title-lg"
              } text-on-surface truncate`}
            >
              {title}
            </h1>
          </div>
        </Link>

        <div className="flex items-center gap-space-xs shrink-0">
          <Link
            href="/search"
            aria-label="Search treks"
            className={`${
              compact ? "w-10 h-10" : "w-11 h-11"
            } flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors`}
          >
            <span
              className={`material-symbols-outlined ${
                compact ? "text-[20px]" : ""
              }`}
            >
              search
            </span>
          </Link>
          <Link
            href="/profile"
            aria-label="Profile menu"
            className={`${
              compact ? "w-10 h-10" : "w-11 h-11"
            } flex items-center justify-center rounded-full hover:bg-surface-container transition-colors`}
          >
            <div
              className={`${
                compact ? "w-7 h-7" : "w-8 h-8"
              } rounded-full bg-primary flex items-center justify-center`}
            >
              <span
                className={`material-symbols-outlined text-on-primary ${
                  compact ? "text-[16px]" : "text-[18px]"
                }`}
              >
                person
              </span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
