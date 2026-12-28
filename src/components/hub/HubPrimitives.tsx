"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Shared hub UI primitives for the non-project Wixtory portal pages.
 * All colors resolve through dual-theme CSS custom properties so light and
 * dark themes keep identical contrast and hierarchy.
 */

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ACCENTS = {
  emerald: "var(--accent-emerald)",
  sky: "var(--accent-sky)",
  violet: "var(--accent-violet)",
  amber: "var(--accent-amber)",
  rose: "var(--accent-rose)",
  cyan: "var(--accent-cyan)",
  primary: "var(--primary)",
  secondary: "var(--secondary)",
} as const;

export type AccentKey = keyof typeof ACCENTS;

export const accent = (key: AccentKey): string => ACCENTS[key];

export function appAccentStyle(accentColor: string): React.CSSProperties {
  return { "--app-accent": accentColor } as React.CSSProperties;
}

/** Converts absolute or relative hub URLs into a clean window-bar address. */
export function urlHost(href: string): string {
  if (/^https?:\/\//i.test(href)) {
    try {
      return new URL(href).hostname.replace(/^www\./, "");
    } catch {
      return href;
    }
  }
  const clean = href.startsWith("/") ? href : `/${href}`;
  return `wixtory.com${clean === "/" ? "" : clean}`;
}

export interface RevealOptions {
  distance?: number;
  side?: "left" | "right";
  delay?: number;
  duration?: number;
}

/** Alternating left/right scroll-triggered reveal. */
export function sideReveal(index = 0, opts: RevealOptions = {}) {
  const { distance = 36, side, delay, duration = 0.55 } = opts;
  const fromLeft = side ? side === "left" : index % 2 === 0;
  return {
    initial: { opacity: 0, x: fromLeft ? -distance : distance },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, margin: "-70px" },
    transition: {
      duration,
      ease: EASE_OUT_EXPO,
      delay: delay ?? Math.min(index, 4) * 0.06,
    },
  };
}

/** Vertical fade-only reveal for headings and wrappers. */
export function fadeUp(index = 0, opts: { distance?: number; delay?: number; duration?: number } = {}) {
  const { distance = 18, delay, duration = 0.5 } = opts;
  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-70px" },
    transition: {
      duration,
      ease: EASE_OUT_EXPO,
      delay: delay ?? Math.min(index, 4) * 0.06,
    },
  };
}

export function Reveal({
  children,
  index = 0,
  side,
  distance,
  delay,
  duration,
  className,
  style,
}: {
  children: React.ReactNode;
  index?: number;
  side?: "left" | "right";
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      {...sideReveal(index, { distance, side, delay, duration })}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({
  children,
  index = 0,
  distance,
  delay,
  duration,
  className,
  style,
}: {
  children: React.ReactNode;
  index?: number;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      {...fadeUp(index, { distance, delay, duration })}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function WindowHeader({
  title,
  url,
  accentColor = "var(--primary)",
  badge,
  badgeColor,
  right,
  compact = false,
}: {
  title: string;
  url?: string;
  accentColor?: string;
  badge?: string;
  badgeColor?: string;
  right?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className="hub-window-bar"
      style={compact ? { minHeight: 38, padding: "8px 14px" } : undefined}
    >
      <span className="hub-traffic" aria-hidden="true">
        <span className="hub-dot hub-dot-red" />
        <span className="hub-dot hub-dot-yellow" />
        <span className="hub-dot hub-dot-green" />
      </span>
      {url ? (
        <span className="hub-url">
          <span className="hub-url-dot" style={{ background: accentColor }} aria-hidden="true" />
          <span className="hub-url-text">{urlHost(url)}</span>
        </span>
      ) : (
        <span className="hub-window-title">{title}</span>
      )}
      {badge ? (
        <span
          className="hub-chip"
          style={badgeColor ? { color: badgeColor } : undefined}
        >
          {badge}
        </span>
      ) : null}
      {right}
    </div>
  );
}

export function WindowShell({
  title,
  url,
  accentColor,
  badge,
  badgeColor,
  right,
  compact,
  className,
  style,
  bodyClassName,
  bodyStyle,
  children,
}: {
  title: string;
  url?: string;
  accentColor?: string;
  badge?: string;
  badgeColor?: string;
  right?: React.ReactNode;
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
  bodyClassName?: string;
  bodyStyle?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div className={`hub-window${className ? ` ${className}` : ""}`} style={style}>
      <WindowHeader
        title={title}
        url={url}
        accentColor={accentColor}
        badge={badge}
        badgeColor={badgeColor}
        right={right}
        compact={compact}
      />
      <div
        className={bodyClassName ? `hub-window-body ${bodyClassName}` : "hub-window-body"}
        style={bodyStyle}
      >
        {children}
      </div>
    </div>
  );
}

export function SectionHeading({
  kicker,
  kickerIcon,
  title,
  subtitle,
  align = "center",
  action,
}: {
  kicker?: React.ReactNode;
  kickerIcon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "start";
  action?: React.ReactNode;
}) {
  return (
    <FadeIn className={`hub-section-head${align === "start" ? " hub-align-start" : ""}`}>
      {kicker ? (
        <span className="pill-badge hub-eyebrow">
          {kickerIcon}
          <span>{kicker}</span>
        </span>
      ) : null}
      <h2 className="hub-section-title">{title}</h2>
      {subtitle ? <p className="hub-section-sub">{subtitle}</p> : null}
      {action ? <div style={{ marginTop: 6 }}>{action}</div> : null}
    </FadeIn>
  );
}

export function PageHero({
  badge,
  icon,
  title,
  subtitle,
  actions,
  children,
}: {
  badge?: React.ReactNode;
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="hub-page-hero">
      <div className="hub-ambient" aria-hidden="true">
        <span className="hub-orb hub-orb-1" />
        <span className="hub-orb hub-orb-2" />
      </div>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          {...fadeUp(0)}
          style={{ maxWidth: 840, marginInline: "auto", textAlign: "center" }}
        >
          {badge ? (
            <span className="pill-badge hub-eyebrow" style={{ marginBottom: 18 }}>
              {icon}
              <span>{badge}</span>
            </span>
          ) : null}
          <h1 className="hub-page-title">{title}</h1>
          {subtitle ? (
            <p className="hub-lead" style={{ marginInline: "auto" }}>
              {subtitle}
            </p>
          ) : null}
          {actions ? (
            <div className="hub-hero-actions" style={{ justifyContent: "center" }}>
              {actions}
            </div>
          ) : null}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
