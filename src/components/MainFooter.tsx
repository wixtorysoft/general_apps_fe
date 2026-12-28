"use client";

import React from "react";
import Link from "next/link";
import { ThemeLogo } from "@/components/ThemeLogo";
import { useLanguage } from "@/context/LanguageContext";
import { resolveI18n } from "@/i18n";
import { YOUTUBE_CHANNEL_URL } from "@/data/videos";

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const FOOTER_LINKS = [
  { href: "/apps", key: "projects" },
  { href: "/about", key: "about" },
  { href: "/vision-mission", key: "vision" },
  { href: "/developer", key: "developer" },
  { href: "/contact", key: "contact" },
  { href: "/privacy-policy", key: "privacy" },
  { href: "/cookie-policy", key: "cookie_policy" },
  { href: "/kvkk", key: "kvkk" },
  { href: "/language-box#videos", key: "videos" },
] as const;

export function MainFooter() {
  const { language } = useLanguage();
  const fStr = (key: string) => resolveI18n("navigation", key, language);

  return (
    <footer className="hub-footer">
      <div className="container" style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        <div className="hub-footer-top">
          <Link href="/" className="hub-brand-link" aria-label="Wixtory">
            <ThemeLogo height={30} />
          </Link>

          <nav aria-label={fStr("menu_pages")} className="hub-footer-links">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.key} href={item.href} className="hub-footer-link">
                {fStr(item.key)}
              </Link>
            ))}
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fStr("youtube_channel")}
              className="hub-footer-link hub-footer-link-youtube"
            >
              <YoutubeIcon size={16} />
              <span>{fStr("youtube_channel")}</span>
            </a>
            <button
              type="button"
              className="hub-footer-link"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new Event("wixtory_open_cookie_consent"));
                }
              }}
            >
              {resolveI18n("cookie", "cookie_manage_btn", language)}
            </button>
          </nav>
        </div>

        <div className="hub-footer-bottom">
          <div>
            © {new Date().getFullYear()} Wixtory Ecosystem. {fStr("rights")}
          </div>
          <div>{fStr("standards")}</div>
        </div>
      </div>
    </footer>
  );
}
