"use client";

import React from "react";
import Link from "next/link";
import { Shield, FileText, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

export function WixtoryPlayerPrivacySpotlightSection({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);

  const points = [
    { title: "privacy_point_1_title", desc: "privacy_point_1_desc" },
    { title: "privacy_point_2_title", desc: "privacy_point_2_desc" },
    { title: "privacy_point_3_title", desc: "privacy_point_3_desc" },
  ];

  return (
    <section id="privacy" style={{ maxWidth: "1400px", margin: "0 auto", padding: "20px 24px 80px" }}>
      <div style={{ background: "var(--bg-card)", border: `1.5px solid ${isDark ? "rgba(0,242,254,0.3)" : "rgba(2,132,199,0.25)"}`, borderRadius: "32px", padding: "clamp(28px, 4vw, 48px)", position: "relative", boxShadow: "var(--shadow-card)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", borderRadius: "9999px", background: isDark ? "rgba(0,242,254,0.1)" : "rgba(2,132,199,0.1)", color: isDark ? "#00F2FE" : "#0284C7", fontSize: "11px", fontWeight: 800, letterSpacing: "0.08em", marginBottom: "16px" }}>
          <Shield size={14} />
          <span>{t("privacy_section_badge")}</span>
        </div>
        <h2 style={{ fontSize: "clamp(24px, 3.2vw, 36px)", fontWeight: 850, color: "var(--text-main)", margin: "0 0 16px", letterSpacing: "-0.02em" }}>{t("privacy_title")}</h2>
        <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "32px", maxWidth: "860px" }}>{t("privacy_lead")}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "20px", marginBottom: "32px" }}>
          {points.map((p) => (
            <div key={p.title} style={{ background: isDark ? "rgba(255,255,255,0.03)" : "rgba(241,245,249,0.8)", border: "1px solid var(--border-subtle)", borderRadius: "18px", padding: "22px" }}>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "var(--text-main)", marginBottom: "8px" }}>{t(p.title)}</div>
              <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{t(p.desc)}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          <button onClick={onOpenPrivacy} style={{ padding: "12px 24px", borderRadius: "12px", background: isDark ? "rgba(0,242,254,0.15)" : "rgba(2,132,199,0.12)", border: `1px solid ${isDark ? "rgba(0,242,254,0.4)" : "rgba(2,132,199,0.35)"}`, color: isDark ? "#00F2FE" : "#0284C7", fontWeight: 700, fontSize: "13.5px", display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
            <FileText size={16} />
            <span>{t("view_privacy_page")} · {t("quick_preview")}</span>
          </button>
          <Link href="/wixtory-player/privacy" style={{ padding: "12px 24px", borderRadius: "12px", background: isDark ? "rgba(255,255,255,0.05)" : "#FFFFFF", border: "1px solid var(--border-subtle)", color: "var(--text-main)", fontWeight: 700, fontSize: "13.5px", display: "inline-flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
            <span>{t("official_privacy_page")}</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
