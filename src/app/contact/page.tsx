"use client";

import React from "react";
import Image from "next/image";
import {
  MessageSquare,
  Globe,
  Layers,
  Mail,
  MapPin,
  Send,
  ExternalLink,
} from "lucide-react";
import { MainNavbar } from "@/components/MainNavbar";
import { MainFooter } from "@/components/MainFooter";
import { StudioLocationMap } from "@/components/contact/StudioLocationMap";
import { useLanguage } from "@/context/LanguageContext";
import { resolveI18n } from "@/i18n";
import { YOUTUBE_CHANNEL_URL } from "@/data/videos";
import {
  Reveal,
  PageHero,
  WindowShell,
  appAccentStyle,
} from "@/components/hub/HubPrimitives";

function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function ContactPage() {
  const { language } = useLanguage();
  const tContact = (key: string) => resolveI18n("contact", key, language);
  const hubStr = (key: string) => resolveI18n("hub", key, language);

  const youtubeHandle = YOUTUBE_CHANNEL_URL.replace(
    /^https?:\/\/(www\.)?youtube\.com\//i,
    ""
  );

  const channels: {
    id: string;
    label: string;
    value: string;
    accent: string;
    icon: React.ReactNode;
    href?: string;
    trailing?: React.ReactNode;
  }[] = [
    {
      id: "portal",
      label: tContact("channel_official_portal"),
      value: "wixtory.com",
      accent: "var(--accent-emerald)",
      icon: <Globe size={18} aria-hidden="true" />,
      href: "https://wixtory.com",
      trailing: (
        <ExternalLink
          size={14}
          aria-hidden="true"
          style={{ color: "var(--text-muted)", flexShrink: 0 }}
        />
      ),
    },
    {
      id: "hub",
      label: tContact("channel_apps_hub"),
      value: "apps.wixtory.com",
      accent: "var(--accent-cyan)",
      icon: <Layers size={18} aria-hidden="true" />,
      href: "https://apps.wixtory.com",
      trailing: (
        <ExternalLink
          size={14}
          aria-hidden="true"
          style={{ color: "var(--text-muted)", flexShrink: 0 }}
        />
      ),
    },
    {
      id: "email",
      label: tContact("channel_email"),
      value: "wixtoryy@gmail.com",
      accent: "var(--accent-sky)",
      icon: <Mail size={18} aria-hidden="true" />,
      href: "mailto:wixtoryy@gmail.com",
      trailing: (
        <Send
          size={14}
          aria-hidden="true"
          style={{ color: "var(--text-muted)", flexShrink: 0 }}
        />
      ),
    },
    {
      id: "youtube",
      label: tContact("channel_youtube"),
      value: youtubeHandle,
      accent: "var(--brand-youtube)",
      icon: <YoutubeIcon size={18} />,
      href: YOUTUBE_CHANNEL_URL,
      trailing: (
        <ExternalLink
          size={14}
          aria-hidden="true"
          style={{ color: "var(--text-muted)", flexShrink: 0 }}
        />
      ),
    },
    {
      id: "location",
      label: tContact("channel_location"),
      value: tContact("country"),
      accent: "var(--accent-violet)",
      icon: <MapPin size={18} aria-hidden="true" />,
    },
  ];

  return (
    <div className="hub-page">
      <div className="hub-ambient" aria-hidden="true">
        <span className="hub-orb hub-orb-1" />
        <span className="hub-orb hub-orb-2" />
      </div>

      <MainNavbar />

      <main className="hub-main">
        <PageHero
          badge={tContact("badge")}
          icon={<MessageSquare size={15} aria-hidden="true" />}
          title={tContact("title")}
          subtitle={tContact("desc")}
        />

        <section className="hub-section" style={{ paddingTop: 12 }}>
          <div className="container" style={{ maxWidth: 1060 }}>
            <Reveal
              index={0}
              side="left"
              style={{ maxWidth: 560, margin: "0 auto 64px" }}
            >
              <WindowShell
                title={tContact("brand_title")}
                url="/contact"
                accentColor="var(--accent-emerald)"
                bodyStyle={{ padding: "clamp(26px, 4vw, 36px)" }}
              >
                {/* Brand Logo Squircle */}
                <div
                  style={{
                    width: 72,
                    height: 72,
                    margin: "0 auto 16px",
                    borderRadius: 20,
                    background:
                      "linear-gradient(145deg, color-mix(in srgb, var(--accent-emerald) 16%, var(--bg-card)), var(--bg-card))",
                    border:
                      "1px solid color-mix(in srgb, var(--accent-emerald) 38%, transparent)",
                    boxShadow: "0 12px 26px -10px var(--primary-glow)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 10,
                  }}
                >
                  <Image
                    src="/general/icon.png"
                    alt={hubStr("alt_wixtory_core")}
                    width={52}
                    height={52}
                    style={{ objectFit: "contain" }}
                  />
                </div>

                {/* Brand Titles */}
                <h2
                  style={{
                    fontSize: 24,
                    fontWeight: 900,
                    letterSpacing: "-0.02em",
                    textAlign: "center",
                    margin: "0 0 4px",
                    color: "var(--text-main)",
                  }}
                >
                  {tContact("brand_title")}
                </h2>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--accent-emerald)",
                    textAlign: "center",
                    marginBottom: 26,
                  }}
                >
                  {tContact("brand_tagline")}
                </div>

                {/* Contact Channels List */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    marginBottom: 24,
                    textAlign: "left",
                  }}
                >
                  {channels.map((channel) => {
                    const inner = (
                      <>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 14,
                            minWidth: 0,
                          }}
                        >
                          <span
                            className="hub-icon-box hub-icon-box-sm"
                            style={appAccentStyle(channel.accent)}
                          >
                            {channel.icon}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div className="hub-channel-label">
                              {channel.label}
                            </div>
                            <div className="hub-channel-value">
                              {channel.value}
                            </div>
                          </div>
                        </div>
                        {channel.trailing}
                      </>
                    );

                    if (channel.href) {
                      const isExternal = /^https?:\/\//i.test(channel.href);
                      return (
                        <a
                          key={channel.id}
                          href={channel.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="hub-channel-row"
                          style={appAccentStyle(channel.accent)}
                        >
                          {inner}
                        </a>
                      );
                    }

                    return (
                      <div
                        key={channel.id}
                        className="hub-channel-row"
                        style={appAccentStyle(channel.accent)}
                      >
                        {inner}
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Action Buttons */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 190px), 1fr))",
                    gap: 12,
                  }}
                >
                  <a
                    href="https://wixtory.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hub-btn hub-btn-primary"
                    style={{ width: "100%" }}
                  >
                    <Globe size={15} aria-hidden="true" />
                    <span>wixtory.com</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>

                  <a
                    href="https://apps.wixtory.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hub-btn hub-btn-ghost"
                    style={{ width: "100%" }}
                  >
                    <Layers size={15} aria-hidden="true" />
                    <span>apps.wixtory.com</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </WindowShell>
            </Reveal>

            {/* Location & Interactive Map Section */}
            <StudioLocationMap />
          </div>
        </section>
      </main>

      <MainFooter />
    </div>
  );
}
