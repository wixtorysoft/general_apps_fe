"use client";

import React from "react";
import { X, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

export function WixtoryPlayerComparisonSection() {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);

  return (
    <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "20px 24px 80px" }}>
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "28px", padding: "clamp(28px, 4vw, 48px)", boxShadow: "var(--shadow-card)" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <span style={{ fontSize: "11px", fontWeight: 800, color: isDark ? "#00F2FE" : "#0284C7", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t("compare_badge")}</span>
          <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 850, color: "var(--text-main)", margin: "8px 0 0", letterSpacing: "-0.02em" }}>{t("compare_title")}</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
          <div style={{ background: isDark ? "rgba(255,255,255,0.02)" : "rgba(241,245,249,0.6)", border: "1px solid var(--border-subtle)", borderRadius: "20px", padding: "24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 800, color: "#EF4444", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}><X size={18} /><span>{t("compare_legacy_title")}</span></div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px", fontSize: "13.5px", color: "var(--text-secondary)" }}>
              {["compare_legacy_1","compare_legacy_2","compare_legacy_3","compare_legacy_4"].map((k) => (
                <li key={k} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}><span style={{ color: "#EF4444", fontWeight: 800 }}>✕</span><span>{t(k)}</span></li>
              ))}
            </ul>
          </div>
          <div style={{ background: isDark ? "rgba(0,242,254,0.05)" : "rgba(2,132,199,0.05)", border: `1.5px solid ${isDark ? "rgba(0,242,254,0.35)" : "rgba(2,132,199,0.35)"}`, borderRadius: "20px", padding: "24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 800, color: isDark ? "#00F2FE" : "#0284C7", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}><Check size={18} /><span>{t("compare_modern_title")}</span></div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px", fontSize: "13.5px", color: "var(--text-main)", fontWeight: 500 }}>
              {[1,2,3,4].map((n) => (
                <li key={n} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}><span style={{ color: "#10B981", fontWeight: 800 }}>✓</span><span><strong>{t(`compare_modern_${n}_title`)}:</strong> {t(`compare_modern_${n}_desc`)}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
