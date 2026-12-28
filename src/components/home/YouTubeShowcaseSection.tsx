"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { resolveI18n } from "@/i18n";
import {
  longVideos,
  shortVideos,
  YOUTUBE_CHANNEL_URL,
  resolveVideoText,
  getVideoEmbedUrl,
  getVideoThumbnailUrl,
} from "@/data/videos";

function YouTubeIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function YouTubeShowcaseSection() {
  const { language } = useLanguage();
  const yt = (key: string) => resolveI18n("youtube", key, language);

  const featured = longVideos[0];
  if (!featured) return null;

  const featuredTitle = resolveVideoText(featured.title, language);
  const featuredDescription = resolveVideoText(featured.description, language);

  return (
    <section id="youtube" style={{ padding: "0 0 90px 0", position: "relative" }}>
      <div className="container" style={{ maxWidth: "1400px" }}>
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px",
            marginBottom: "36px",
          }}
        >
          <div style={{ maxWidth: "720px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "9999px",
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                color: "#ef4444",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              <YouTubeIcon size={14} />
              <span>{yt("eyebrow")}</span>
            </div>

            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 850,
                letterSpacing: "-0.03em",
                lineHeight: "1.15",
                margin: "0 0 12px 0",
                color: "var(--text-main)",
              }}
            >
              {yt("title")}
            </h2>

            <p
              style={{
                fontSize: "16px",
                color: "var(--text-secondary)",
                lineHeight: "1.65",
                margin: 0,
              }}
            >
              {yt("desc")}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 20px",
                borderRadius: "9999px",
                background: "#dc2626",
                color: "#ffffff",
                fontSize: "13.5px",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 10px 24px -8px rgba(220, 38, 38, 0.55)",
                transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <YouTubeIcon size={16} />
              <span>{yt("subscribe_btn")}</span>
              <ExternalLink size={13} />
            </a>

            <Link
              href="/language-box#videos"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 20px",
                borderRadius: "9999px",
                background: "var(--bg-glass)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-main)",
                fontSize: "13.5px",
                fontWeight: 700,
                textDecoration: "none",
                transition: "all 0.2s ease",
              }}
            >
              <span>{yt("explore_all_btn")}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Featured Long-form Video + Shorts Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            alignItems: "stretch",
            marginBottom: "24px",
          }}
        >
          {/* Long-form Walkthrough Card */}
          <div
            className="glass-card"
            style={{
              gridColumn: "span 1",
              borderRadius: "24px",
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-card)",
              padding: "16px",
              boxShadow: "0 20px 48px -15px rgba(0, 0, 0, 0.12)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "5px 12px",
                  borderRadius: "9999px",
                  background: "rgba(220, 38, 38, 0.1)",
                  border: "1px solid rgba(220, 38, 38, 0.25)",
                  color: "#dc2626",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                <Sparkles size={12} />
                <span>{yt("long_label")}</span>
              </div>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                }}
              >
                {featured.project}
              </span>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 9",
                borderRadius: "16px",
                overflow: "hidden",
                background: "#000000",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
              }}
            >
              <iframe
                src={getVideoEmbedUrl(featured)}
                title={featuredTitle}
                style={{ width: "100%", height: "100%", border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  lineHeight: "1.35",
                  margin: 0,
                  color: "var(--text-main)",
                }}
              >
                {featuredTitle}
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  lineHeight: "1.6",
                  color: "var(--text-secondary)",
                  margin: 0,
                }}
              >
                {featuredDescription}
              </p>

              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  alignSelf: "flex-start",
                  marginTop: "6px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#dc2626",
                  textDecoration: "none",
                }}
              >
                <span>{yt("watch_btn")}</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Shorts Column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
              }}
            >
              <Play size={13} fill="currentColor" />
              <span>{yt("shorts_label")}</span>
            </div>

            <div
              style={{
                display: "grid",
                gap: "14px",
                flex: 1,
              }}
            >
              {shortVideos.map((video, index) => {
                const title = resolveVideoText(video.title, language);
                const description = resolveVideoText(video.description, language);
                return (
                  <a
                    key={video.id}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "96px minmax(0, 1fr)",
                      gap: "14px",
                      alignItems: "center",
                      padding: "12px",
                      borderRadius: "20px",
                      border: "1px solid var(--border-subtle)",
                      background: "var(--bg-card)",
                      textDecoration: "none",
                      color: "inherit",
                      transition: "transform 0.2s ease, border-color 0.2s ease",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "96px",
                        aspectRatio: "9 / 16",
                        borderRadius: "14px",
                        overflow: "hidden",
                        background: "#0a0a0a",
                        border: "1px solid rgba(255,255,255,0.08)",
                        flexShrink: 0,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getVideoThumbnailUrl(video.youtubeId, video.kind)}
                        alt={title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getVideoThumbnailUrl(video.youtubeId);
                        }}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.45) 100%)",
                        }}
                      >
                        <span
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "9999px",
                            background: "rgba(220, 38, 38, 0.92)",
                            color: "#ffffff",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 6px 16px rgba(220, 38, 38, 0.45)",
                          }}
                        >
                          <Play size={14} fill="#ffffff" />
                        </span>
                      </div>
                      <span
                        style={{
                          position: "absolute",
                          top: "8px",
                          left: "8px",
                          padding: "2px 7px",
                          borderRadius: "6px",
                          background: "rgba(0,0,0,0.72)",
                          color: "#ffffff",
                          fontSize: "10px",
                          fontWeight: 800,
                        }}
                      >
                        #{index + 1}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: 0 }}>
                      <h4
                        style={{
                          fontSize: "14px",
                          fontWeight: 800,
                          lineHeight: "1.35",
                          margin: 0,
                          color: "var(--text-main)",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {title}
                      </h4>
                      <p
                        style={{
                          fontSize: "12.5px",
                          lineHeight: "1.5",
                          margin: 0,
                          color: "var(--text-secondary)",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {description}
                      </p>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#dc2626",
                          marginTop: "2px",
                        }}
                      >
                        <span>{yt("open_shorts_btn")}</span>
                        <ExternalLink size={12} />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Channel Subscribe Banner */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            padding: "24px 28px",
            borderRadius: "24px",
            border: "1px solid rgba(239, 68, 68, 0.25)",
            background:
              "linear-gradient(135deg, rgba(239, 68, 68, 0.07) 0%, var(--bg-card) 45%, rgba(16, 185, 129, 0.06) 100%)",
            boxShadow: "0 20px 48px -18px rgba(0, 0, 0, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px", minWidth: 0 }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "16px",
                background: "rgba(220, 38, 38, 0.12)",
                border: "1px solid rgba(220, 38, 38, 0.3)",
                color: "#dc2626",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <YouTubeIcon size={28} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginBottom: "4px",
                }}
              >
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 800,
                    margin: 0,
                    color: "var(--text-main)",
                  }}
                >
                  {yt("channel_title")}
                </h3>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 800,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    padding: "2px 8px",
                    borderRadius: "6px",
                    background: "#dc2626",
                    color: "#ffffff",
                  }}
                >
                  {yt("subscribe_badge")}
                </span>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  lineHeight: "1.55",
                  margin: 0,
                  color: "var(--text-secondary)",
                }}
              >
                {yt("channel_desc")}
              </p>
            </div>
          </div>

          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 22px",
              borderRadius: "14px",
              background: "#dc2626",
              color: "#ffffff",
              fontSize: "13.5px",
              fontWeight: 700,
              textDecoration: "none",
              flexShrink: 0,
              boxShadow: "0 10px 24px -8px rgba(220, 38, 38, 0.55)",
            }}
          >
            <YouTubeIcon size={16} />
            <span>{yt("subscribe_btn")}</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
