"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/language-context";
import { LanguageCode, languages } from "@/lib/i18n/translations";
import { resolveI18n } from "@/i18n";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronRight, Menu, X } from "lucide-react";
import { navLinks, LOGO_URL, YOUTUBE_CHANNEL_URL } from "@/data";
import { ThemeToggle } from "@/components/language-box/theme-toggle";

function YouTubeBrandIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#FF0000"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      />
      <path fill="#FFFFFF" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// The Language Box top menu intentionally omits the Videos entry; the video
// section and its footer links remain reachable from the page itself.
const VISIBLE_NAV_LINKS = navLinks.filter((link) => link.sectionId !== "videos");

export function Navbar() {
  const { language, setLanguage, currentLanguageMeta, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hash, setHash] = useState("");
  const pathname = usePathname();

  const normalizedPath = (pathname || "/").replace(/\/+$/, "") || "/";
  const isHomePage = normalizedPath === "/language-box";

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.sectionId === "contact") {
      return (
        normalizedPath === "/language-box/contact" ||
        (isHomePage && hash === "#contact")
      );
    }
    if (link.href === "/language-box") {
      return isHomePage && hash !== "#contact";
    }
    return normalizedPath === link.href.replace(/\/+$/, "");
  };

  const handleNavClick = (link: (typeof navLinks)[number]) => {
    setMobileMenuOpen(false);
    if (!isHomePage || !link.sectionId) return;
    const isInPageSection = link.href === "/language-box" || link.href.includes("#");
    if (!isInPageSection) return;
    const el = document.getElementById(link.sectionId);
    if (el) {
      const yOffset = -76;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="lb-nav">
      <div className="lb-nav-bar">
        {/* Brand */}
        <Link
          href="/language-box"
          className="lb-brand-link"
          title={t("app_title")}
          aria-label={t("app_title")}
        >
          <img
            src={LOGO_URL}
            alt={t("app_title")}
            className="lb-brand-logo"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="lb-desktop-nav" aria-label={t("nav_menu_label")}>
          <Link href="/" className="lb-nav-pill">
            <span>Wixtory</span>
          </Link>
          {VISIBLE_NAV_LINKS.map((link) => {
            const isActive = isLinkActive(link);
            return (
              <Link
                key={link.i18nKey}
                href={link.href}
                className={`lb-nav-pill${isActive ? " lb-nav-pill-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNavClick(link)}
              >
                <span>{t(link.i18nKey)}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="lb-nav-actions">
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={t("video_channel_banner_title")}
            aria-label={t("contact_youtube")}
            className="lb-icon-btn lb-icon-btn-youtube lb-desktop-only"
          >
            <YouTubeBrandIcon className="w-[18px] h-[18px]" />
          </a>
          <ThemeToggle />
          <Select
            value={language}
            onValueChange={(val) => setLanguage(val as LanguageCode)}
          >
            <SelectTrigger
              className="lb-lang-select"
              aria-label={resolveI18n("navigation", "select_language", language)}
            >
              <SelectValue>
                <span className="lb-lang-flag" aria-hidden="true">
                  {currentLanguageMeta.flag}
                </span>
                <span className="lb-lang-label">{currentLanguageMeta.label}</span>
              </SelectValue>
            </SelectTrigger>
            <SelectContent
              align="end"
              className="lb-menu-content lb-select-content"
            >
              {languages.map((lang) => (
                <SelectItem
                  key={lang.code}
                  value={lang.code}
                  className="lb-menu-item cursor-pointer"
                >
                  <span className="lb-lang-flag" aria-hidden="true">
                    {lang.flag}
                  </span>
                  <span>{lang.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? t("nav_menu_close") : t("nav_menu_open")}
            aria-expanded={mobileMenuOpen}
            aria-controls="lb-mobile-navigation"
            className="lb-icon-btn lb-mobile-toggle"
          >
            {mobileMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div id="lb-mobile-navigation" className="lb-mobile-drawer">
          <div>
            <div className="lb-drawer-label">{t("nav_menu_label")}</div>
            <div className="lb-drawer-stack">
              {VISIBLE_NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link);
                return (
                  <Link
                    key={link.i18nKey}
                    href={link.href}
                    className={`lb-drawer-link${isActive ? " lb-drawer-link-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleNavClick(link)}
                  >
                    <span>{t(link.i18nKey)}</span>
                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className="lb-drawer-chevron"
                    />
                  </Link>
                );
              })}
              <Link
                href="/"
                className="lb-drawer-link lb-drawer-link-hub"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="lb-drawer-link-main">
                  <span>Wixtory</span>
                </span>
                <ChevronRight
                  size={16}
                  aria-hidden="true"
                  className="lb-drawer-chevron"
                />
              </Link>
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="lb-drawer-link lb-drawer-link-youtube"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="lb-drawer-link-main">
                  <YouTubeBrandIcon className="w-[18px] h-[18px]" />
                  <span>{t("contact_youtube")}</span>
                </span>
                <ChevronRight
                  size={16}
                  aria-hidden="true"
                  className="lb-drawer-chevron"
                />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
