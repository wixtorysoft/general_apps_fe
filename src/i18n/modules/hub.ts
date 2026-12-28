import { I18nRecord } from "../types";

export type HubKey =
  | "studio_badge"
  | "status_live"
  | "status_new"
  | "status_soon"
  | "status_native"
  | "nav_toggle"
  | "hero_q1"
  | "hero_q2"
  | "hero_q3"
  | "version_soon"
  | "metric_privacy_value"
  | "metric_fps_value"
  | "alt_lang_box"
  | "alt_domain_track"
  | "alt_astrovibe"
  | "alt_excuse"
  | "alt_player"
  | "alt_palette"
  | "alt_studio_life"
  | "map_zoom_in"
  | "map_zoom_out"
  | "explore_app_hub"
  | "back_home"
  | "aria_app_store"
  | "aria_google_play"
  | "alt_wixtory_core"
  | "apps_badge"
  | "metric_native_value";

export const hubI18n: I18nRecord<HubKey> = {
  studio_badge: {
    tr: "Wixtory Uygulama & Yazılım Stüdyosu", en: "Wixtory Apps & Software Studio",
    it: "Wixtory Studio App & Software", pt: "Wixtory Studio de Apps & Software",
    es: "Wixtory Estudio de Apps & Software", fr: "Wixtory Studio Apps & Logiciels",
    de: "Wixtory Apps & Software Studio", ru: "Wixtory Студия Приложений и Софта",
    ja: "Wixtory アプリ＆ソフトウェアスタジオ", zh: "Wixtory 应用与软件工作室",
    ar: "استوديو Wixtory للتطبيقات والبرمجيات",
  },
  status_live: {
    tr: "YAYINDA", en: "LIVE", it: "ATTIVA", pt: "ATIVO",
    es: "ACTIVA", fr: "EN LIGNE", de: "LIVE", ru: "В ЭФИРЕ",
    ja: "公開中", zh: "已上线", ar: "متاح",
  },
  status_new: {
    tr: "YENİ", en: "NEW", it: "NUOVO", pt: "NOVO",
    es: "NUEVO", fr: "NOUVEAU", de: "NEU", ru: "НОВОЕ",
    ja: "新着", zh: "新品", ar: "جديد",
  },
  status_soon: {
    tr: "YAKINDA", en: "SOON", it: "PRESTO", pt: "EM BREVE",
    es: "PRONTO", fr: "BIENTÔT", de: "BALD", ru: "СКОРО",
    ja: "近日公開", zh: "即将上线", ar: "قريباً",
  },
  status_native: {
    tr: "YEREL", en: "NATIVE", it: "NATIVO", pt: "NATIVO",
    es: "NATIVO", fr: "NATIF", de: "NATIV", ru: "ЛОКАЛЬНО",
    ja: "ネイティブ", zh: "本地原生", ar: "محلي",
  },
  nav_toggle: {
    tr: "Gezinme Menüsünü Aç/Kapat", en: "Toggle Navigation Menu",
    it: "Apri/Chiudi Menu di Navigazione", pt: "Abrir/Fechar Menu de Navegação",
    es: "Abrir/Cerrar Menú de Navegación", fr: "Ouvrir/Fermer le Menu de Navigation",
    de: "Navigationsmenü Umschalten", ru: "Открыть/Закрыть Меню Навигации",
    ja: "ナビゲーションメニューを切り替え", zh: "展开或收起导航菜单",
    ar: "فتح أو إغلاق قائمة التنقل",
  },
  hero_q1: {
    tr: "5 Amiral Ürün", en: "5 Flagship Products", it: "5 Prodotti di Punta",
    pt: "5 Produtos Principais", es: "5 Productos Principales", fr: "5 Produits Phares",
    de: "5 Flaggschiff-Produkte", ru: "5 Флагманских Продуктов",
    ja: "5つのフラッグシップ製品", zh: "5 款旗舰产品", ar: "5 منتجات رائدة",
  },
  hero_q2: {
    tr: "11 Dil Desteği", en: "11 Languages Supported", it: "Supporto 11 Lingue",
    pt: "Suporte a 11 Idiomas", es: "Soporte para 11 Idiomas", fr: "11 Langues Prises en Charge",
    de: "Unterstützung für 11 Sprachen", ru: "Поддержка 11 Языков",
    ja: "11言語対応", zh: "支持 11 种语言", ar: "دعم 11 لغة",
  },
  hero_q3: {
    tr: "%100 Cihaz İçi Gizlilik", en: "100% On-Device Privacy", it: "Privacy 100% Locale",
    pt: "Privacidade 100% no Dispositivo", es: "Privacidad 100% en el Dispositivo",
    fr: "Confidentialité 100% Locale", de: "100% Datenschutz auf dem Gerät",
    ru: "100% Приватность на Устройстве", ja: "100%端末内プライバシー",
    zh: "100% 设备端隐私", ar: "خصوصية محلية بنسبة 100%",
  },
  version_soon: {
    tr: "v1.0.0 (Yakında)", en: "v1.0.0 (Coming Soon)", it: "v1.0.0 (In Arrivo)",
    pt: "v1.0.0 (Em Breve)", es: "v1.0.0 (Próximamente)", fr: "v1.0.0 (Bientôt)",
    de: "v1.0.0 (Demnächst)", ru: "v1.0.0 (Скоро)", ja: "v1.0.0（近日公開）",
    zh: "v1.0.0（即将上线）", ar: "v1.0.0 (قريباً)",
  },
  metric_privacy_value: {
    tr: "%100", en: "100%", it: "100%", pt: "100%", es: "100%",
    fr: "100%", de: "100%", ru: "100%", ja: "100%", zh: "100%", ar: "100%",
  },
  metric_fps_value: {
    tr: "60 - 120 FPS", en: "60 - 120 FPS", it: "60 - 120 FPS", pt: "60 - 120 FPS",
    es: "60 - 120 FPS", fr: "60 - 120 FPS", de: "60 - 120 FPS", ru: "60 - 120 FPS",
    ja: "60 - 120 FPS", zh: "60 - 120 FPS", ar: "60 - 120 FPS",
  },
  alt_lang_box: {
    tr: "Wixtory Language Box Uygulama Simgesi", en: "Wixtory Language Box App Icon",
    it: "Icona App Wixtory Language Box", pt: "Ícone do App Wixtory Language Box",
    es: "Icono de la App Wixtory Language Box", fr: "Icône de l'App Wixtory Language Box",
    de: "Wixtory Language Box App-Symbol", ru: "Значок приложения Wixtory Language Box",
    ja: "Wixtory Language Box アプリアイコン", zh: "Wixtory Language Box 应用图标",
    ar: "أيقونة تطبيق Wixtory Language Box",
  },
  alt_domain_track: {
    tr: "Wixtory Domain Track Uygulama Simgesi", en: "Wixtory Domain Track App Icon",
    it: "Icona App Wixtory Domain Track", pt: "Ícone do App Wixtory Domain Track",
    es: "Icono de la App Wixtory Domain Track", fr: "Icône de l'App Wixtory Domain Track",
    de: "Wixtory Domain Track App-Symbol", ru: "Значок приложения Wixtory Domain Track",
    ja: "Wixtory Domain Track アプリアイコン", zh: "Wixtory Domain Track 应用图标",
    ar: "أيقونة تطبيق Wixtory Domain Track",
  },
  alt_astrovibe: {
    tr: "AstroVibe Uygulama Simgesi", en: "AstroVibe App Icon",
    it: "Icona App AstroVibe", pt: "Ícone do App AstroVibe",
    es: "Icono de la App AstroVibe", fr: "Icône de l'App AstroVibe",
    de: "AstroVibe App-Symbol", ru: "Значок приложения AstroVibe",
    ja: "AstroVibe アプリアイコン", zh: "AstroVibe 应用图标", ar: "أيقونة تطبيق AstroVibe",
  },
  alt_excuse: {
    tr: "Excuse AI Uygulama Simgesi", en: "Excuse AI App Icon",
    it: "Icona App Excuse AI", pt: "Ícone do App Excuse AI",
    es: "Icono de la App Excuse AI", fr: "Icône de l'App Excuse AI",
    de: "Excuse AI App-Symbol", ru: "Значок приложения Excuse AI",
    ja: "Excuse AI アプリアイコン", zh: "Excuse AI 应用图标", ar: "أيقونة تطبيق Excuse AI",
  },
  alt_player: {
    tr: "Wixtory Player Uygulama Simgesi", en: "Wixtory Player App Icon",
    it: "Icona App Wixtory Player", pt: "Ícone do App Wixtory Player",
    es: "Icono de la App Wixtory Player", fr: "Icône de l'App Wixtory Player",
    de: "Wixtory Player App-Symbol", ru: "Значок приложения Wixtory Player",
    ja: "Wixtory Player アプリアイコン", zh: "Wixtory Player 应用图标",
    ar: "أيقونة تطبيق Wixtory Player",
  },
  alt_palette: {
    tr: "Wixtory Uygulama Simgeleri Paleti", en: "Wixtory App Icon Palette",
    it: "Palette di Icone App Wixtory", pt: "Paleta de Ícones dos Apps Wixtory",
    es: "Paleta de Iconos de Apps Wixtory", fr: "Palette d'Icônes des Apps Wixtory",
    de: "Wixtory App-Symbolpalette", ru: "Палитра значков приложений Wixtory",
    ja: "Wixtory アプリアイコンのパレット", zh: "Wixtory 应用图标展示",
    ar: "لوحة أيقونات تطبيقات Wixtory",
  },
  alt_studio_life: {
    tr: "Wixtory Apps Ekip Stüdyo Yaşamı", en: "Life at Wixtory Apps Team",
    it: "Vita del Team Wixtory Apps", pt: "Vida da Equipe Wixtory Apps",
    es: "Vida del Equipo de Wixtory Apps", fr: "Vie de l'Équipe Wixtory Apps",
    de: "Teamleben bei Wixtory Apps", ru: "Жизнь команды Wixtory Apps",
    ja: "Wixtory Appsチームの日常", zh: "Wixtory Apps 团队工作生活",
    ar: "الحياة في فريق Wixtory Apps",
  },
  map_zoom_in: {
    tr: "Yakınlaştır", en: "Zoom In", it: "Ingrandisci", pt: "Ampliar",
    es: "Acercar", fr: "Zoom Avant", de: "Vergrößern", ru: "Приблизить",
    ja: "拡大", zh: "放大", ar: "تكبير",
  },
  map_zoom_out: {
    tr: "Uzaklaştır", en: "Zoom Out", it: "Riduci", pt: "Diminuir",
    es: "Alejar", fr: "Zoom Arrière", de: "Verkleinern", ru: "Отдалить",
    ja: "縮小", zh: "缩小", ar: "تصغير",
  },
  explore_app_hub: {
    tr: "Uygulama Merkezini Keşfet", en: "Explore App Hub", it: "Esplora Hub App",
    pt: "Explorar Hub de Apps", es: "Explorar Centro de Apps",
    fr: "Explorer le Hub des Apps", de: "App-Hub Erkunden",
    ru: "Перейти к Приложению", ja: "アプリハブを見る", zh: "查看应用详情",
    ar: "استعراض تفاصيل التطبيق",
  },
  back_home: {
    tr: "Ana Sayfaya Dön", en: "Back to Home", it: "Torna alla Home",
    pt: "Voltar ao Início", es: "Volver al Inicio", fr: "Retour à l'Accueil",
    de: "Zurück zur Startseite", ru: "На Главную", ja: "ホームに戻る",
    zh: "返回首页", ar: "العودة إلى الرئيسية",
  },
  aria_app_store: {
    tr: "App Store'dan İndirin", en: "Download on the App Store",
    it: "Scarica dall'App Store", pt: "Baixar na App Store",
    es: "Descargar en la App Store", fr: "Télécharger sur l'App Store",
    de: "Im App Store herunterladen", ru: "Загрузить в App Store",
    ja: "App Storeからダウンロード", zh: "在 App Store 下载",
    ar: "تنزيل من App Store",
  },
  aria_google_play: {
    tr: "Google Play'den İndirin", en: "Get it on Google Play",
    it: "Scarica su Google Play", pt: "Baixar no Google Play",
    es: "Descargar en Google Play", fr: "Télécharger sur Google Play",
    de: "Bei Google Play herunterladen", ru: "Скачать в Google Play",
    ja: "Google Playでダウンロード", zh: "在 Google Play 获取",
    ar: "تنزيل من Google Play",
  },
  alt_wixtory_core: {
    tr: "Wixtory Çekirdek Simgesi", en: "Wixtory Core Icon",
    it: "Icona Wixtory Core", pt: "Ícone Wixtory Core",
    es: "Icono Wixtory Core", fr: "Icône Wixtory Core",
    de: "Wixtory Core-Symbol", ru: "Значок Wixtory Core",
    ja: "Wixtory Core アイコン", zh: "Wixtory Core 图标",
    ar: "أيقونة Wixtory Core",
  },
  apps_badge: {
    tr: "Wixtory Uygulamaları", en: "Wixtory Apps",
    it: "App Wixtory", pt: "Apps Wixtory",
    es: "Apps Wixtory", fr: "Applications Wixtory",
    de: "Wixtory Apps", ru: "Приложения Wixtory",
    ja: "Wixtory アプリ", zh: "Wixtory 应用",
    ar: "تطبيقات Wixtory",
  },
  metric_native_value: {
    tr: "%100 Yerel", en: "100% Native",
    it: "100% Nativo", pt: "100% Nativo",
    es: "100% Nativo", fr: "100% Natif",
    de: "100% Nativ", ru: "100% Нативно",
    ja: "100%ネイティブ", zh: "100% 原生",
    ar: "100% أصلي",
  },
};
