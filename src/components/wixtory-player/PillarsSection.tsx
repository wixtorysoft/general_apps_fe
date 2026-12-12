"use client";

import React from "react";
import { Shield, RotateCcw, Disc, Sliders, Cpu, EyeOff } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

export function WixtoryPlayerPillarsSection() {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);

  const cards = [
    { icon: <Shield size={24} />, color: "#10B981", bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.35)", title: "pillar_1_title", desc: "pillar_1_desc" },
    { icon: <RotateCcw size={24} />, color: isDark ? "#00F2FE" : "#0284C7", bg: isDark ? "rgba(0,242,254,0.12)" : "rgba(2,132,199,0.12)", border: isDark ? "rgba(0,242,254,0.35)" : "rgba(2,132,199,0.3)", title: "pillar_2_title", desc: "pillar_2_desc" },
    { icon: <Disc size={24} />, color: "#FE2C55", bg: "rgba(254,44,85,0.12)", border: "rgba(254,44,85,0.35)", title: "pillar_3_title", desc: "pillar_3_desc" },
    { icon: <Sliders size={24} />, color: "#F59E0B", bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.35)", title: "pillar_4_title", desc: "pillar_4_desc" },
    { icon: <Cpu size={24} />, color: "#3B82F6", bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.35)", title: "pillar_5_title", desc: "pillar_5_desc" },
    { icon: <EyeOff size={24} />, color: "#A855F7", bg: "rgba(168,85,247,0.12)", border: "rgba(168,85,247,0.35)", title: "pillar_6_title", desc: "pillar_6_desc" },
  ];

  return (
    <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px 80px" }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <div style={{ fontSize: "12px", fontWeight: 800, color: isDark ? "#00F2FE" : "#0284C7", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "8px" }}>{t("arch_badge")}</div>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 850, color: "var(--text-main)", letterSpacing: "-0.02em", margin: 0 }}>{t("arch_title")}</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "24px" }}>
        {cards.map((c) => (
          <div key={c.title} style={{ background: "var(--bg-card)", backdropFilter: "blur(16px)", border: "1px solid var(--border-subtle)", borderRadius: "24px", padding: "30px", boxShadow: "var(--shadow-card)" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: c.bg, border: `1px solid ${c.border}`, color: c.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>{c.icon}</div>
            <h3 style={{ fontSize: "19px", fontWeight: 800, color: "var(--text-main)", margin: "0 0 10px" }}>{t(c.title)}</h3>
            <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>{t(c.desc)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
