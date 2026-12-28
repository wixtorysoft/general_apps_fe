import { I18nRecord } from "../types";

export type YouTubeKey =
  | "badge"
  | "eyebrow"
  | "title"
  | "desc"
  | "subscribe_badge"
  | "subscribe_btn"
  | "long_label"
  | "shorts_label"
  | "watch_btn"
  | "open_shorts_btn"
  | "channel_title"
  | "channel_desc"
  | "explore_all_btn";

export const youtubeI18n: I18nRecord<YouTubeKey> = {
  badge: {
    tr: "YouTube @Wixtoryy", en: "YouTube @Wixtoryy", it: "YouTube @Wixtoryy", pt: "YouTube @Wixtoryy",
    es: "YouTube @Wixtoryy", fr: "YouTube @Wixtoryy", de: "YouTube @Wixtoryy", ru: "YouTube @Wixtoryy",
    ja: "YouTube @Wixtoryy", zh: "YouTube @Wixtoryy", ar: "YouTube @Wixtoryy"
  },
  eyebrow: {
    tr: "Resmi YouTube Kanalı", en: "Official YouTube Channel", it: "Canale YouTube ufficiale", pt: "Canal oficial do YouTube",
    es: "Canal oficial de YouTube", fr: "Chaîne YouTube officielle", de: "Offizieller YouTube-Kanal", ru: "Официальный YouTube-канал",
    ja: "公式YouTubeチャンネル", zh: "YouTube 官方频道", ar: "قناة يوتيوب الرسمية"
  },
  title: {
    tr: "Wixtory'yi Hareket Halinde İzleyin", en: "Watch Wixtory in Action", it: "Guarda Wixtory in Azione",
    pt: "Assista ao Wixtory em Ação", es: "Mira Wixtory en Acción", fr: "Découvrez Wixtory en Action",
    de: "Erlebe Wixtory in Aktion", ru: "Смотрите Wixtory в действии", ja: "Wixtoryの実際の動きをチェック",
    zh: "观看 Wixtory 实机演示", ar: "شاهد Wixtory أثناء العمل"
  },
  desc: {
    tr: "Ürün tanıtımları, oynanış videoları ve YouTube Shorts içeriklerinin tamamını @Wixtoryy kanalında tek yerde izleyin.",
    en: "Watch every product walkthrough, gameplay video, and YouTube Short in one place on @Wixtoryy.",
    it: "Guarda tutti i walkthrough dei prodotti, i video di gameplay e gli Shorts su @Wixtoryy.",
    pt: "Assista a todas as demonstrações de produtos, vídeos de gameplay e Shorts no canal @Wixtoryy.",
    es: "Mira todos los recorridos de productos, vídeos de gameplay y Shorts en el canal @Wixtoryy.",
    fr: "Retrouvez toutes les démos produits, les vidéos de gameplay et les Shorts sur @Wixtoryy.",
    de: "Alle Produktdurchgänge, Gameplay-Videos und Shorts findest du auf @Wixtoryy.",
    ru: "Все обзоры продуктов, геймплейные видео и Shorts — на канале @Wixtoryy.",
    ja: "製品ウォークスルー、ゲームプレイ動画、YouTube Shortsはすべて @Wixtoryy で。",
    zh: "在 @Wixtoryy 频道一站式观看全部产品演示、实机玩法视频与 YouTube Shorts。",
    ar: "شاهد جميع عروض المنتجات ومقاطع اللعب وYouTube Shorts في مكان واحد على @Wixtoryy."
  },
  subscribe_badge: {
    tr: "ABONE OL", en: "SUBSCRIBE", it: "ISCRIVITI", pt: "INSCREVER-SE",
    es: "SUSCRÍBETE", fr: "S'ABONNER", de: "ABONNIEREN", ru: "ПОДПИСАТЬСЯ",
    ja: "登録", zh: "订阅", ar: "اشترك"
  },
  subscribe_btn: {
    tr: "YouTube'da Abone Ol", en: "Subscribe on YouTube", it: "Iscriviti su YouTube", pt: "Inscrever-se no YouTube",
    es: "Suscribirse en YouTube", fr: "S'abonner sur YouTube", de: "Auf YouTube abonnieren", ru: "Подписаться на YouTube",
    ja: "YouTubeで登録する", zh: "在 YouTube 上订阅", ar: "اشترك على YouTube"
  },
  long_label: {
    tr: "Tam Tanıtım (16:9)", en: "Full Walkthrough (16:9)", it: "Walkthrough completo (16:9)",
    pt: "Demonstração completa (16:9)", es: "Recorrido completo (16:9)", fr: "Démonstration complète (16:9)",
    de: "Kompletter Durchgang (16:9)", ru: "Полный обзор (16:9)", ja: "フルウォークスルー (16:9)",
    zh: "完整演示 (16:9)", ar: "جولة كاملة (16:9)"
  },
  shorts_label: {
    tr: "YouTube Shorts (9:16)", en: "YouTube Shorts (9:16)", it: "YouTube Shorts (9:16)", pt: "YouTube Shorts (9:16)",
    es: "YouTube Shorts (9:16)", fr: "YouTube Shorts (9:16)", de: "YouTube Shorts (9:16)", ru: "YouTube Shorts (9:16)",
    ja: "YouTube Shorts (9:16)", zh: "YouTube Shorts (9:16)", ar: "YouTube Shorts (9:16)"
  },
  watch_btn: {
    tr: "YouTube'da İzle", en: "Watch on YouTube", it: "Guarda su YouTube", pt: "Assistir no YouTube",
    es: "Ver en YouTube", fr: "Regarder sur YouTube", de: "Auf YouTube ansehen", ru: "Смотреть на YouTube",
    ja: "YouTubeで見る", zh: "在 YouTube 上观看", ar: "مشاهدة على YouTube"
  },
  open_shorts_btn: {
    tr: "Shorts'ta Aç", en: "Open in Shorts", it: "Apri in Shorts", pt: "Abrir no Shorts",
    es: "Abrir en Shorts", fr: "Ouvrir dans Shorts", de: "In Shorts öffnen", ru: "Открыть в Shorts",
    ja: "Shortsで開く", zh: "在 Shorts 中打开", ar: "افتح في Shorts"
  },
  channel_title: {
    tr: "Resmi @Wixtoryy Kanalı", en: "Official @Wixtoryy Channel", it: "Canale ufficiale @Wixtoryy",
    pt: "Canal oficial @Wixtoryy", es: "Canal oficial de @Wixtoryy", fr: "Chaîne officielle @Wixtoryy",
    de: "Offizieller @Wixtoryy-Kanal", ru: "Официальный канал @Wixtoryy", ja: "公式 @Wixtoryy チャンネル",
    zh: "@Wixtoryy 官方频道", ar: "قناة @Wixtoryy الرسمية"
  },
  channel_desc: {
    tr: "Ürün tanıtımları, yeni çıkışlar ve güncelleme videoları için @Wixtoryy'i takip edin.",
    en: "Follow @Wixtoryy for product demos, new releases, and update videos.",
    it: "Segui @Wixtoryy per demo di prodotto, nuove uscite e video di aggiornamento.",
    pt: "Siga @Wixtoryy para demos de produtos, novos lançamentos e vídeos de atualização.",
    es: "Sigue a @Wixtoryy para ver demos de productos, nuevos lanzamientos y vídeos de actualizaciones.",
    fr: "Suivez @Wixtoryy pour les démos produits, les nouveautés et les vidéos de mise à jour.",
    de: "Folge @Wixtoryy für Produktdemos, Neuerscheinungen und Update-Videos.",
    ru: "Подписывайтесь на @Wixtoryy: демо продуктов, новые релизы и видео обновлений.",
    ja: "製品デモ、新作、アップデート動画は @Wixtoryy をフォロー。",
    zh: "关注 @Wixtoryy，获取产品演示、新作发布与更新视频。",
    ar: "تابع @Wixtoryy لمشاهدة عروض المنتجات والإصدارات الجديدة وفيديوهات التحديث."
  },
  explore_all_btn: {
    tr: "Tüm Videoları Gör", en: "Explore All Videos", it: "Esplora Tutti i Video", pt: "Explorar Todos os Vídeos",
    es: "Explorar Todos los Vídeos", fr: "Voir Toutes les Vidéos", de: "Alle Videos Entdecken", ru: "Смотреть все видео",
    ja: "すべての動画を見る", zh: "浏览全部视频", ar: "استكشاف جميع الفيديوهات"
  }
};
