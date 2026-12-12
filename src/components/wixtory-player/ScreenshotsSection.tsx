"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers, ListMusic, Maximize2, PlayCircle, SlidersHorizontal, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { resolveI18n } from "@/i18n";
import { WIXTORY_PLAYER_SCREENS, type WixtoryPlayerScreen, type WixtoryPlayerScreenCategory } from "@/data/wixtory-player-screenshots";

type CategoryFilter = "all" | WixtoryPlayerScreenCategory;

const CATEGORY_META: { id: CategoryFilter; icon: typeof Layers }[] = [
  { id: "all", icon: Layers },
  { id: "feed", icon: PlayCircle },
  { id: "playlists", icon: ListMusic },
  { id: "settings", icon: SlidersHorizontal },
];

function ThumbnailCard({ item, direction, label, onClick, isDark }: { item: WixtoryPlayerScreen; direction: "prev" | "next"; label: string; onClick: () => void; isDark: boolean }) {
  const Arrow = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} style={{ position: "relative", width: "96px", flexShrink: 0, padding: "5px", borderRadius: "20px", background: isDark ? "rgba(8,13,24,0.72)" : "rgba(255,255,255,0.9)", border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(2,132,199,0.18)"}`, boxShadow: isDark ? "0 14px 30px rgba(0,0,0,0.45)" : "0 14px 30px rgba(15,23,42,0.12)", cursor: "pointer", overflow: "hidden" }}>
      <Image src={item.src} alt={label} width={96} height={180} style={{ width: "100%", aspectRatio: "9 / 17.5", objectFit: "cover", borderRadius: "14px", display: "block", background: "#000" }} />
      <span style={{ position: "absolute", inset: "5px", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(3,7,18,0.45)" }}>
        <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: isDark ? "rgba(0,242,254,0.92)" : "rgba(2,132,199,0.95)", color: isDark ? "#02121A" : "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Arrow size={18} />
        </span>
      </span>
    </button>
  );
}

export function WixtoryPlayerScreenshotsSection() {
  const { language } = useLanguage();
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const t = useCallback((key: string) => resolveI18n("wixtoryPlayer", key, language), [language]);

  const accent = isDark ? "#00F2FE" : "#0284C7";
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredScreens = useMemo(() => (activeCategory === "all" ? WIXTORY_PLAYER_SCREENS : WIXTORY_PLAYER_SCREENS.filter((s) => s.category === activeCategory)), [activeCategory]);
  const total = filteredScreens.length;

  useEffect(() => { setCurrent(0); }, [activeCategory]);

  const next = useCallback(() => { setCurrent((p) => (total === 0 ? 0 : (p + 1) % total)); }, [total]);
  const prev = useCallback(() => { setCurrent((p) => (total === 0 ? 0 : (p - 1 + total) % total)); }, [total]);
  const goTo = useCallback((index: number) => { setCurrent(index); }, []);

  useEffect(() => {
    if (isHovered || lightboxIndex !== null || total <= 1) return;
    const interval = setInterval(next, 4600);
    return () => clearInterval(interval);
  }, [isHovered, lightboxIndex, next, total]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total));
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i === null ? null : (i + 1) % total));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, total]);

  const activeItem = filteredScreens[current] || filteredScreens[0];
  const prevItem = filteredScreens[(current - 1 + total) % total];
  const nextItem = filteredScreens[(current + 1) % total];

  const categoryLabel = (id: CategoryFilter) => id === "all" ? t("screens_tab_all") : id === "feed" ? t("screens_tab_feed") : id === "playlists" ? t("screens_tab_playlists") : t("screens_tab_settings");

  if (!activeItem) return null;

  return (
    <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "20px 24px 90px" }}>
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "7px 14px", borderRadius: "9999px", background: isDark ? "rgba(0,242,254,0.1)" : "rgba(2,132,199,0.1)", border: `1px solid ${isDark ? "rgba(0,242,254,0.3)" : "rgba(2,132,199,0.25)"}`, color: accent, fontSize: "11px", fontWeight: 800, letterSpacing: "0.08em", marginBottom: "14px" }}>
          <PlayCircle size={14} />
          <span>{t("screens_badge")}</span>
        </div>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 850, color: "var(--text-main)", letterSpacing: "-0.02em", margin: "0 0 10px" }}>{t("screens_title")}</h2>
        <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.65, margin: "0 auto", maxWidth: "760px" }}>{t("screens_subtitle")}</p>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap", marginBottom: "28px" }}>
        {CATEGORY_META.map(({ id, icon: Icon }) => {
          const active = activeCategory === id;
          return (
            <button key={id} onClick={() => setActiveCategory(id)} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 16px", borderRadius: "9999px", border: `1px solid ${active ? (isDark ? "rgba(0,242,254,0.45)" : "rgba(2,132,199,0.4)") : "var(--border-subtle)"}`, background: active ? (isDark ? "rgba(0,242,254,0.12)" : "rgba(2,132,199,0.1)") : "var(--bg-glass)", color: active ? accent : "var(--text-secondary)", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>
              <Icon size={15} />
              <span>{categoryLabel(id)}</span>
            </button>
          );
        })}
      </div>

      <div className="wp-screens-grid" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(280px, 420px) minmax(0, 1fr)", gap: "20px", alignItems: "center" }}>
        <div className="wp-thumb-col" style={{ display: "flex", justifyContent: "flex-end" }}>
          {prevItem && <ThumbnailCard item={prevItem} direction="prev" label={t(prevItem.titleKey)} onClick={prev} isDark={isDark} />}
        </div>

        <div style={{ position: "relative", width: "100%", maxWidth: "420px", margin: "0 auto" }}>
          <button onClick={prev} aria-label="Previous" style={{ position: "absolute", left: "6px", top: "50%", transform: "translateY(-50%)", width: "42px", height: "42px", borderRadius: "50%", border: `1px solid ${isDark ? "rgba(255,255,255,0.14)" : "rgba(2,132,199,0.2)"}`, background: isDark ? "rgba(10,15,26,0.9)" : "rgba(255,255,255,0.95)", color: accent, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 5, boxShadow: "0 10px 24px rgba(0,0,0,0.18)" }}>
            <ChevronLeft size={20} />
          </button>
          <button onClick={next} aria-label="Next" style={{ position: "absolute", right: "6px", top: "50%", transform: "translateY(-50%)", width: "42px", height: "42px", borderRadius: "50%", border: `1px solid ${isDark ? "rgba(255,255,255,0.14)" : "rgba(2,132,199,0.2)"}`, background: isDark ? "rgba(10,15,26,0.9)" : "rgba(255,255,255,0.95)", color: accent, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 5, boxShadow: "0 10px 24px rgba(0,0,0,0.18)" }}>
            <ChevronRight size={20} />
          </button>

          <div style={{ background: isDark ? "#0A0D14" : "#1E293B", borderRadius: "38px", border: isDark ? "4px solid #2A3347" : "4px solid #475569", boxShadow: isDark ? "0 30px 70px -16px rgba(0,0,0,0.85), 0 0 36px rgba(0,242,254,0.18)" : "0 26px 60px -16px rgba(2,132,199,0.24), 0 10px 24px rgba(0,0,0,0.12)", padding: "10px", position: "relative" }}>
            <div style={{ width: "96px", height: "22px", background: "#08070F", borderRadius: "18px", position: "absolute", top: "16px", left: "50%", transform: "translateX(-50%)", zIndex: 20 }} />
            <div style={{ position: "relative", width: "100%", aspectRatio: "9 / 19.2", borderRadius: "28px", overflow: "hidden", background: "#000" }}>
              <AnimatePresence mode="wait">
                <motion.div key={activeItem.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28, ease: "easeOut" }} style={{ position: "absolute", inset: 0 }}>
                  <Image src={activeItem.src} alt={t(activeItem.titleKey)} fill sizes="(max-width: 768px) 92vw, 420px" style={{ objectFit: "cover" }} />
                </motion.div>
              </AnimatePresence>
              <button onClick={() => setLightboxIndex(current)} aria-label="Open preview" style={{ position: "absolute", right: "12px", bottom: "12px", width: "38px", height: "38px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(0,0,0,0.45)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 5 }}>
                <Maximize2 size={18} />
              </button>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <div style={{ fontSize: "16px", fontWeight: 800, color: "var(--text-main)", marginBottom: "6px" }}>{t(activeItem.titleKey)}</div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.6, minHeight: "42px" }}>{t(activeItem.descKey)}</div>
          </div>
        </div>

        <div className="wp-thumb-col" style={{ display: "flex", justifyContent: "flex-start" }}>
          {nextItem && <ThumbnailCard item={nextItem} direction="next" label={t(nextItem.titleKey)} onClick={next} isDark={isDark} />}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 980px) {
          .wp-screens-grid {
            grid-template-columns: 1fr !important;
            justify-items: center;
          }
          .wp-thumb-col {
            display: none !important;
          }
        }
        @media (max-width: 560px) {
          .wp-screens-grid {
            gap: 14px !important;
          }
        }
      `}</style>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "18px", flexWrap: "wrap" }}>
        {filteredScreens.map((s, idx) => (
          <button key={s.id} onClick={() => goTo(idx)} aria-label={`Go to ${idx + 1}`} style={{ width: idx === current ? "28px" : "8px", height: "8px", borderRadius: "9999px", border: "none", background: idx === current ? accent : (isDark ? "rgba(255,255,255,0.22)" : "rgba(2,132,199,0.22)"), cursor: "pointer", padding: 0 }} />
        ))}
      </div>

      {lightboxIndex !== null && filteredScreens[lightboxIndex] && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.86)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }} onClick={() => setLightboxIndex(null)}>
          <button onClick={() => setLightboxIndex(null)} style={{ position: "absolute", top: "20px", right: "20px", width: "42px", height: "42px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <X size={18} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total)); }} style={{ position: "absolute", left: "20px", top: "50%", transform: "translateY(-50%)", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ChevronLeft size={22} />
          </button>
          <div style={{ position: "relative", width: "min(420px, 88vw)", aspectRatio: "9 / 19.2" }} onClick={(e) => e.stopPropagation()}>
            <Image src={filteredScreens[lightboxIndex].src} alt={t(filteredScreens[lightboxIndex].titleKey)} fill sizes="88vw" style={{ objectFit: "contain", borderRadius: "20px" }} />
          </div>
          <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i === null ? null : (i + 1) % total)); }} style={{ position: "absolute", right: "20px", top: "50%", transform: "translateY(-50%)", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
