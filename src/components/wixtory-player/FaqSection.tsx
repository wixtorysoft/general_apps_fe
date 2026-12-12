"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";

export function WixtoryPlayerFaqSection() {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = (key: string) => resolveI18n("wixtoryPlayer", key, language);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const items = [1,2,3,4,5,6,7,8,9,10,11,12].map((n) => ({ q: t(`faq_${n}_q`), a: t(`faq_${n}_a`) })).filter((x) => x.q && !x.q.startsWith("faq_"));

  return (
    <section style={{ maxWidth: "860px", margin: "0 auto", padding: "20px 24px 100px" }}>
      <h2 style={{ fontSize: "clamp(24px, 3.2vw, 36px)", fontWeight: 850, color: "var(--text-main)", textAlign: "center", marginBottom: "36px", letterSpacing: "-0.02em" }}>{t("faq_title")}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {items.map((faq, idx) => (
          <div key={idx} style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "18px", overflow: "hidden", boxShadow: "var(--shadow-card)" }}>
            <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} style={{ width: "100%", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "transparent", border: "none", color: "var(--text-main)", fontSize: "15.5px", fontWeight: 750, textAlign: "left", cursor: "pointer" }}>
              <span>{faq.q}</span>
              <ChevronDown size={18} style={{ transform: openFaq === idx ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease", color: isDark ? "#00F2FE" : "#0284C7" }} />
            </button>
            {openFaq === idx && (
              <div style={{ padding: "0 24px 20px", fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.65, borderTop: "1px solid var(--border-subtle)", paddingTop: "16px" }}>{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
