"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, MapPin, Globe, ExternalLink, Layers, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

function YoutubeIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

export function WixtoryPlayerContactSection() {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 16px",
    borderRadius: "16px",
    background: isDark ? "rgba(255,255,255,0.04)" : "rgba(241,245,249,0.85)",
    border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(203,213,225,0.85)"}`,
    color: "inherit",
    textDecoration: "none",
  };

  const iconBox = (bg: string, border: string, color: string) => ({
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    background: bg,
    border: `1px solid ${border}`,
    display: "flex" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    color,
    flexShrink: 0 as const,
  });

  const labelStyle: React.CSSProperties = {
    fontSize: "11px",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "var(--text-muted)",
  };

  const valueStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 700,
    color: "var(--text-main)",
  };

  return (
    <section id="contact" style={{ position: "relative", padding: "100px 24px", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "600px", borderRadius: "50%", background: isDark ? "radial-gradient(circle, rgba(34,211,238,0.12) 0%, rgba(192,132,252,0.08) 45%, transparent 70%)" : "radial-gradient(circle, rgba(2,132,199,0.1) 0%, rgba(99,102,241,0.06) 45%, transparent 70%)", filter: "blur(120px)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "7px 18px", borderRadius: "9999px", background: "rgba(34, 211, 238, 0.12)", border: "1px solid rgba(34, 211, 238, 0.3)", color: isDark ? "#22d3ee" : "#0891b2", fontSize: "12.5px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "16px", boxShadow: "0 0 20px rgba(34, 211, 238, 0.15)" }}>
            <Mail size={14} />
            <span>{t("contact_badge")}</span>
          </div>

          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "16px", backgroundImage: isDark ? "linear-gradient(135deg, #22d3ee 0%, #60a5fa 100%)" : "linear-gradient(135deg, #0284C7 0%, #2563EB 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
            {t("contact_title")}
          </h2>

          <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0, maxWidth: "720px", marginLeft: "auto", marginRight: "auto" }}>
            {t("contact_subtitle")}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ maxWidth: "680px", margin: "0 auto" }}>
          <div style={{ borderRadius: "28px", background: "var(--bg-card)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-card)", overflow: "hidden" }}>
            <div style={{ height: "4px", width: "100%", background: "linear-gradient(90deg, #22d3ee 0%, #60a5fa 50%, #c084fc 100%)" }} />

            <div style={{ padding: "36px 32px", textAlign: "center" }}>
              <div style={{ position: "relative", width: "76px", height: "76px", margin: "0 auto 16px auto", padding: "10px", borderRadius: "20px", background: isDark ? "rgba(255,255,255,0.05)" : "rgba(241,245,249,0.9)", border: "1px solid var(--border-subtle)", boxShadow: "0 10px 25px rgba(34, 211, 238, 0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Image src="/apps/wixtory-player-icon.png" alt="Wixtory Player" width={56} height={56} style={{ objectFit: "contain", borderRadius: "12px" }} />
              </div>

              <h3 style={{ fontSize: "26px", fontWeight: 800, color: "var(--text-main)", letterSpacing: "-0.01em", marginBottom: "4px" }}>Wixtory</h3>
              <p style={{ color: isDark ? "#22d3ee" : "#0891b2", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "28px" }}>Games & Software Studio</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "8px", textAlign: "left" }}>
                <a href="https://wixtory.com" target="_blank" rel="noopener noreferrer" style={rowStyle}>
                  <div style={iconBox("rgba(34,211,238,0.15)", "rgba(34,211,238,0.3)", "#22d3ee")}><Globe size={20} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={labelStyle}>{t("contact_portal_label")}</div>
                    <div style={valueStyle}>wixtory.com</div>
                  </div>
                  <ExternalLink size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                </a>

                <a href="https://apps.wixtory.com" target="_blank" rel="noopener noreferrer" style={rowStyle}>
                  <div style={iconBox("rgba(96,165,250,0.15)", "rgba(96,165,250,0.3)", "#60a5fa")}><Layers size={20} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={labelStyle}>{t("contact_hub_label")}</div>
                    <div style={valueStyle}>apps.wixtory.com</div>
                  </div>
                  <ExternalLink size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                </a>

                <a href="mailto:wixtoryy@gmail.com" style={rowStyle}>
                  <div style={iconBox("rgba(45,212,191,0.15)", "rgba(45,212,191,0.3)", "#2dd4bf")}><Mail size={20} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={labelStyle}>{t("contact_email_label")}</div>
                    <div style={valueStyle}>wixtoryy@gmail.com</div>
                  </div>
                  <Send size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                </a>

                <a href="https://www.youtube.com/@Wixtoryy" target="_blank" rel="noopener noreferrer" style={rowStyle}>
                  <div style={iconBox("rgba(239,68,68,0.15)", "rgba(239,68,68,0.3)", "#ef4444")}><YoutubeIcon size={20} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={labelStyle}>{t("contact_youtube_label")}</div>
                    <div style={valueStyle}>@Wixtoryy</div>
                  </div>
                  <ExternalLink size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                </a>

                <a href="https://github.com/wixtorysoft/wixtory_player" target="_blank" rel="noopener noreferrer" style={rowStyle}>
                  <div style={iconBox("rgba(148,163,184,0.15)", "rgba(148,163,184,0.35)", isDark ? "#e2e8f0" : "#334155")}><GithubIcon size={20} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={labelStyle}>{t("contact_source_label")}</div>
                    <div style={valueStyle}>github.com/wixtorysoft/wixtory_player</div>
                  </div>
                  <ExternalLink size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                </a>

                <div style={rowStyle}>
                  <div style={iconBox("rgba(192,132,252,0.15)", "rgba(192,132,252,0.3)", "#c084fc")}><MapPin size={20} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={labelStyle}>{t("contact_location_label")}</div>
                    <div style={valueStyle}>{t("contact_location_value")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
