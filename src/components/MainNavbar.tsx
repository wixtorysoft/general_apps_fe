"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Layers,
  MessageSquare,
  PlaySquare,
  Target,
  Code,
  Shield,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeLogo } from "@/components/ThemeLogo";
import { useLanguage } from "@/context/LanguageContext";
import { resolveI18n } from "@/i18n";
import { YOUTUBE_CHANNEL_URL } from "@/data/videos";

function YoutubeIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const PROJECT_LINKS = [
  {
    id: "language-box",
    title: "Wixtory Language Box",
    desc: {
      tr: "8 İnteraktif oyunla dil öğrenme platformu",
      en: "Learn languages through 8 interactive games",
      de: "Sprachen lernen mit 8 interaktiven Spielen",
      it: "Impara le lingue con 8 giochi interattivi",
      es: "Aprende idiomas con 8 juegos interactivos",
      fr: "Apprenez des langues avec 8 jeux interactifs",
      ru: "Изучение языков через 8 интерактивных игр",
      zh: "通过 8 款益智互动游戏趣味学语言",
      ja: "8つのゲームで楽しく学べる語学プラットフォーム",
      ar: "تعلم اللغات عبر 8 ألعاب تفاعلية مسلية",
      pt: "Aprenda idiomas com 8 jogos interativos",
    },
    href: "/language-box",
    logoUrl: "/apps/language-box-icon.png",
    accent: "var(--accent-emerald)",
    badgeKey: "status_live",
  },
  {
    id: "domain-track",
    title: "Wixtory: Domain Track",
    desc: {
      tr: "Alan adı, SSL ve DNS anlık takip asistanı",
      en: "Real-time domain, SSL & DNS monitoring",
      de: "Echtzeit-Überwachung für Domain, SSL und DNS",
      it: "Monitoraggio domini, SSL e DNS in tempo reale",
      es: "Monitoreo en tiempo real de dominios, SSL y DNS",
      fr: "Surveillance en temps réel de domaines, SSL et DNS",
      ru: "Мониторинг доменов, сертификатов SSL и DNS",
      zh: "域名注册、SSL 证书与 DNS 实时监测助手",
      ja: "ドメイン・SSL・DNSリアルタイム監視アシスタント",
      ar: "مراقبة النطاقات وشهادات SSL وDNS في الوقت الفعلي",
      pt: "Monitoramento em tempo real de domínios, SSL e DNS",
    },
    href: "/domain-track",
    logoUrl: "/domain-track/logo.png",
    logoDarkUrl: "/domain-track/logo-dark.png",
    accent: "var(--accent-sky)",
    badgeKey: "status_new",
  },
  {
    id: "astrovibe",
    title: "AstroVibe",
    desc: {
      tr: "Kozmik astroloji, tarot ve tırnak stil rehberi",
      en: "Cosmic astrology, tarot & nail art guide",
      de: "Kosmische Astrologie, Tarot & Nagel-Design",
      it: "Astrologia cosmica, tarocchi e nail art",
      es: "Astrología cósmica, tarot y diseño de uñas",
      fr: "Astrologie cosmique, tarot et nail art",
      ru: "Астрология, расклады таро и дизайн ногтей",
      zh: "宇宙星座占星、塔罗牌与美甲美学灵感",
      ja: "占星術・タロット・ネイルアートスタイルガイド",
      ar: "علم الفلك الكوني والتاروت وأفكار فنون الأظافر",
      pt: "Astrologia cósmica, tarô e guia de nail art",
    },
    href: "/astrovibe",
    logoUrl: "/apps/astrovibe-icon.png",
    accent: "var(--accent-violet)",
    badgeKey: "status_soon",
  },
  {
    id: "excuse",
    title: "Wixtory Excuse AI",
    desc: {
      tr: "Zeki bahanematik ve yapay zeka kurtarıcısı",
      en: "Smart excuse generator & AI lifesaver",
      de: "Intelligenter Ausreden-Generator & KI-Helfer",
      it: "Generatore di scuse intelligenti & assistente AI",
      es: "Generador de excusas inteligentes y salvavidas IA",
      fr: "Générateur d'excuses intelligent & IA",
      ru: "Умный генератор отговорок и ИИ-помощник",
      zh: "高情商创意借口生成与社交解围助手",
      ja: "スマート言い訳ジェネレーター＆AIアシスタント",
      ar: "مولد الأعذار الذكي ومساعد الذكاء الاصطناعي",
      pt: "Gerador inteligente de desculpas e salva-vidas IA",
    },
    href: "/excuse",
    logoUrl: "/apps/excuse-icon.png",
    accent: "var(--accent-amber)",
    badgeKey: "status_soon",
  },
  {
    id: "player",
    title: "Wixtory Player",
    desc: {
      tr: "Yerel MP3/MP4 sonsuz dikey akış oynatıcı",
      en: "Local MP3/MP4 infinite vertical reel flow",
      de: "Lokaler MP3/MP4 vertikaler Reel-Player",
      it: "Player locale MP3/MP4 a scorrimento verticale",
      es: "Reproductor local de MP3/MP4 en flujo vertical",
      fr: "Lecteur local MP3/MP4 en défilement vertical",
      ru: "Локальный вертикальный медиаплеер MP3/MP4",
      zh: "本地 MP3 音频与 MP4 视频竖屏流播放器",
      ja: "ローカルMP3/MP4縦型リールメディアプレーヤー",
      ar: "مشغل وسائط MP3 وMP4 محلي بتمرير عمودي لا نهائي",
      pt: "Reprodutor local de MP3/MP4 em fluxo vertical",
    },
    href: "/player",
    logoUrl: "/apps/wixtory-player-icon.png",
    accent: "var(--accent-cyan)",
    badgeKey: "status_native",
  },
] as const;

