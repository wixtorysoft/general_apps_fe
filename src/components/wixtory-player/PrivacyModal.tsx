"use client";

import React from "react";
import Link from "next/link";
import { Shield, X, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

export function WixtoryPlayerPrivacyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);
  if (!open) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(14px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }} onClick={onClose}>
      <div style={{ width: "100%", maxWidth: "720px", maxHeight: "85vh", overflowY: "auto", background: "var(--card-bg)", border: `1.5px solid ${isDark ? "rgba(0,242,254,0.4)" : "rgba(2,132,199,0.35)"}`, borderRadius: "26px", padding: "36px", position: "relative", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", color: "var(--text-main)" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: "22px", right: "22px", background: "var(--bg-secondary)", border: "1px solid var(--border-subtle)", color: "var(--text-main)", width: "34px", height: "34px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <X size={16} />
        </button>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", color: isDark ? "#00F2FE" : "#0284C7", fontWeight: 800, marginBottom: "8px" }}>
          <Shield size={14} />
          <span>{t("privacy_modal_badge")}</span>
        </div>
        <h3 style={{ fontSize: "22px", fontWeight: 850, color: "var(--text-main)", margin: "0 0 16px" }}>{t("privacy_title")}</h3>
        <div style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "20px" }}>
          <p>{t("privacy_lead")}</p>
          <h4 style={{ color: "var(--text-main)", fontSize: "15px", margin: "16px 0 8px", fontWeight: 800 }}>{t("privacy_point_1_title")}</h4>
          <p>{t("privacy_point_1_desc")}</p>
          <h4 style={{ color: "var(--text-main)", fontSize: "15px", margin: "16px 0 8px", fontWeight: 800 }}>{t("privacy_point_2_title")}</h4>
          <p>{t("privacy_point_2_desc")}</p>
          <h4 style={{ color: "var(--text-main)", fontSize: "15px", margin: "16px 0 8px", fontWeight: 800 }}>{t("privacy_point_3_title")}</h4>
          <p>{t("privacy_point_3_desc")}</p>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-subtle)", paddingTop: "16px" }}>
          <Link href="/wixtory-player/privacy" style={{ color: isDark ? "#00F2FE" : "#0284C7", fontSize: "13px", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <span>{t("open_official_page")}</span>
            <ArrowRight size={14} />
          </Link>
          <button onClick={onClose} style={{ padding: "8px 20px", borderRadius: "10px", background: "var(--bg-secondary)", border: "1px solid var(--border-subtle)", color: "var(--text-main)", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>{t("close")}</button>
        </div>
      </div>
    </div>
  );
}
