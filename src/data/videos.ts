import type { LanguageCode as EcosystemLanguageCode } from "@/i18n/types";

/**
 * Localized video content follows the ecosystem language set (11 languages)
 * plus the two language-box locales (sq, hu). Legacy "pr" is normalized to "pt"
 * by resolveVideoText().
 */
export type VideoLanguageCode = EcosystemLanguageCode | "sq" | "hu";

export type VideoKind = "long" | "short";

export type LocalizedVideoText = Record<VideoLanguageCode, string>;

export interface VideoItem {
  id: string;
  title: LocalizedVideoText;
  description: LocalizedVideoText;
  url: string;
  youtubeId: string;
  kind: VideoKind;
  project: string;
  tags: string[];
  startSeconds?: number;
}

export const YOUTUBE_CHANNEL_HANDLE = "@Wixtoryy";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@Wixtoryy";

/**
 * Canonical Wixtory video catalog, ported from profiles/profile-wixtory
 * (src/data/videos.ts) and extended with all ecosystem locales.
 */
export const videos: VideoItem[] = [
  {
    id: "1",
    title: {
      tr: "Eğlenceli İnteraktif Oyunlarla Dil Öğrenin! 🎮 Wixtory Language Box (Tam Tanıtım)",
      en: "Learn Languages Through Fun Interactive Games! 🎮 Wixtory Language Box (Full Walkthrough)",
      de: "Sprachen spielerisch mit interaktiven Spielen lernen! 🎮 Wixtory Language Box (Kompletter Durchgang)",
      it: "Impara le lingue con giochi interattivi e divertenti! 🎮 Wixtory Language Box (Walkthrough completo)",
      pt: "Aprenda idiomas com jogos interativos e divertidos! 🎮 Wixtory Language Box (Demonstração completa)",
      es: "¡Aprende idiomas con juegos interactivos y divertidos! 🎮 Wixtory Language Box (Recorrido completo)",
      fr: "Apprenez les langues avec des jeux interactifs et amusants ! 🎮 Wixtory Language Box (Démonstration complète)",
      ru: "Изучайте языки с помощью увлекательных интерактивных игр! 🎮 Wixtory Language Box (Полный обзор)",
      ar: "تعلّم اللغات عبر ألعاب تفاعلية ممتعة! 🎮 Wixtory Language Box (جولة كاملة)",
      ja: "楽しいインタラクティブゲームで言語を学ぼう！🎮 Wixtory Language Box（フルウォークスルー）",
      zh: "通过趣味互动游戏学习语言！🎮 Wixtory Language Box（完整演示）",
      sq: "Mëso gjuhët përmes lojërave argëtuese interaktive! 🎮 Wixtory Language Box (Prezantim i plotë)",
      hu: "Tanulj nyelveket szórakoztató interaktív játékokkal! 🎮 Wixtory Language Box (Teljes bemutató)",
    },
    description: {
      tr: "Wixtory Language Box'ın 7 interaktif oyunu, 10 dil desteği, çevrimdışı kullanım ve kişiselleştirme özelliklerini gösteren kapsamlı tanıtım videosu.",
      en: "A full walkthrough of Wixtory Language Box: 7 interactive games, 10 languages, offline use, and personalization features.",
      de: "Ein umfassender Durchgang durch Wixtory Language Box: 7 interaktive Spiele, 10 Sprachen, Offline-Nutzung und Personalisierungsfunktionen.",
      it: "Una panoramica completa di Wixtory Language Box: 7 giochi interattivi, 10 lingue, uso offline e funzionalità di personalizzazione.",
      pt: "Uma demonstração completa do Wixtory Language Box: 7 jogos interativos, 10 idiomas, uso offline e recursos de personalização.",
      es: "Un recorrido completo por Wixtory Language Box: 7 juegos interactivos, 10 idiomas, uso sin conexión y funciones de personalización.",
      fr: "Une démonstration complète de Wixtory Language Box : 7 jeux interactifs, 10 langues, utilisation hors ligne et options de personnalisation.",
      ru: "Полный обзор Wixtory Language Box: 7 интерактивных игр, 10 языков, работа офлайн и функции персонализации.",
      ar: "جولة شاملة في Wixtory Language Box: 7 ألعاب تفاعلية، 10 لغات، استخدام دون اتصال وميزات التخصيص.",
      ja: "Wixtory Language Boxの徹底紹介：7つのインタラクティブゲーム、10言語対応、オフライン利用、カスタマイズ機能。",
      zh: "Wixtory Language Box 完整演示：7 款互动游戏、10 种语言支持、离线使用与个性化功能。",
      sq: "Një prezantim i plotë i Wixtory Language Box: 7 lojëra interaktive, 10 gjuhë, përdorim jashtë linje dhe veçori personalizimi.",
      hu: "Teljes bemutató a Wixtory Language Boxról: 7 interaktív játék, 10 nyelv, offline használat és személyre szabási funkciók.",
    },
    url: "https://www.youtube.com/watch?v=9eGQyR4rj-s",
    youtubeId: "9eGQyR4rj-s",
    kind: "long",
    project: "Wixtory Language Box",
    tags: ["Language Box", "Flutter", "Mobile App", "EdTech"],
  },
  {
    id: "2",
    title: {
      tr: "Word Ring ile Kelime Hazineni Güçlendir! 🔤 Wixtory Language Box #Shorts",
      en: "Master Vocabulary with Word Ring! 🔤 Wixtory Language Box #Shorts",
      de: "Erweitere deinen Wortschatz mit Word Ring! 🔤 Wixtory Language Box #Shorts",
      it: "Arricchisci il tuo vocabolario con Word Ring! 🔤 Wixtory Language Box #Shorts",
      pt: "Amplie seu vocabulário com o Word Ring! 🔤 Wixtory Language Box #Shorts",
      es: "¡Amplía tu vocabulario con Word Ring! 🔤 Wixtory Language Box #Shorts",
      fr: "Enrichissez votre vocabulaire avec Word Ring ! 🔤 Wixtory Language Box #Shorts",
      ru: "Пополняйте словарный запас с Word Ring! 🔤 Wixtory Language Box #Shorts",
      ar: "قوِّ مفرداتك مع Word Ring! 🔤 Wixtory Language Box #Shorts",
      ja: "Word Ringで語彙力を強化しよう！🔤 Wixtory Language Box #Shorts",
      zh: "用 Word Ring 巩固词汇量！🔤 Wixtory Language Box #Shorts",
      sq: "Forco fjalorin me Word Ring! 🔤 Wixtory Language Box #Shorts",
      hu: "Fejleszd szókincsed a Word Ringgel! 🔤 Wixtory Language Box #Shorts",
    },
    description: {
      tr: "Word Ring oyun mekaniğini kısa formatta gösteren dikey video: dairesel harf çarkı, kelime keşfi ve hızlı pratik.",
      en: "A short vertical video showing Word Ring gameplay: circular letter wheel, word discovery, and fast practice.",
      de: "Ein kurzes vertikales Video zur Word-Ring-Spielmechanik: kreisendes Buchstabenrad, Wortentdeckung und schnelle Übung.",
      it: "Un breve video verticale che mostra il gameplay di Word Ring: ruota circolare di lettere, scoperta di parole e pratica rapida.",
      pt: "Um vídeo vertical curto mostrando a mecânica do Word Ring: roda circular de letras, descoberta de palavras e prática rápida.",
      es: "Un breve vídeo vertical que muestra la mecánica de Word Ring: rueda circular de letras, descubrimiento de palabras y práctica rápida.",
      fr: "Une courte vidéo verticale présentant le gameplay de Word Ring : roue circulaire de lettres, découverte de mots et pratique rapide.",
      ru: "Короткое вертикальное видео с механикой Word Ring: круговое колесо букв, поиск слов и быстрая практика.",
      ar: "فيديو عمودي قصير يعرض آلية لعبة Word Ring: عجلة حروف دائرية، اكتشاف الكلمات وتدريب سريع.",
      ja: "Word Ringのゲームプレイを紹介する短い縦型動画：円形の文字ホイール、単語発見、スピーディーな練習。",
      zh: "展示 Word Ring 玩法的竖屏短视频：环形字母转盘、单词探索与快速练习。",
      sq: "Një video e shkurtër vertikale që tregon mekanikën e Word Ring: rrota rrethore e shkronjave, zbulimi i fjalëve dhe praktikë e shpejtë.",
      hu: "Rövid vertikális videó a Word Ring játékmenetéről: körkörös betűkerék, szófelfedezés és gyors gyakorlás.",
    },
    url: "https://www.youtube.com/shorts/l4dfv-lSzEI",
    youtubeId: "l4dfv-lSzEI",
    kind: "short",
    project: "Wixtory Language Box",
    tags: ["Word Ring", "Shorts", "Vocabulary"],
  },
  {
    id: "3",
    title: {
      tr: "Günlük Yolculukta 10 Dil Pratiği Yapabilir misin? 🚇 #Shorts",
      en: "Can You Master 10 Languages on Your Daily Commute? 🚇 #Shorts",
      de: "Kannst du auf dem täglichen Arbeitsweg 10 Sprachen meistern? 🚇 #Shorts",
      it: "Puoi padroneggiare 10 lingue durante il tragitto quotidiano? 🚇 #Shorts",
      pt: "Você consegue praticar 10 idiomas no trajeto diário? 🚇 #Shorts",
      es: "¿Puedes practicar 10 idiomas en tu trayecto diario? 🚇 #Shorts",
      fr: "Pouvez-vous maîtriser 10 langues pendant votre trajet quotidien ? 🚇 #Shorts",
      ru: "Сможете ли вы практиковать 10 языков в ежедневной поездке? 🚇 #Shorts",
      ar: "هل يمكنك إتقان 10 لغات أثناء تنقلاتك اليومية؟ 🚇 #Shorts",
      ja: "毎日の通勤で10言語をマスターできる？🚇 #Shorts",
      zh: "通勤路上也能练习 10 种语言？🚇 #Shorts",
      sq: "A mund të praktikosh 10 gjuhë gjatë udhëtimit të përditshëm? 🚇 #Shorts",
      hu: "Napi ingázás közben 10 nyelvet is gyakorolhatsz? 🚇 #Shorts",
    },
    description: {
      tr: "Günlük hayatta, metro yolculuğunda bile dil pratiği yapmayı gösteren kısa Language Box videosu.",
      en: "A short Language Box video showing language practice in daily life, even during your commute.",
      de: "Ein kurzes Language-Box-Video, das zeigt, wie du selbst im Alltag und in der U-Bahn Sprachen üben kannst.",
      it: "Un breve video di Language Box che mostra la pratica delle lingue nella vita quotidiana, anche in metropolitana.",
      pt: "Um vídeo curto do Language Box mostrando a prática de idiomas no dia a dia, até mesmo no metrô.",
      es: "Un breve vídeo de Language Box que muestra la práctica de idiomas en la vida diaria, incluso en el metro.",
      fr: "Une courte vidéo Language Box montrant la pratique des langues au quotidien, même dans les transports.",
      ru: "Короткое видео Language Box о языковой практике в повседневной жизни, даже в метро.",
      ar: "فيديو قصير من Language Box يعرض ممارسة اللغات في الحياة اليومية، حتى أثناء رحلة المترو.",
      ja: "通勤中や日常生活でも言語練習ができることを紹介するLanguage Boxのショート動画。",
      zh: "Language Box 短视频：展示在日常通勤地铁中也能进行语言练习。",
      sq: "Një video e shkurtër e Language Box që tregon praktikimin e gjuhëve në jetën e përditshme, edhe në metro.",
      hu: "Rövid Language Box videó arról, hogyan gyakorolhatsz nyelveket a mindennapokban, akár a metrón is.",
    },
    url: "https://www.youtube.com/shorts/ojfj3kY2G68",
    youtubeId: "ojfj3kY2G68",
    kind: "short",
    project: "Wixtory Language Box",
    tags: ["Shorts", "Language Learning", "Mobile"],
  },
  {
    id: "4",
    title: {
      tr: "Metrodaki, Evde ve Uçuşta Akıcılığa Oyna! ✈️ #Shorts",
      en: "Play Your Way to Fluency Anywhere (Subway, Home & Flights!) ✈️ #Shorts",
      de: "Spielerisch überall fließend werden (U-Bahn, Zuhause & Flüge!) ✈️ #Shorts",
      it: "Gioca e diventa fluente ovunque (metropolitana, casa e voli!) ✈️ #Shorts",
      pt: "Jogue até a fluência em qualquer lugar (metrô, casa e voos!) ✈️ #Shorts",
      es: "¡Juega hasta la fluidez en cualquier lugar (metro, casa y vuelos!) ✈️ #Shorts",
      fr: "Devenez fluide partout en jouant (métro, maison et vols !) ✈️ #Shorts",
      ru: "Достигайте беглости играючи где угодно (метро, дом и полёты!) ✈️ #Shorts",
      ar: "العب طريقك إلى الطلاقة في أي مكان (المترو والمنزل والرحلات!) ✈️ #Shorts",
      ja: "どこでもゲーム感覚でペラペラに（地下鉄・自宅・機内！）✈️ #Shorts",
      zh: "随时随地玩出流利口语（地铁、家与航班！）✈️ #Shorts",
      sq: "Luaj drejt rrjedhshmërisë kudo (metro, shtëpi dhe fluturime!) ✈️ #Shorts",
      hu: "Játssz magad a folyékonyságig bárhol (metró, otthon és repülőn!) ✈️ #Shorts",
    },
    description: {
      tr: "Metro, ev ve uçuş gibi farklı ortamlarda çevrimdışı dil pratiğini vurgulayan kısa tanıtım.",
      en: "A short promo highlighting offline language practice across subway, home, and flights.",
      de: "Ein kurzer Clip über Offline-Sprachpraxis in der U-Bahn, zu Hause und auf Flügen.",
      it: "Un breve spot che sottolinea la pratica linguistica offline in metropolitana, a casa e in volo.",
      pt: "Um short promocional destacando a prática de idiomas offline no metrô, em casa e em voos.",
      es: "Un breve anuncio que destaca la práctica de idiomas sin conexión en el metro, en casa y en vuelos.",
      fr: "Un court spot mettant en avant la pratique des langues hors ligne dans le métro, à la maison et en vol.",
      ru: "Короткий ролик о языковой практике офлайн в метро, дома и в полёте.",
      ar: "إعلان قصير يسلط الضوء على ممارسة اللغة دون اتصال في المترو والمنزل والرحلات الجوية.",
      ja: "地下鉄や自宅、機内でのオフライン言語練習を強調したショートPR動画。",
      zh: "突出地铁、居家与航班等场景下离线语言练习的短视频宣传片。",
      sq: "Një promovim i shkurtër që thekson praktikimin e gjuhëve jashtë linje në metro, në shtëpi dhe në fluturime.",
      hu: "Rövid promó, amely az offline nyelvgyakorlást emeli ki metrón, otthon és repülőúton.",
    },
    url: "https://www.youtube.com/shorts/Ak_w8h79YUw",
    youtubeId: "Ak_w8h79YUw",
    kind: "short",
    project: "Wixtory Language Box",
    tags: ["Shorts", "Offline", "Language Box"],
  },
];

