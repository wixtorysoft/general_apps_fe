"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MainNavbar } from "@/components/MainNavbar";
import { MainFooter } from "@/components/MainFooter";
import { useTheme } from "@/context/ThemeContext";
import { WixtoryPlayerHeroSection } from "@/components/wixtory-player/HeroSection";
import { WixtoryPlayerPrivacyModal } from "@/components/wixtory-player/PrivacyModal";

const WixtoryPlayerScreenshotsSection = dynamic(
  () =>
    import("@/components/wixtory-player/ScreenshotsSection").then(
      (m) => m.WixtoryPlayerScreenshotsSection
    ),
  { ssr: false }
);

const WixtoryPlayerKeyFeaturesSection = dynamic(
  () =>
    import("@/components/wixtory-player/KeyFeaturesSection").then(
      (m) => m.WixtoryPlayerKeyFeaturesSection
    ),
  { ssr: false }
);

const WixtoryPlayerPillarsSection = dynamic(
  () =>
    import("@/components/wixtory-player/PillarsSection").then(
      (m) => m.WixtoryPlayerPillarsSection
    ),
  { ssr: false }
);

const WixtoryPlayerComparisonSection = dynamic(
  () =>
    import("@/components/wixtory-player/ComparisonSection").then(
      (m) => m.WixtoryPlayerComparisonSection
    ),
  { ssr: false }
);

const WixtoryPlayerPrivacySpotlightSection = dynamic(
  () =>
    import("@/components/wixtory-player/PrivacySpotlightSection").then(
      (m) => m.WixtoryPlayerPrivacySpotlightSection
    ),
  { ssr: false }
);

const WixtoryPlayerFaqSection = dynamic(
  () =>
    import("@/components/wixtory-player/FaqSection").then(
      (m) => m.WixtoryPlayerFaqSection
    ),
  { ssr: false }
);

const WixtoryPlayerContactSection = dynamic(
  () =>
    import("@/components/wixtory-player/ContactSection").then(
      (m) => m.WixtoryPlayerContactSection
    ),
  { ssr: false }
);

export default function WixtoryPlayerPage() {
  const { currentThemeMeta } = useTheme();
  const isDark = currentThemeMeta.isDark;
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-primary)",
        color: "var(--text-main)",
        position: "relative",
        overflowX: "clip",
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      <MainNavbar />

      {/* Ambient Theme-Aware Atmospheric Glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1200px",
          height: "650px",
          background: isDark
            ? "radial-gradient(circle at 50% 25%, rgba(0, 242, 254, 0.16) 0%, rgba(254, 44, 85, 0.12) 42%, transparent 70%)"
            : "radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.14) 0%, rgba(244, 63, 94, 0.08) 45%, transparent 70%)",
          filter: "blur(90px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <main style={{ position: "relative", zIndex: 1 }}>
        <WixtoryPlayerHeroSection />
        <WixtoryPlayerScreenshotsSection />
        <WixtoryPlayerKeyFeaturesSection />
        <WixtoryPlayerPillarsSection />
        <WixtoryPlayerComparisonSection />
        <WixtoryPlayerPrivacySpotlightSection onOpenPrivacy={() => setShowPrivacyModal(true)} />
        <WixtoryPlayerFaqSection />
        <WixtoryPlayerContactSection />
      </main>

      <WixtoryPlayerPrivacyModal open={showPrivacyModal} onClose={() => setShowPrivacyModal(false)} />

      {/* Global CSS for Vinyl Animation */}
      <style jsx global>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>

      <MainFooter />
    </div>
  );
}
