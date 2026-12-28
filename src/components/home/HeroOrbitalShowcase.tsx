"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Gamepad2,
  Globe,
  Moon,
  MessageSquare,
  PlaySquare,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { resolveI18n } from "@/i18n";

export function HeroOrbitalShowcase() {
  const { language } = useLanguage();
  const [activeAppIndex, setActiveAppIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);

  const tEco = (key: string) => resolveI18n("ecosystem", key, language);
  const hubStr = (key: string) => resolveI18n("hub", key, language);

  const apps = [
    {
      id: "langbox",
      name: "Language Box",
      fullName: "Wixtory Language Box",
      logoUrl: "/apps/language-box-icon.png",
      tagline: {
        tr: "8 İnteraktif Oyunla Dil Öğren",
        en: "Learn Languages with 8 Games",
        de: "Sprachen lernen mit 8 Spielen",
        it: "Impara le lingue con 8 giochi",
        es: "Aprende idiomas con 8 juegos",
        fr: "Apprenez des langues avec 8 jeux",
        ru: "Изучение языков через 8 игр",
        zh: "8 款益智游戏趣味学语言",
        ja: "8つのゲームで語学学習",
        ar: "تعلم اللغات عبر 8 ألعاب",
        pt: "Aprenda idiomas com 8 jogos",
      },
      href: "/language-box",
      icon: Gamepad2,
      accent: "var(--accent-emerald)",
      badgeKey: "status_live",
    },
    {
      id: "domaintrack",
      name: "Domain Track",
      fullName: "Wixtory: Domain Track",
      logoUrl: "/domain-track/logo.png",
      logoDarkUrl: "/domain-track/logo-dark.png",
      tagline: {
        tr: "Alan Adı, SSL & DNS Takibi",
        en: "Domain, SSL & DNS Monitoring",
        de: "Domain-, SSL- & DNS-Tracking",
        it: "Monitoraggio Dominio, SSL e DNS",
        es: "Monitoreo de Dominio, SSL y DNS",
        fr: "Surveillance Domaine, SSL & DNS",
        ru: "Мониторинг Доменов, SSL и DNS",
        zh: "域名、SSL与DNS全维监控",
        ja: "ドメイン・SSL・DNSリアルタイム監視",
        ar: "مراقبة النطاقات وSSL وDNS",
        pt: "Monitoramento de Domínio, SSL e DNS",
      },
      href: "/domain-track",
      icon: Globe,
      accent: "var(--accent-sky)",
      badgeKey: "status_new",
    },
    {
      id: "astrovibe",
      name: "AstroVibe",
      fullName: "AstroVibe",
      logoUrl: "/apps/astrovibe-icon.png",
      tagline: {
        tr: "Astroloji, Tarot & Protez Tırnak",
        en: "Astrology, Tarot & Nail Art",
        de: "Astrologie, Tarot & Nagel-Design",
        it: "Astrologia, Tarocchi & Nail Art",
        es: "Astrología, Tarot y Uñas",
        fr: "Astrologie, Tarot & Nail Art",
        ru: "Астрология, Таро и Дизайн Ногтей",
        zh: "星座占卜、塔罗与美甲灵感",
        ja: "星座占い・タロット・ネイルアート",
        ar: "الأبراج والتاروت وفنون الأظافر",
        pt: "Astrologia, Tarô & Nail Art",
      },
      href: "/astrovibe",
      icon: Moon,
      accent: "var(--accent-violet)",
      badgeKey: "status_soon",
    },
    {
      id: "excuse",
      name: "Excuse AI",
      fullName: "Wixtory Excuse AI",
      logoUrl: "/apps/excuse-icon.png",
      tagline: {
        tr: "Zeki Bahanematik & Kurtarıcı",
        en: "Smart Excuse Generator & Lifesaver",
        de: "Intelligenter Ausreden-Generator",
        it: "Generatore di Scuse Intelligente",
        es: "Generador Inteligente de Excusas",
        fr: "Générateur d'Excuses Intelligent",
        ru: "Умный генератор отговорок",
        zh: "高情商创意借口与社交救星",
        ja: "スマート言い訳ジェネレーター",
        ar: "مولد الأعذار الذكي والمنقذ",
        pt: "Gerador Inteligente de Desculpas",
      },
      href: "/excuse",
      icon: MessageSquare,
      accent: "var(--accent-amber)",
      badgeKey: "status_soon",
    },
    {
      id: "player",
      name: "Wixtory Player",
      fullName: "Wixtory Player",
      logoUrl: "/apps/wixtory-player-icon.png",
      tagline: {
        tr: "Yerel MP3/MP4 Dikey Akış Oynatıcı",
        en: "Local MP3/MP4 Vertical Reel Flow",
        de: "Lokaler MP3/MP4 Reel-Player",
        it: "Player Locale MP3/MP4 Verticale",
        es: "Reproductor MP3/MP4 Vertical",
        fr: "Lecteur MP3/MP4 Défilement Vertical",
        ru: "Локальный вертикальный MP3/MP4 плеер",
        zh: "本地 MP3/MP4 竖屏流播放器",
        ja: "ローカルMP3/MP4縦型リールプレーヤー",
        ar: "مشغل وسائط MP3/MP4 بتمرير عمودي",
        pt: "Reprodutor MP3/MP4 Vertical",
      },
      href: "/player",
      icon: PlaySquare,
      accent: "var(--accent-cyan)",
      badgeKey: "status_native",
    },
  ];

  // Rotate smoothly over time (stops on hover / focus)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.3) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [isPaused]);

  const ORBIT_RADIUS = 176;

  const activeApp = apps[activeAppIndex];
  const taglines = activeApp.tagline as Record<string, string>;
  const activeTagline = taglines[language] || taglines["en"] || taglines["tr"];

  return (
    <div className="orbit-wrap">
      <div
        className="orbit-stage"
        style={{ "--orbit-accent": activeApp.accent } as React.CSSProperties}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        {/* Dynamic Ambient Radiant Glow */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "360px",
            height: "360px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--orbit-accent) 32%, transparent) 0%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
            transition: "background 0.5s ease",
            opacity: 0.8,
          }}
        />

        {/* Outer Decorative Dashed Ring */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "440px",
            height: "440px",
            borderRadius: "50%",
            border: "1px dashed var(--border-subtle)",
            pointerEvents: "none",
            opacity: 0.55,
          }}
        />

        {/* Main Orbit Track Ring */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: `${ORBIT_RADIUS * 2}px`,
            height: `${ORBIT_RADIUS * 2}px`,
            borderRadius: "50%",
            border: "1.5px solid var(--border-subtle)",
            boxShadow: "inset 0 0 24px var(--primary-glow)",
            pointerEvents: "none",
          }}
        />

        {/* Central Wixtory Hub Core */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "116px",
            height: "116px",
            borderRadius: "30px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            boxShadow: "var(--shadow-card)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            padding: "10px",
            textAlign: "center",
            transition: "all 0.3s ease",
          }}
        >
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "14px",
              background: "var(--bg-glass)",
              border: "1px solid var(--border-active)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "6px",
              boxShadow: "0 6px 16px -4px var(--primary-glow)",
            }}
          >
            <Image
              src="/general/icon.png"
              alt={hubStr("alt_wixtory_core")}
              width={32}
              height={32}
              style={{ objectFit: "contain" }}
            />
          </div>
          <span
            style={{
              fontSize: "10.5px",
              fontWeight: 800,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--text-main)",
              lineHeight: 1.15,
            }}
          >
            {tEco("orbit_center_label")}
          </span>
        </div>

        {/* 5 Orbiting App Nodes */}
        {apps.map((app, index) => {
          const angleDeg = rotationAngle + index * (360 / apps.length);
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = Math.cos(angleRad) * ORBIT_RADIUS;
          const y = Math.sin(angleRad) * ORBIT_RADIUS;
          const isActive = activeAppIndex === index;
          const badge = hubStr(app.badgeKey);

          return (
            <Link
              key={app.id}
              href={app.href}
              aria-label={`${app.fullName} — ${badge}`}
              onMouseEnter={() => {
                setActiveAppIndex(index);
                setIsPaused(true);
              }}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => {
                setActiveAppIndex(index);
                setIsPaused(true);
              }}
              onBlur={() => setIsPaused(false)}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${isActive ? 1.1 : 1})`,
                transition:
                  "transform 0.15s ease-out, box-shadow 0.2s ease, border-color 0.2s ease",
                textDecoration: "none",
                zIndex: isActive ? 25 : 15,
                borderRadius: 18,
              }}
            >
              <div
                style={{
                  "--node-accent": app.accent,
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "6px 14px 6px 6px",
                  borderRadius: "18px",
                  background: isActive ? "var(--bg-card)" : "var(--bg-glass)",
                  border: `1.5px solid ${
                    isActive
                      ? "color-mix(in srgb, var(--node-accent) 65%, transparent)"
                      : "var(--border-subtle)"
                  }`,
                  boxShadow: isActive
                    ? "0 14px 32px -8px color-mix(in srgb, var(--node-accent) 42%, transparent), var(--shadow-card)"
                    : "var(--shadow-card)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.22s var(--ease-out-expo)",
                } as React.CSSProperties}
              >
                {/* Real App Logo Icon */}
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    backgroundColor: "var(--bg-card)",
                    border: `1px solid ${
                      isActive
                        ? "color-mix(in srgb, var(--node-accent) 60%, transparent)"
                        : "var(--border-subtle)"
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    position: "relative",
                  }}
                >
                  {"logoDarkUrl" in app && app.logoDarkUrl ? (
                    <>
                      <Image
                        src={app.logoDarkUrl}
                        alt={app.fullName}
                        width={36}
                        height={36}
                        className="theme-logo-light"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      <Image
                        src={app.logoUrl}
                        alt={app.fullName}
                        width={36}
                        height={36}
                        className="theme-logo-dark"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </>
                  ) : (
                    <Image
                      src={app.logoUrl}
                      alt={app.fullName}
                      width={36}
                      height={36}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  )}
                </div>

                {/* App Label */}
                <span
                  style={{
                    fontSize: "13.5px",
                    fontWeight: 700,
                    color: isActive ? "var(--node-accent)" : "var(--text-main)",
                    lineHeight: 1,
                  }}
                >
                  {app.name}
                </span>

                {/* Status Badge */}
                <span
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 800,
                    padding: "3px 7px",
                    borderRadius: "6px",
                    backgroundColor:
                      "color-mix(in srgb, var(--node-accent) 13%, transparent)",
                    color: "var(--node-accent)",
                    border:
                      "1px solid color-mix(in srgb, var(--node-accent) 28%, transparent)",
                    letterSpacing: "0.03em",
                    textTransform: "uppercase",
                  }}
                >
                  {badge}
                </span>
              </div>
            </Link>
          );
        })}

        {/* Active App Callout at Bottom */}
        <div
          style={{
            position: "absolute",
            bottom: "2px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
            textAlign: "center",
            width: "92%",
            maxWidth: "380px",
          }}
        >
          <Link
            href={activeApp.href}
            className="orbit-callout"
            style={{ "--orbit-accent": activeApp.accent } as React.CSSProperties}
          >
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                overflow: "hidden",
                border:
                  "1px solid color-mix(in srgb, var(--orbit-accent) 38%, transparent)",
                flexShrink: 0,
                background: "var(--bg-card)",
                position: "relative",
              }}
            >
              {"logoDarkUrl" in activeApp && activeApp.logoDarkUrl ? (
                <>
                  <Image
                    src={activeApp.logoDarkUrl}
                    alt={activeApp.fullName}
                    width={42}
                    height={42}
                    className="theme-logo-light"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <Image
                    src={activeApp.logoUrl}
                    alt={activeApp.fullName}
                    width={42}
                    height={42}
                    className="theme-logo-dark"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </>
              ) : (
                <Image
                  src={activeApp.logoUrl}
                  alt={activeApp.fullName}
                  width={42}
                  height={42}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
            </div>

            <div style={{ textAlign: "start", minWidth: 0, flex: 1 }}>
              <div className="orbit-callout-title">{activeApp.fullName}</div>
              <div className="orbit-callout-tagline">{activeTagline}</div>
            </div>
            <ArrowRight
              size={16}
              style={{ color: "var(--orbit-accent)", flexShrink: 0 }}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