export const longVideos: VideoItem[] = videos.filter((v) => v.kind === "long");
export const shortVideos: VideoItem[] = videos.filter((v) => v.kind === "short");

export const getVideoByYoutubeId = (youtubeId: string): VideoItem | undefined =>
  videos.find((v) => v.youtubeId === youtubeId);

export const getVideoById = (id: string): VideoItem | undefined =>
  videos.find((v) => v.id === id);

export function resolveVideoText(
  text: LocalizedVideoText,
  language: string
): string {
  const normalized = language === "pr" ? "pt" : language;
  const map = text as unknown as Record<string, string>;
  return map[normalized] || text.en || text.tr || Object.values(map)[0] || "";
}

export function getVideoEmbedUrl(
  video: VideoItem,
  opts?: { autoplay?: boolean; loop?: boolean; start?: number }
): string {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (opts?.autoplay) params.set("autoplay", "1");
  if (opts?.loop) {
    params.set("loop", "1");
    params.set("playlist", video.youtubeId);
  }
  const start = opts?.start ?? video.startSeconds;
  if (start && start > 0) params.set("start", String(start));
  return `https://www.youtube-nocookie.com/embed/${video.youtubeId}?${params.toString()}`;
}

export function getVideoThumbnailUrl(
  youtubeId: string,
  kind: VideoKind = "long"
): string {
  // Shorts have native vertical thumbnails (oar2.jpg); long videos use 4:3 hqdefault.
  return kind === "short"
    ? `https://i.ytimg.com/vi/${youtubeId}/oar2.jpg`
    : `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}
