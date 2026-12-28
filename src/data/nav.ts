import { longVideos, shortVideos, YOUTUBE_CHANNEL_URL } from "./videos";

export interface NavLinkData {
  i18nKey: string;
  sectionId: string;
  href: string;
}

export const navLinks: NavLinkData[] = [
  { i18nKey: "nav_home", sectionId: "hero", href: "/language-box" },
  { i18nKey: "nav_screenshots", sectionId: "screenshots", href: "/language-box/screenshots" },
  { i18nKey: "nav_videos", sectionId: "videos", href: "/language-box#videos" },
  { i18nKey: "nav_games", sectionId: "games", href: "/language-box/games" },
  { i18nKey: "nav_features", sectionId: "features", href: "/language-box/features" },
  { i18nKey: "nav_advantages", sectionId: "advantages", href: "/language-box/advantages" },
  { i18nKey: "nav_faq", sectionId: "faq", href: "/language-box/faq" },
  { i18nKey: "nav_contact", sectionId: "contact", href: "/language-box#contact" },
  { i18nKey: "nav_privacy", sectionId: "", href: "/language-box/privacy-policy" },
];

export const LOGO_URL = "/language-box-logo.png";

export const APP_STORE_URL = "https://apps.apple.com/tr/app/wixtory-language-box/id6761607811";
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.wixbook.language_box";

// YouTube channel and legacy single-video constants are derived from the
// canonical catalog in ./videos.ts so URLs and IDs never drift apart.
export { YOUTUBE_CHANNEL_URL };

const promoVideo = longVideos[0];
const firstShort = shortVideos[0];
const secondShort = shortVideos[1];

export const YOUTUBE_PROMO_URL = promoVideo?.url || YOUTUBE_CHANNEL_URL;
export const YOUTUBE_SHORTS_URL = firstShort?.url || YOUTUBE_CHANNEL_URL;
export const YOUTUBE_SHORTS_2_URL = secondShort?.url || YOUTUBE_SHORTS_URL;
export const YOUTUBE_PROMO_ID = promoVideo?.youtubeId || "";
export const YOUTUBE_SHORTS_ID = firstShort?.youtubeId || "";
export const YOUTUBE_SHORTS_2_ID = secondShort?.youtubeId || "";
