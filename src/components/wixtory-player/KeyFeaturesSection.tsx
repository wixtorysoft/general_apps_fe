"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, RotateCcw, Disc, Sliders, Cpu, EyeOff } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

const featureCards = [
  { titleKey: "pillar_1_title", descKey: "pillar_1_desc", icon: Shield, color: "#10B981" },
  { titleKey: "pillar_2_title", descKey: "pillar_2_desc", icon: RotateCcw, color: "#06B6D4" },
  { titleKey: "pillar_3_title", descKey: "pillar_3_desc", icon: Disc, color: "#FE2C55" },
  { titleKey: "pillar_4_title", descKey: "pillar_4_desc", icon: Sliders, color: "#F59E0B" },
  { titleKey: "pillar_5_title", descKey: "pillar_5_desc", icon: Cpu, color: "#3B82F6" },
  { titleKey: "pillar_6_title", descKey: "pillar_6_desc", icon: EyeOff, color: "#A855F7" },
];

export function WixtoryPlayerKeyFeaturesSection() {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);

  return (
    <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "20px 24px 80px" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: "42px" }}>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 850, letterSpacing: "-0.02em", margin: "0 0 12px", backgroundImage: isDark ? "linear-gradient(135deg, #00F2FE 0%, #FE2C55 100%)" : "linear-gradient(135deg, #0284C7 0%, #E11D48 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
          {t("features_title")}
        </h2>
        <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0 }}>{t("features_subtitle")}</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
        {featureCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div key={card.titleKey} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.06 }} style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "24px", padding: "30px 26px", boxShadow: "var(--shadow-card)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: "24px", right: "24px", height: "3px", borderRadius: "9999px", background: card.color, opacity: 0.9 }} />
              <div style={{ width: "52px", height: "52px", borderRadius: "16px", background: `${card.color}1A`, border: `1px solid ${card.color}55`, color: card.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "18px" }}>
                <Icon size={24} />
              </div>
              <h3 style={{ fontSize: "19px", fontWeight: 800, color: "var(--text-main)", margin: "0 0 10px", letterSpacing: "-0.01em" }}>{t(card.titleKey)}</h3>
              <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0 }}>{t(card.descKey)}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
