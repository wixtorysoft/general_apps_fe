"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

export function WixtoryPlayerHeroSection() {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);

  return (
    <section
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "60px 24px 80px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: "clamp(28px, 5vw, 80px)",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "7px 16px",
                borderRadius: "9999px",
                background: isDark ? "rgba(0, 242, 254, 0.1)" : "rgba(2, 132, 199, 0.1)",
                border: `1px solid ${isDark ? "rgba(0, 242, 254, 0.35)" : "rgba(2, 132, 199, 0.3)"}`,
                color: isDark ? "#00F2FE" : "#0284C7",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.06em",
                boxShadow: isDark ? "0 0 24px rgba(0, 242, 254, 0.2)" : "0 0 20px rgba(2, 132, 199, 0.15)",
              }}
            >
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: isDark ? "#00F2FE" : "#0284C7", boxShadow: `0 0 8px ${isDark ? "#00F2FE" : "#0284C7"}` }} />
              <span>{t("coming_soon_badge")}</span>
            </div>
            <span style={{ fontSize: "11px", fontWeight: 700, padding: "5px 12px", borderRadius: "9999px", background: isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(2, 132, 199, 0.08)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)" }}>
              {t("hero_badge")}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: "58px", height: "58px", borderRadius: "18px", overflow: "hidden", border: `1.5px solid ${isDark ? "rgba(0, 242, 254, 0.4)" : "rgba(2, 132, 199, 0.35)"}`, boxShadow: isDark ? "0 10px 28px rgba(0, 242, 254, 0.28)" : "0 10px 28px rgba(2, 132, 199, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", background: isDark ? "#0D1322" : "#FFFFFF", flexShrink: 0 }}>
              <Image src="/apps/wixtory-player-icon.png" alt="Wixtory Player Icon" width={58} height={58} style={{ objectFit: "cover" }} priority />
            </div>
            <div>
              <h2 style={{ fontSize: "clamp(24px, 3.2vw, 32px)", fontWeight: 850, color: "var(--text-main)", letterSpacing: "-0.03em", margin: 0 }}>Wixtory Player</h2>
              <p style={{ fontSize: "13px", fontWeight: 600, color: isDark ? "#00F2FE" : "#0284C7", margin: "2px 0 0", letterSpacing: "0.01em" }}>{t("category_tag")}</p>
            </div>
          </div>

          <h1 style={{ fontSize: "clamp(34px, 4.2vw, 52px)", fontWeight: 900, lineHeight: 1.12, letterSpacing: "-0.03em", margin: 0 }}>
            <span style={{ color: "var(--text-main)", display: "block" }}>{t("hero_title_1")}</span>
            <span style={{ display: "inline-block", backgroundImage: isDark ? "linear-gradient(135deg, #00F2FE 0%, #FE2C55 100%)" : "linear-gradient(135deg, #0284C7 0%, #E11D48 100%)", backgroundClip: "text", WebkitBackgroundClip: "text", color: "transparent", WebkitTextFillColor: "transparent" }}>
              {t("hero_title_highlight")}
            </span>
          </h1>

          <p style={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0, maxWidth: "580px" }}>{t("hero_description")}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))", gap: "12px", marginTop: "8px", maxWidth: "560px" }}>
            <div style={{ background: "var(--bg-glass)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "12px 14px", textAlign: "center" }}>
              <div style={{ fontSize: "18px", fontWeight: 900, color: isDark ? "#00F2FE" : "#0284C7" }}>0 ms</div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px", fontWeight: 600 }}>{t("metric_zero_latency")}</div>
            </div>
            <div style={{ background: "var(--bg-glass)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "12px 14px", textAlign: "center" }}>
              <div style={{ fontSize: "18px", fontWeight: 900, color: "#FE2C55" }}>120 FPS</div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px", fontWeight: 600 }}>{t("metric_infinite_loop")}</div>
            </div>
            <div style={{ background: "var(--bg-glass)", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "12px 14px", textAlign: "center" }}>
              <div style={{ fontSize: "18px", fontWeight: 900, color: "#10B981" }}>100%</div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px", fontWeight: 600 }}>{t("metric_device_privacy")}</div>
            </div>
          </div>

          <a
            href="https://github.com/wixtorysoft/wixtory_player"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              width: "fit-content",
              marginTop: "4px",
              padding: "12px 18px",
              borderRadius: "14px",
              background: isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.04)",
              border: `1px solid ${isDark ? "rgba(148,163,184,0.28)" : "rgba(148,163,184,0.45)"}`,
              color: "var(--text-main)",
              fontSize: "14px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            <GithubIcon size={18} />
            <span>{t("contact_source_label")}</span>
            <span style={{ color: "var(--text-muted)", fontWeight: 600, fontSize: "12px" }}>github.com/wixtorysoft/wixtory_player</span>
          </a>
        </div>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", minHeight: "min(560px, 120vw)", width: "100%" }}>
          <div style={{ position: "absolute", width: "320px", height: "500px", borderRadius: "50%", background: isDark ? "radial-gradient(circle, rgba(0, 242, 254, 0.3) 0%, transparent 70%)" : "radial-gradient(circle, rgba(2, 132, 199, 0.22) 0%, transparent 70%)", filter: "blur(60px)", transition: "background 0.5s ease", zIndex: 0 }} />
          <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "340px" }}>
            <div style={{ width: "100%", maxWidth: "340px", background: isDark ? "#0A0D14" : "#1E293B", borderRadius: "44px", border: isDark ? "4px solid #2A3347" : "4px solid #475569", boxShadow: isDark ? "0 36px 90px -16px rgba(0, 0, 0, 0.9), 0 0 40px rgba(0, 242, 254, 0.2)" : "0 30px 70px -12px rgba(2, 132, 199, 0.28), 0 10px 30px rgba(0,0,0,0.15)", padding: "12px", position: "relative", zIndex: 1, transform: "rotate(-2deg)", transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}>
              <div style={{ width: "104px", height: "24px", background: "#08070F", borderRadius: "20px", position: "absolute", top: "18px", left: "50%", transform: "translateX(-50%)", zIndex: 30, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.5)" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#111827" }} />
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#00F2FE" }} />
              </div>
              <div style={{ position: "relative", width: "100%", aspectRatio: "9 / 19.2", borderRadius: "32px", overflow: "hidden", background: "#000000" }}>
                <Image src="/wixtory-player/main-play-song-screen.jpeg" alt={t("app_name")} fill sizes="(max-width: 768px) 92vw, 340px" style={{ objectFit: "cover" }} priority />
              </div>
              <div style={{ position: "absolute", bottom: "10px", left: "50%", transform: "translateX(-50%)", width: "110px", height: "4px", borderRadius: "9999px", background: "rgba(255, 255, 255, 0.28)", zIndex: 25 }} />
            </div>

            <motion.div animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} style={{ position: "absolute", bottom: "-24px", right: "-28px", zIndex: 3, width: "92px", height: "92px", borderRadius: "24px", background: isDark ? "rgba(10, 15, 26, 0.82)" : "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(16px)", border: `1.5px solid ${isDark ? "rgba(0, 242, 254, 0.35)" : "rgba(2, 132, 199, 0.28)"}`, boxShadow: isDark ? "0 18px 40px rgba(0, 0, 0, 0.55)" : "0 18px 40px rgba(15, 23, 42, 0.18)", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
              <Image src="/apps/wixtory-player-icon.png" alt={t("app_name")} width={66} height={66} style={{ width: "100%", height: "auto", borderRadius: "16px", objectFit: "cover" }} />
            </motion.div>

            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ position: "absolute", top: "44px", left: "clamp(-46px, -4vw, -24px)", zIndex: 3, padding: "10px 14px", borderRadius: "16px", background: isDark ? "rgba(10, 15, 26, 0.82)" : "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(14px)", border: `1px solid ${isDark ? "rgba(0, 242, 254, 0.28)" : "rgba(2, 132, 199, 0.2)"}`, boxShadow: isDark ? "0 16px 34px rgba(0, 0, 0, 0.5)" : "0 16px 34px rgba(15, 23, 42, 0.14)", display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: isDark ? "rgba(0, 242, 254, 0.14)" : "rgba(2, 132, 199, 0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: isDark ? "#00F2FE" : "#0284C7" }}>
                <Shield size={16} />
              </div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 800, color: "var(--text-main)", lineHeight: 1.2 }}>{t("metric_device_privacy")}</div>
                <div style={{ fontSize: "10.5px", fontWeight: 700, color: "#10B981", marginTop: "2px" }}>100% · 0 ms</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