const playerProject = PROJECT_LINKS.find((project) => project.id === "player") ?? PROJECT_LINKS[0];

export function MainNavbar() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navStr = (key: string) => resolveI18n("navigation", key, language);
  const hubStr = (key: string) => resolveI18n("hub", key, language);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProjectsDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProjectsDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProjectsDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setProjectsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setProjectsDropdownOpen(false);
    }, 200);
  };

  const getDesc = (d: Record<string, string>) => d[language] || d.en || d.tr || "";

  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isRouteActive = (route: string) =>
    normalizedPath === route || normalizedPath.startsWith(`${route}/`);

  const isHome = normalizedPath === "/";
  const isProjectsPage = isRouteActive("/apps") || isRouteActive("/games");
  const isProjectsActive =
    isProjectsPage ||
    isRouteActive("/language-box") ||
    isRouteActive("/domain-track") ||
    isRouteActive("/astrovibe") ||
    isRouteActive("/excuse") ||
    isRouteActive("/player") ||
    isRouteActive("/wixtory-player") ||
    isRouteActive("/reel-flow");
  const isVision = isRouteActive("/vision-mission");
  const isDeveloper = isRouteActive("/developer");
  const isPrivacy = isRouteActive("/privacy-policy");
  const isContact = isRouteActive("/contact") || isRouteActive("/iletisim");

  return (
    <header className="hub-site-header">
      <div className="container hub-nav-bar">
        {/* Brand */}
        {pathname.startsWith("/wixtory-player") ? (
          <Link href="/wixtory-player" className="hub-brand-link" title={playerProject.title}>
            <Image
              src={playerProject.logoUrl}
              alt={playerProject.title}
              width={38}
              height={38}
              style={{ borderRadius: 10, objectFit: "cover" }}
            />
            <span style={{ fontSize: 16, fontWeight: 800, color: "var(--text-main)", letterSpacing: "-0.01em" }}>
              {playerProject.title}
            </span>
          </Link>
        ) : (
          <Link href="/" className="hub-brand-link" aria-label="Wixtory">
            <ThemeLogo height={34} />
          </Link>
        )}

        {/* Desktop navigation */}
        <nav className="hub-desktop-nav" aria-label={navStr("menu_pages")} style={{ gap: 6 }}>
          <Link
            href="/"
            className={`hub-nav-pill${isHome ? " hub-nav-pill-active" : ""}`}
            aria-current={isHome ? "page" : undefined}
          >
            <span>{navStr("home")}</span>
          </Link>

          {/* Projects dropdown */}
          <div
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ position: "relative" }}
          >
            <button
              type="button"
              onClick={() => setProjectsDropdownOpen((open) => !open)}
              className={`hub-nav-pill${projectsDropdownOpen || isProjectsActive ? " hub-nav-pill-active" : ""}`}
              aria-expanded={projectsDropdownOpen}
              aria-haspopup="true"
              aria-current={isProjectsPage ? "page" : undefined}
              style={{ cursor: "pointer" }}
            >
              <span>{navStr("projects")}</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                style={{
                  transform: projectsDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>

            {projectsDropdownOpen && (
              <div className="hub-dropdown">
                <div className="hub-dropdown-head">
                  <span className="hub-dropdown-title">
                    <Layers size={15} aria-hidden="true" />
                    <span>{navStr("all_projects")}</span>
                  </span>
                  <span className="hub-dropdown-sub">{navStr("projects_desc")}</span>
                </div>

                <div className="hub-dropdown-grid">
                  {PROJECT_LINKS.map((project, idx) => {
                    const isLastOdd = idx === PROJECT_LINKS.length - 1 && PROJECT_LINKS.length % 2 === 1;
                    return (
                      <Link
                        key={project.id}
                        href={project.href}
                        onClick={() => setProjectsDropdownOpen(false)}
                        className="hub-menu-item"
                        style={isLastOdd ? { gridColumn: "1 / -1" } : undefined}
                      >
                        <span className="hub-menu-logo">
                          {"logoDarkUrl" in project && project.logoDarkUrl ? (
                            <>
                              <Image
                                src={project.logoDarkUrl}
                                alt={project.title}
                                width={40}
                                height={40}
                                className="theme-logo-light"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                              />
                              <Image
                                src={project.logoUrl}
                                alt={project.title}
                                width={40}
                                height={40}
                                className="theme-logo-dark"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                              />
                            </>
                          ) : (
                            <Image
                              src={project.logoUrl}
                              alt={project.title}
                              width={40}
                              height={40}
                              style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                          )}
                        </span>
                        <span style={{ minWidth: 0, flex: 1 }}>
                          <span className="hub-menu-name">
                            <span>{project.title}</span>
                            <span
                              className="hub-status"
                              style={{ color: project.accent, padding: "2px 7px", fontSize: 10 }}
                            >
                              {hubStr(project.badgeKey)}
                            </span>
                          </span>
                          <span className="hub-menu-desc" style={{ display: "block" }}>
                            {getDesc(project.desc as unknown as Record<string, string>)}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>

                <div className="hub-dropdown-foot">
                  <Link
                    href="/apps"
                    onClick={() => setProjectsDropdownOpen(false)}
                    className="hub-dropdown-link"
                  >
                    <span>{navStr("view_all_projects")}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/vision-mission"
            className={`hub-nav-pill${isVision ? " hub-nav-pill-active" : ""}`}
            aria-current={isVision ? "page" : undefined}
          >
            <Target size={14} aria-hidden="true" />
            <span>{navStr("vision")}</span>
          </Link>

          <Link
            href="/developer"
            className={`hub-nav-pill${isDeveloper ? " hub-nav-pill-active" : ""}`}
            aria-current={isDeveloper ? "page" : undefined}
          >
            <Code size={14} aria-hidden="true" />
            <span>{navStr("developer")}</span>
          </Link>

          <Link
            href="/privacy-policy"
            className={`hub-nav-pill${isPrivacy ? " hub-nav-pill-active" : ""}`}
            aria-current={isPrivacy ? "page" : undefined}
          >
            <Shield size={14} aria-hidden="true" />
            <span>{navStr("privacy")}</span>
          </Link>

          <Link
            href="/contact"
            className={`hub-nav-cta${isContact ? " hub-nav-pill-active" : ""}`}
            aria-current={isContact ? "page" : undefined}
          >
            <span>{navStr("contact")}</span>
          </Link>
        </nav>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={navStr("youtube_channel")}
            title={navStr("youtube_channel")}
            className="hub-desktop-nav hub-icon-btn hub-icon-btn-youtube"
            style={{ display: "inline-flex" }}
          >
            <YoutubeIcon size={18} />
          </a>
          <LanguageToggle />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={hubStr("nav_toggle")}
            aria-expanded={mobileMenuOpen}
            aria-controls="hub-mobile-navigation"
            className="hub-mobile-toggle hub-icon-btn"
            style={{ width: 42, height: 42 }}
          >
            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div id="hub-mobile-navigation" className="hub-mobile-drawer">
          <div>
            <div className="hub-drawer-label">{navStr("menu_pages")}</div>
            <div className="hub-drawer-stack">
              <Link
                href="/"
                className="hub-drawer-link"
                aria-current={isHome ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{navStr("home")}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileProjectsOpen((open) => !open)}
                  aria-expanded={mobileProjectsOpen}
                  aria-current={isProjectsActive ? "page" : undefined}
                  className="hub-drawer-link"
                  style={{ width: "100%", cursor: "pointer" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Layers size={18} aria-hidden="true" />
                    <span>{navStr("projects")}</span>
                  </span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    style={{
                      transform: mobileProjectsOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </button>

                {mobileProjectsOpen && (
                  <div className="hub-drawer-sub">
                    {PROJECT_LINKS.map((project) => (
                      <Link
                        key={project.id}
                        href={project.href}
                        className="hub-drawer-sublink"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span className="hub-drawer-sublink-main">
                          <span className="hub-drawer-sublink-logo">
                            {"logoDarkUrl" in project && project.logoDarkUrl ? (
                              <>
                                <Image
                                  src={project.logoDarkUrl}
                                  alt={project.title}
                                  width={26}
                                  height={26}
                                  className="theme-logo-light"
                                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                                <Image
                                  src={project.logoUrl}
                                  alt={project.title}
                                  width={26}
                                  height={26}
                                  className="theme-logo-dark"
                                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                              </>
                            ) : (
                              <Image
                                src={project.logoUrl}
                                alt={project.title}
                                width={26}
                                height={26}
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                              />
                            )}
                          </span>
                          <span>{project.title}</span>
                        </span>
                        <span className="hub-status" style={{ color: project.accent }}>
                          {hubStr(project.badgeKey)}
                        </span>
                      </Link>
                    ))}
                    <Link
                      href="/apps"
                      className="hub-drawer-sublink"
                      style={{ color: "var(--primary)", fontWeight: 700 }}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span>{navStr("view_all_projects")}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/vision-mission"
                className="hub-drawer-link"
                aria-current={isVision ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <Target size={18} aria-hidden="true" />
                  <span>{navStr("vision")}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>

              <Link
                href="/developer"
                className="hub-drawer-link"
                aria-current={isDeveloper ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <Code size={18} aria-hidden="true" />
                  <span>{navStr("developer")}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>

              <Link
                href="/privacy-policy"
                className="hub-drawer-link"
                aria-current={isPrivacy ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <Shield size={18} aria-hidden="true" />
                  <span>{navStr("privacy")}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>

              <Link
                href="/language-box#videos"
                className="hub-drawer-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <PlaySquare size={18} aria-hidden="true" />
                  <span>{navStr("videos")}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="hub-drawer-link hub-drawer-link-accent"
                aria-current={isContact ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <MessageSquare size={18} aria-hidden="true" />
                  <span>{navStr("contact")}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hub-drawer-link hub-drawer-link-youtube"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <YoutubeIcon size={18} />
                  <span>{navStr("youtube_channel")}</span>
                </span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
