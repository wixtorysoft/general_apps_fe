export type WixtoryPlayerScreenCategory = "feed" | "playlists" | "settings";

export interface WixtoryPlayerScreen {
  id: string;
  src: string;
  category: WixtoryPlayerScreenCategory;
  titleKey: string;
  descKey: string;
}

export const WIXTORY_PLAYER_SCREENS: WixtoryPlayerScreen[] = [
  {
    id: "video-reel",
    src: "/wixtory-player/main-play-song-screen.jpeg",
    category: "feed",
    titleKey: "screen_reel_title",
    descKey: "screen_reel_desc",
  },
  {
    id: "empty-feed",
    src: "/wixtory-player/main-screen-empty.png",
    category: "feed",
    titleKey: "screen_empty_title",
    descKey: "screen_empty_desc",
  },
  {
    id: "volume-hud",
    src: "/wixtory-player/volume-setting-dialog.jpeg",
    category: "feed",
    titleKey: "screen_volume_title",
    descKey: "screen_volume_desc",
  },
  {
    id: "media-details",
    src: "/wixtory-player/media-detail-dialog.jpeg",
    category: "feed",
    titleKey: "screen_details_title",
    descKey: "screen_details_desc",
  },
  {
    id: "my-playlists",
    src: "/wixtory-player/my-playlist-dialog.jpeg",
    category: "playlists",
    titleKey: "screen_playlists_title",
    descKey: "screen_playlists_desc",
  },
  {
    id: "create-playlist",
    src: "/wixtory-player/create-song-list-screen.png",
    category: "playlists",
    titleKey: "screen_create_title",
    descKey: "screen_create_desc",
  },
  {
    id: "media-feed-list",
    src: "/wixtory-player/media-feed-list-dialog.jpeg",
    category: "playlists",
    titleKey: "screen_feedlist_title",
    descKey: "screen_feedlist_desc",
  },
  {
    id: "language-settings",
    src: "/wixtory-player/setting-screen1.png",
    category: "settings",
    titleKey: "screen_language_title",
    descKey: "screen_language_desc",
  },
  {
    id: "storage-settings",
    src: "/wixtory-player/setting-screen2.png",
    category: "settings",
    titleKey: "screen_storage_title",
    descKey: "screen_storage_desc",
  },
];
