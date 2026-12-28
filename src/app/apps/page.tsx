"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { MainNavbar } from "@/components/MainNavbar";
import { MainFooter } from "@/components/MainFooter";
import { StoreBadgesRow } from "@/components/games/StoreBadges";
import { useLanguage } from "@/context/LanguageContext";
import { resolveI18n } from "@/i18n";
import {
  FadeIn,
  Reveal,
  PageHero,
  WindowShell,
  appAccentStyle,
} from "@/components/hub/HubPrimitives";

export default function AppsPage() {
  const { t, language } = useLanguage();

  const appsI18n: Record<string, Record<string, string>> = {
    hero_pre: {
      tr: "Özenle Tasarlanmış ", en: "Handcrafted ", it: "Progettate con Cura ", pt: "Cuidadosamente Desenvolvidos ",
      es: "Diseñadas con Esmero ", fr: "Conçues avec Soin ", de: "Sorgfältig Entwickelte ", ru: "С Любовью Созданные ",
      ja: "細部まで作り込まれた ", zh: "精心打造的 ", ar: "مصممة بعناية "
    },
    hero_title: {
      tr: "Mobil Uygulamalarımız", en: "Mobile Applications", it: "Applicazioni Mobili", pt: "Aplicativos Móveis",
      es: "Aplicaciones Móviles", fr: "Applications Mobiles", de: "Mobile Anwendungen", ru: "Мобильные Приложения",
      ja: "モバイルアプリケーション", zh: "移动应用程序", ar: "تطبيقاتنا المحمولة"
    },
    hero_desc: {
      tr: "Şişirilmiş ve gizliliği ihlal eden monolitik süper uygulamalar yerine; her biri kendi alanında mükemmelleştirilmiş mikro-odaklı mobil araçlar. Cihaz içi yerel önbellekleme ve akıcı performans.",
      en: "Instead of bloated super-apps, we craft micro-focused digital utilities perfected for their specific domains. 100% on-device privacy and fluid performance.",
      it: "Al posto di super-app sovraccariche, creiamo strumenti digitali focalizzati e perfezionati nei rispettivi ambiti, con privacy locale al 100%.",
      pt: "Em vez de superaplicativos inchados, criamos ferramentas digitais microfocadas aperfeiçoadas para suas áreas, com privacidade local de 100%.",
      es: "En lugar de superaplicaciones pesadas, diseñamos herramientas móviles microenfocadas y optimizadas, con privacidad 100% en el dispositivo.",
      fr: "Plutôt que des super-applications surchargées, nous créons des utilitaires mobiles micro-ciblés et perfectionnés, avec 100% de confidentialité locale.",
      de: "Statt überladener Super-Apps entwickeln wir fokussierte mobile Werkzeuge mit 100% Datenschutz auf dem Gerät und flüssiger Leistung.",
      ru: "Вместо громоздких суперприложений мы создаем точечные мобильные инструменты с абсолютной конфиденциальностью и плавной работой.",
      ja: "肥大化したスーパーアプリではなく、各分野に特化し洗練されたマイクロアプリをお届けします。100%端末内プライバシーと圧倒的な流暢性を実現。",
      zh: "告别臃肿的超级应用，我们为您打造在专属领域极致打磨的微型专注工具，100%设备端隐私保障与流畅性能。",
      ar: "بدلاً من التطبيقات الضخمة المنتفخة، نبتكر أدوات رقمية مصغرة فائقة التميز في مجالاتها مع خصوصية محلية بنسبة 100% وأداء سلس."
    },
    cat_lang: {
      tr: "EĞİTİM & ÇOK DİLLİ ÖĞRENME", en: "EDUCATION & LANGUAGE GAMING", it: "ISTRUZIONE & APPRENDIMENTO LINGUE", pt: "EDUCAÇÃO & JOGOS DE IDIOMAS",
      es: "EDUCACIÓN & APRENDIZAJE DE IDIOMAS", fr: "ÉDUCATION & APPRENTISSAGE LINGUISTIQUE", de: "BILDUNG & SPRACHSPIELE", ru: "ОБРАЗОВАНИЕ И ИЗУЧЕНИЕ ЯЗЫКОВ",
      ja: "教育＆マルチリンガル学習", zh: "教育与多语言学习", ar: "التعليم وتعلم اللغات"
    },
    cat_domain: {
      tr: "GELİŞTİRİCİ & ALAN ADI", en: "DEVELOPER & DOMAIN TOOL", it: "SVILUPPATORE & TOOL DOMINI", pt: "DESENVOLVEDOR & FERRAMENTA DE DOMÍNIOS",
      es: "DESARROLLADOR & HERRAMIENTA DE DOMINIOS", fr: "DÉVELOPPEUR & OUTIL DOMAINE", de: "ENTWICKLER & DOMAIN-TOOL", ru: "РАЗРАБОТКА И АНАЛИЗ ДОМЕНОВ",
      ja: "開発者＆ドメインツール", zh: "开发者与域名工具", ar: "المطور وأدوات النطاقات"
    },
    cat_astro: {
      tr: "KOZMİK ASTROLOJİ & YAŞAM", en: "ASTROLOGY & LIFESTYLE", it: "ASTROLOGIA & STILE DI VITA", pt: "ASTROLOGIA & ESTILO DE VIDA",
      es: "ASTROLOGÍA & ESTILO DE VIDA", fr: "ASTROLOGIE & MODE DE VIE", de: "ASTROLOGIE & LIFESTYLE", ru: "АСТРОЛОГИЯ И СТИЛЬ ЖИЗНИ",
      ja: "占星術＆ライフスタイル", zh: "星座占星与生活方式", ar: "علم الفلك وأسلوب الحياة"
    },
    cat_excuse: {
      tr: "YAPAY ZEKA ASİSTANI", en: "AI LIFESAVER ASSISTANT", it: "ASSISTENTE SALVAVITA AI", pt: "ASSISTENTE SALVA-VIDAS IA",
      es: "ASISTENTE SALVAVIDAS IA", fr: "ASSISTANT SAUVEGARDE IA", de: "KI-LEBENSRETTER-ASSISTENT", ru: "ИИ-СПАСАТЕЛЬНЫЙ АССИСТЕНТ",
      ja: "AIライフセーバーアシスタント", zh: "AI 智能救急助手", ar: "مساعد الذكاء الاصطناعي المنقذ"
    },
    cat_player: {
      tr: "MEDYA & YEREL REEL OYNATICI", en: "MEDIA & LOCAL REEL PLAYER", it: "MEDIA & PLAYER REEL LOCALE", pt: "MÍDIA & PLAYER DE REEL LOCAL",
      es: "MEDIOS & REPRODUCTOR REEL LOCAL", fr: "MÉDIAS & LECTEUR REEL LOCAL", de: "MEDIEN & LOKALER REEL-PLAYER", ru: "МЕДИА И ЛОКАЛЬНЫЙ REELS-ПЛЕЕР",
      ja: "メディア＆ローカルリールプレーヤー", zh: "媒体与本地竖屏播放器", ar: "الوسائط ومشغل المقاطع المحلي"
    },
    life_at: {
      tr: "Wixtory'de Yaşam", en: "Life at Wixtory Apps", it: "La Vita in Wixtory Apps", pt: "A Vida na Wixtory Apps",
      es: "La Vida en Wixtory Apps", fr: "La Vie chez Wixtory Apps", de: "Leben bei Wixtory Apps", ru: "Жизнь в Wixtory Apps",
      ja: "Wixtory Appsの日常", zh: "走进 Wixtory Apps", ar: "الحياة في تطبيقات Wixtory"
    },
    life_desc_1: {
      tr: "Yaptığı işte uzman olan, daima daha iyisini hedefleyen, başarı için güçlerini birleştiren ve iz bırakmayı hayal eden bir ekibiz.",
      en: "We team up with colleagues who are good at what they do, strive to become great, cooperate to succeed, dream to make an impact.",
      it: "Collaboriamo con colleghi esperti, guidati dall'eccellenza, uniti per avere successo e lasciare un'impronta duratura.",
      pt: "Trabalhamos com profissionais dedicados que buscam a excelência, cooperam para o sucesso e sonham em gerar impacto.",
      es: "Nos asociamos con personas talentosas que persiguen la excelencia, colaboran para triunfar y sueñan con dejar huella.",
      fr: "Nous collaborons avec des talents passionnés qui visent l'excellence, s'entraident pour réussir et souhaitent avoir un réel impact.",
      de: "Wir arbeiten mit Experten zusammen, die nach Exzellenz streben, gemeinsam Erfolge feiern und Spuren hinterlassen wollen.",
      ru: "Мы объединяем мастеров своего дела, которые стремятся к лучшему, сотрудничают ради успеха и создают значимые продукты.",
      ja: "専門性を持ち、より高い水準を目指し、成功のために協力し合ってインパクトを生み出すチームです。",
      zh: "我们与在各自领域追求卓越、紧密协作并渴望创造深远影响的伙伴并肩前行。",
      ar: "نحن فريق من المحترفين الذين يسعون للتميز ويتعاونون لتحقيق النجاح وترك أثر ملهم."
    },
    life_desc_2: {
      tr: "Ekip arkadaşlarımızın verimli çalışabilecekleri ve tüm potansiyellerini ortaya koyabilecekleri doğru çalışma ortamını ve ilham verici kültürü inşa etmek en büyük önceliğimizdir.",
      en: "It's our top priority to create the right environment for our teammates to work efficiently and bring out their full potential.",
      it: "La nostra priorità assoluta è creare l'ambiente ideale affinché il team possa esprimere appieno il proprio potenziale.",
      pt: "Nossa maior prioridade é construir o ambiente certo para que os membros da equipe atinjam seu potencial máximo.",
      es: "Nuestra máxima prioridad es crear el entorno adecuado para que nuestros compañeros alcancen su máximo potencial.",
      fr: "Notre priorité absolue est d'offrir le meilleur environnement pour permettre à chacun d'exprimer son plein potentiel.",
      de: "Unsere oberste Priorität ist es, das optimale Umfeld zu schaffen, in dem jedes Teammitglied sein volles Potenzial entfalten kann.",
      ru: "Наш главный приоритет — создать вдохновляющую рабочую атмосферу, позволяющую каждому раскрыть весь свой потенциал.",
      ja: "メンバーが効率的に働き、その能力を最大限に発揮できる理想的な環境と文化を築くことが最優先事項です。",
      zh: "打造能够激发灵感并帮助团队每位成员充分释放潜能的工作环境，是我们的最高准则。",
      ar: "أولويتنا القصوى هي بناء بيئة عمل ملهمة تتيح لجميع أعضاء الفريق إطلاق كامل طاقاتهم وإمكانياتهم."
    },
    see_more: {
      tr: "Daha Fazlası", en: "See More", it: "Scopri di Più", pt: "Ver Mais", es: "Ver Más",
      fr: "En Savoir Plus", de: "Mehr Erfahren", ru: "Узнать Больше", ja: "もっと見る", zh: "查看更多", ar: "عرض المزيد"
    },
    astrovibe_p1: {
      tr: "Zodyak yorumlarını dikey video akışında editoryal estetiğe dönüştürün. 7 zaman periyoduyla (şimdi, gece, yarın, haftalık, aylık, yıllık) derinlikli burç analizleri ve mistik öngörüler.",
      en: "Transform cosmic astrology into an editorial TikTok-style visual feed. In-depth zodiac forecasts across 7 timeframes (now, tonight, tomorrow, weekly, monthly, yearly).",
      it: "Trasforma l'astrologia cosmica in un feed video editoriale fluido. Previsioni zodiacali approfondite su 7 periodi temporali.",
      pt: "Transforme a astrologia cósmica em um feed de vídeo editorial fluido. Previsões zodiacais detalhadas em 7 períodos temporais.",
      es: "Transforma la astrología cósmica en un feed de video editorial y dinámico. Predicciones zodiacales profundas en 7 periodos temporales.",
      fr: "Transformez l'astrologie cosmique en un flux vidéo éditorial élégant. Prévisions zodiacales détaillées sur 7 périodes temporelles.",
      de: "Verwandeln Sie kosmische Astrologie in einen redaktionellen Video-Feed. Tiefgründige Tierkreis-Analysen über 7 Zeiträume hinweg.",
      ru: "Превратите астрологию в визуальную ленту в стиле современных видео. Глубокие гороскопы по 7 временным периодам.",
      ja: "星々のメッセージをモダンな縦型フィードでお届け。7つの時間枠にわたる詳細な星占いとインサイト。",
      zh: "将星座运势转化为极具美感的流媒体动态，覆盖 7 个时间维度的深度星象分析与神秘洞察。",
      ar: "حوّل علم الفلك إلى موجز مرئي تحريري جذاب. تحليلات فلكية عميقة عبر 7 فترات زمنية مختلفة."
    },
    astrovibe_p2: {
      tr: "3D fizik motoruyla interaktif tarot kart çekimleri ve burcunuza özel estetik protez tırnak & takı stil kataloğu parmaklarınızın ucunda.",
      en: "Interactive 3D physics-based tarot card pulls, mystical spreads, and personalized cosmic press-on nail beauty catalogs.",
      it: "Letture interattive di tarocchi con motore fisico 3D e cataloghi di unghie e gioielli personalizzati per il tuo segno.",
      pt: "Tiragens interativas de tarô com física 3D e catálogo estético de unhas e joias personalizadas para o seu signo.",
      es: "Tiradas interactivas de cartas de tarot con física 3D y catálogos estéticos de uñas y joyas personalizados para tu signo.",
      fr: "Tirages de tarot interactifs avec moteur physique 3D et catalogue personnalisé de faux ongles et bijoux selon votre signe.",
      de: "Interaktive 3D-Tarot-Ziehungen und personalisierte kosmische Nagel- und Schmuck-Stil-Kataloge für Ihr Sternzeichen.",
      ru: "Интерактивные расклады карт Таро на 3D физическом движке и персонализированные каталоги маникюра и украшений для вашего знака.",
      ja: "3D物理演算を用いたタロットカード占いと、あなたの星座に合わせたネイル＆ジュエリースタイルカタログ。",
      zh: "基于 3D 物理引擎的互动塔罗牌占卜，以及为您专属定制的星座穿戴甲与珠宝美学目录。",
      ar: "سحوبات تاروت تفاعلية مع محرك فيزياء ثلاثي الأبعاد وكتالوج جمالي مخصص لأظافر ومجوهرات برجك."
    },
    excuse_p1: {
      tr: "Beklenmedik ve zorlu durumlardan zahmetsizce sıyrılın. İkna edici, duruma özel yapay zeka üretimi profesyonel bahaneler ve durum açıklamaları parmaklarınızın ucunda.",
      en: "Effortlessly handle awkward social encounters. Plausible, context-aware AI-generated witty and professional excuses at your fingertips.",
      it: "Esci con disinvoltura da situazioni sociali imbarazzanti grazie a scuse intelligenti e professionali generate dall'IA contestuale.",
      pt: "Saia com facilidade de situações embaraçosas com desculpas convincentes e profissionais geradas por IA contextual.",
      es: "Maneja situaciones sociales incómodas con facilidad. Excusas convincentes e inteligentes generadas por IA al instante.",
      fr: "Gérez sans effort les situations sociales délicates grâce à des excuses contextuelles et convaincantes générées par IA.",
      de: "Meistern Sie unangenehme Situationen mühelos mit überzeugenden, kontextbezogenen KI-generierten Ausreden auf Knopfdruck.",
      ru: "Легко выходите из неловких ситуаций с помощью правдоподобных и остроумных оправданий от искусственного интеллекта.",
      ja: "気まずい場面もスマートに回避。AIが状況に合わせて生成する説得力のある言い訳とスマートな返答。",
      zh: "从容化解尴尬社交场合。触手可及的 AI 上下文智能借口生成器与得体应对方案。",
      ar: "تجاوز المواقف الاجتماعية المحرجة بكل سهولة مع أعذار ذكية ومقنعة تم إنشاؤها بواسطة الذكاء الاصطناعي."
    },
    excuse_p2: {
      tr: "Zorlu ortamlardan veya toplantılardan ayrılmak için özelleştirilebilir zamanlayıcılı gerçekçi sahte gelen arama simülatörü ve tek dokunuşla mesaj paylaşımı.",
      en: "Emergency simulated incoming phone calls with customizable timer triggers, voice scripts, and instant messenger sharing.",
      it: "Simulatore di chiamate in arrivo d'emergenza con timer personalizzabile e condivisione istantanea tramite app di messaggistica.",
      pt: "Simulador de chamadas recebidas de emergência com temporizador personalizável e compartilhamento instantâneo via mensagens.",
      es: "Simulador de llamadas entrantes de emergencia con temporizador personalizable y compartición instantánea de mensajes.",
      fr: "Simulateur d'appels entrants d'urgence avec minuterie personnalisable et partage instantané de messages.",
      de: "Realistischer Notfall-Anruf-Simulator mit anpassbarem Timer und sofortigem Teilen per Messenger.",
      ru: "Реалистичный симулятор входящих звонков с настраиваемым таймером для выхода из любых встреч и быстрая отправка сообщений.",
      ja: "タイマー付きのリアルな緊急着信シミュレーターとワンタップでのメッセージ共有機能。",
      zh: "具备自定义定时器的逼真紧急模拟来电助手，以及一键消息快速分享功能。",
      ar: "محاكي مكالمات واردة وهمي لحالات الطوارئ مع مؤقت قابل للتخصيص ومشاركة سريعة للرسائل."
    },
    lang_box_p1: {
      tr: "Word Ring, Sentence Builder, Word Matrix, Word Compass, Dinleme ve Konuşma gibi 8 etkileşimli oyun ile yabancı dil öğrenmeyi eğlenceli ve kalıcı bir deneyime dönüştürün.",
      en: "Master new languages through 8 engaging interactive games including Word Ring, Sentence Builder, Word Matrix, and Word Compass with speech and pronunciation practice.",
      it: "Impara nuove lingue con 8 coinvolgenti giochi interattivi tra cui Word Ring, Sentence Builder, Word Matrix e Word Compass con pratica di ascolto e pronuncia.",
      pt: "Domine novos idiomas com 8 jogos interativos envolventes, incluindo Word Ring, Sentence Builder, Word Matrix e Word Compass com prática de pronúncia.",
      es: "Domina nuevos idiomas a través de 8 atractivos juegos interactivos que incluyen Word Ring, Sentence Builder, Word Matrix y Word Compass con práctica de pronunciación.",
      fr: "Maîtrisez de nouvelles langues grâce à 8 jeux interactifs captivants, dont Word Ring, Sentence Builder, Word Matrix et Word Compass avec pratique de la prononciation.",
      de: "Meistern Sie neue Sprachen mit 8 fesselnden interaktiven Spielen wie Word Ring, Sentence Builder, Word Matrix und Word Compass mit Ausspracheübungen.",
      ru: "Осваивайте новые языки с помощью 8 увлекательных интерактивных игр, включая Word Ring, Sentence Builder, Word Matrix и Word Compass с практикой произношения.",
      ja: "Word Ring、Sentence Builder、Word Matrix、Word Compassなど8つの魅力的なゲームで、リスニングと発音を楽しく学べます。",
      zh: "通过包含单词环、句子构建器、单词矩阵和单词罗盘在内的 8 款趣味互动游戏，结合听力与发音练习，轻松掌握新语言。",
      ar: "أتقن لغات جديدة عبر 8 ألعاب تفاعلية شيقة تشمل Word Ring و Sentence Builder و Word Matrix و Word Compass مع ممارسة النطق والاستماع."
    },
    lang_box_p2: {
      tr: "Üyelik veya hesap oluşturma zorunluluğu yok! İlerleme ve istatistikleriniz %100 yerel cihaz önbelleğinde güvenle tutulur. İstediğiniz an 'Önbelleği Temizle' ile tam denetim.",
      en: "Zero account registration or login required! 100% of your progress and scores stay in on-device local cache. Full control anytime with 'Clear Cache'.",
      it: "Nessuna registrazione richiesta! Il 100% dei tuoi progressi e punteggi rimane nella cache locale del dispositivo. Controllo totale in qualsiasi momento con 'Cancella Cache'.",
      pt: "Sem necessidade de criar conta! 100% do seu progresso e pontuações ficam no cache local do dispositivo. Controle total com 'Limpar Cache'.",
      es: "¡Sin registro ni inicio de sesión! El 100% de tu progreso y puntuaciones se guarda en la memoria local del dispositivo. Control total con 'Borrar Caché'.",
      fr: "Aucune création de compte requise ! 100% de votre progression et de vos scores restent dans le cache local de l'appareil. Contrôle total avec 'Vider le cache'.",
      de: "Keine Registrierung erforderlich! 100% Ihres Fortschritts und Ihrer Punktestände bleiben im lokalen Gerätespeicher. Volle Kontrolle mit 'Cache leeren'.",
      ru: "Регистрация не требуется! 100% вашего прогресса и баллов сохраняются в локальном кэше устройства. Полный контроль с функцией 'Очистить кэш'.",
      ja: "会員登録やログインは一切不要！進捗とスコアは100%端末のローカルキャッシュに保存され、「キャッシュをクリア」でいつでも自由に管理可能。",
      zh: "无需注册账号或登录！学习进度与积分 100% 仅保存在设备本地缓存中，随时可一键“清除缓存”拥有完全控制权。",
      ar: "لا حاجة لإنشاء حساب أو تسجيل الدخول! جميع درجاتك وتقدمك محفوظة بنسبة 100% في الذاكرة المحلية للجهاز، مع تحكم كامل بزر 'مسح الذاكرة المؤقتة'."
    },
    domain_track_p1: {
      tr: "Yüzlerce uzantıda (.com, .net, .org, .io, .ai) anlık ve gerçek zamanlı alan adı sorgulaması yapın. Arama geçmişinizi ve yıldızlı alan adlarınızı cihazınızın yerel önbelleğinde sıfır veri toplama güvencesiyle saklayın.",
      en: "Search real-time domain availability across hundreds of extensions (.com, .net, .org, .io, .ai). Keep your favorites and search history strictly in on-device local cache with zero telemetry guarantees.",
      it: "Cerca la disponibilità dei domini in tempo reale su centinaia di estensioni (.com, .net, .org, .io, .ai). Salva preferiti e cronologia nella cache locale senza alcuna raccolta dati.",
      pt: "Pesquise a disponibilidade de domínios em tempo real em centenas de extensões (.com, .net, .org, .io, .ai). Mantenha favoritos e histórico no cache local com zero telemetria.",
      es: "Busca disponibilidad de dominios en tiempo real en cientos de extensiones (.com, .net, .org, .io, .ai). Guarda tus favoritos e historial localmente con cero recopilación de datos.",
      fr: "Vérifiez la disponibilité de domaines en temps réel sur des centaines d'extensions (.com, .net, .org, .io, .ai). Conservez vos favoris et historique en cache local sans collecte de données.",
      de: "Prüfen Sie die Domain-Verfügbarkeit in Echtzeit über Hunderte von Endungen (.com, .net, .org, .io, .ai). Speichern Sie Favoriten und Verlauf sicher im lokalen Cache ohne Telemetrie.",
      ru: "Проверяйте доступность доменов в реальном времени для сотен зон (.com, .net, .org, .io, .ai). История и избранное сохраняются в локальном кэше без сбора данных.",
      ja: "数百種類のTLD（.com、.net、.org、.io、.ai等）でドメインの空き状況をリアルタイム検索。お気に入りと履歴はゼロテレメトリで端末ローカルに安全保存。",
      zh: "支持数百种域名后缀（.com、.net、.org、.io、.ai 等）的实时可用性查询。收藏夹与查询历史严格保存在设备本地缓存中，承诺零数据追踪。",
      ar: "ابحث عن توفر أسماء النطاقات في الوقت الفعلي عبر مئات الامتدادات (.com, .net, .org, .io, .ai). احتفظ بالمفضلة وسجل البحث محلياً دون أي تتبع."
    },
    domain_track_p2: {
      tr: "Tek dokunuşla kişisel portföy yönetimi, 'Önbelleği Temizle' ile tam kullanıcı kontrolü ve 11 küresel dilde eksiksiz yerelleştirme.",
      en: "One-tap personal portfolio tracking, full user control with 'Clear Cache', and deep dark-mode ergonomics across 11 global languages.",
      it: "Gestione del portfolio personale con un tocco, controllo completo con 'Cancella Cache' e localizzazione completa in 11 lingue globali.",
      pt: "Gerenciamento de portfólio pessoal com um toque, controle total com 'Limpar Cache' e localização completa em 11 idiomas globais.",
      es: "Gestión de cartera personal con un solo toque, control total con 'Borrar Caché' y localización completa en 11 idiomas globales.",
      fr: "Gestion de portefeuille personnel en un geste, contrôle total avec 'Vider le cache' et localisation complète en 11 langues mondiales.",
      de: "Persönliches Portfolio-Tracking mit einem Fingertipp, volle Kontrolle mit 'Cache leeren' und vollständige Lokalisierung in 11 Sprachen.",
      ru: "Управление портфолио в одно касание, полный контроль с функцией 'Очистить кэш' и безупречная локализация на 11 языках.",
      ja: "ワンタップでの個人ポートフォリオ管理、「キャッシュをクリア」による完全な自己管理、そして11のグローバル言語に対応。",
      zh: "一键管理个人域名组合，支持“清除缓存”由您完全掌控，并在 11 种全球语言下拥有出色的暗色沉浸体验。",
      ar: "إدارة المحفظة الشخصية بنقرة واحدة، تحكم كامل بزر 'مسح الذاكرة المؤقتة' وترجمة متكاملة بـ 11 لغة عالمية."
    },
    player_p1: {
      tr: "Telefonunuzdaki yerel MP3 müzik ve MP4 videoları TikTok stili sonsuz dikey akışta 60/120 FPS hızında izleyin. %100 çevrimdışı, sıfır bulut transferi ve listenin sonuna gelindiğinde otomatik başa dönen akıllı döngü.",
      en: "Watch your local MP3 music tracks and MP4 videos in a TikTok-style infinite vertical flow at 60/120 FPS. 100% offline, zero cloud uploads, and seamless auto-loop back to the start.",
      it: "Guarda i tuoi brani MP3 e video MP4 locali in un feed verticale infinito stile TikTok a 60/120 FPS. 100% offline, zero cloud e loop automatico continuo.",
      pt: "Assista às suas músicas MP3 e vídeos MP4 locais em um feed vertical infinito estilo TikTok a 60/120 FPS. 100% offline, sem nuvem e loop automático contínuo.",
      es: "Disfruta de tus canciones MP3 y vídeos MP4 locales en un flujo vertical infinito estilo TikTok a 60/120 FPS. 100% offline, sin nube y con bucle continuo.",
      fr: "Regardez vos musiques MP3 et vidéos MP4 locales dans un flux vertical infini façon TikTok en 60/120 FPS. 100% hors ligne, zéro cloud et boucle continue.",
      de: "Erleben Sie Ihre lokalen MP3s und MP4-Videos im vertikalen TikTok-Endlos-Feed mit 60/120 FPS. 100% offline, kein Cloud-Upload und nahtlose Schleife.",
      ru: "Смотрите локальные MP3 и MP4 в бесконечной вертикальной ленте в стиле TikTok на скорости 60/120 FPS. 100% автономно, без облака и с автозацикливанием.",
      ja: "端末内のMP3音楽とMP4動画をTikTok感覚の無限縦型リールで60/120 FPS再生。完全オフライン、クラウド送信ゼロ、末尾到達時の自動ループ対応。",
      zh: "以 60/120 FPS 畅爽刷动手机中的本地 MP3 音频与 MP4 视频。100% 离线运行，零云端上传，滑至末端自动平滑循环回起点。",
      ar: "شاهد مقاطع MP4 وموسيقى MP3 المحلية في تدفق عمودي لا نهائي بأسلوب التيك توك بمعدل 60/120 إطاراً في الثانية. 100% دون إنترنت مع حلقة تشغيل متصلة."
    },
    player_p2: {
      tr: "0.5x'ten 2.0x'e kadar hız çarpanları, dikey dokunmatik ses HUD göstergesi, MP3'ler için analog dönen plak görseli ve en-boy oranını bozmayan akıllı ölçekleme.",
      en: "Speed multipliers from 0.5x to 2.0x, dynamic on-screen volume HUD, analog spinning vinyl for MP3s, and intelligent aspect ratio scaling without distortion.",
      it: "Velocità regolabile da 0.5x a 2.0x, indicatore HUD del volume a schermo, vinile animato per MP3 e adattamento proporzioni senza distorsioni.",
      pt: "Velocidade de 0.5x a 2.0x, HUD de volume na tela, disco de vinil animado para MP3s e escala de proporção inteligente sem distorção.",
      es: "Velocidad de 0.5x a 2.0x, HUD de volumen táctil, vinilo giratorio para MP3s y escala de aspecto inteligente sin deformación.",
      fr: "Vitesse de 0.5x à 2.0x, affichage HUD du volume, vinyle tournant pour les MP3 et ajustement intelligent sans distorsion.",
      de: "Geschwindigkeit 0.5x bis 2.0x, Touch-Lautstärke-HUD, rotierende Vinyl-Schallplatte für MP3s und proportionsgetreue Skalierung.",
      ru: "Скорость от 0.5x до 2.0x, тактильный HUD громкости, анимация винила для MP3 и умное масштабирование без искажения пропорций.",
      ja: "0.5x〜2.0xの再生倍速、画面タッチ音量HUDバー、MP3用の回転レコード盤演出、歪みのないアスペクト比最適化。",
      zh: "0.5x 至 2.0x 灵活倍速控制、触屏音量 HUD 浮层、MP3 专属复古旋转黑胶唱片视觉以及绝不变形的画面自适应技术。",
      ar: "مضاعفات سرعة من 0.5x إلى 2.0x، مؤشر صوت مرئي ذكي على الشاشة، أسطوانة فينيل لمقاطع MP3 ونظام أبعاد يحافظ على الدقة."
    }
  };

  const aStr = (key: string) => appsI18n[key]?.[language] || appsI18n[key]?.en || "";
  const hubStr = (key: string) => resolveI18n("hub", key, language);
  const rightsText = resolveI18n("navigation", "rights", language);

  type StoreConfig = {
    appleUrl?: string;
    googleUrl?: string;
    detailUrl?: string;
    isComingSoon?: boolean;
  };

  const appRows: {
    id: string;
    title: string;
    href: string;
    accent: string;
    catKey: string;
    p1Key: string;
    p2Key: string;
    statusText: string;
    statusAccent: string;
    images: { src: string; alt: string; className?: string }[];
    store: StoreConfig;
    iconBoxBackground: string;
  }[] = [
    {
      id: "language-box",
      title: "Wixtory Language Box",
      href: "/language-box",
      accent: "var(--accent-emerald)",
      catKey: "cat_lang",
      p1Key: "lang_box_p1",
      p2Key: "lang_box_p2",
      statusText: t("live_badge"),
      statusAccent: "var(--accent-emerald)",
      images: [
        { src: "/apps/language-box-icon.png", alt: hubStr("alt_lang_box") },
      ],
      store: {
        appleUrl: "https://apps.apple.com/tr/app/wixtory-language-box/id6761607811",
        googleUrl: "https://play.google.com/store/apps/details?id=com.wixbook.language_box",
        detailUrl: "/language-box",
      },
      iconBoxBackground:
        "linear-gradient(145deg, color-mix(in srgb, var(--accent-emerald) 16%, var(--bg-card)), var(--bg-card))",
    },
    {
      id: "domain-track",
      title: "Wixtory: Domain Track",
      href: "/domain-track",
      accent: "var(--accent-sky)",
      catKey: "cat_domain",
      p1Key: "domain_track_p1",
      p2Key: "domain_track_p2",
      statusText: t("live_badge"),
      statusAccent: "var(--accent-sky)",
      images: [
        {
          src: "/domain-track/logo-dark.png",
          alt: hubStr("alt_domain_track"),
          className: "theme-logo-light",
        },
        {
          src: "/domain-track/logo.png",
          alt: hubStr("alt_domain_track"),
          className: "theme-logo-dark",
        },
      ],
      store: {
        appleUrl: "https://apps.apple.com/tr/app/wixtory-domain-track/id6790164419",
        googleUrl: "https://play.google.com/store/apps/details?id=com.wixtory.domain_track",
        detailUrl: "/domain-track",
      },
      iconBoxBackground:
        "linear-gradient(145deg, color-mix(in srgb, var(--accent-sky) 16%, var(--bg-card)), var(--bg-card))",
    },
    {
      id: "astrovibe",
      title: "AstroVibe",
      href: "/astrovibe",
      accent: "var(--accent-violet)",
      catKey: "cat_astro",
      p1Key: "astrovibe_p1",
      p2Key: "astrovibe_p2",
      statusText: t("coming_soon_badge"),
      statusAccent: "var(--accent-amber)",
      images: [{ src: "/apps/astrovibe-icon.png", alt: hubStr("alt_astrovibe") }],
      store: {
        detailUrl: "/astrovibe",
        isComingSoon: true,
      },
      iconBoxBackground:
        "linear-gradient(145deg, color-mix(in srgb, var(--accent-violet) 18%, var(--bg-card)), var(--bg-card))",
    },
    {
      id: "excuse",
      title: "Excuse AI",
      href: "/excuse",
      accent: "var(--accent-amber)",
      catKey: "cat_excuse",
      p1Key: "excuse_p1",
      p2Key: "excuse_p2",
      statusText: t("coming_soon_badge"),
      statusAccent: "var(--accent-amber)",
      images: [{ src: "/apps/excuse-icon.png", alt: hubStr("alt_excuse") }],
      store: {
        detailUrl: "/excuse",
        isComingSoon: true,
      },
      iconBoxBackground:
        "linear-gradient(145deg, color-mix(in srgb, var(--accent-amber) 16%, var(--bg-card)), var(--bg-card))",
    },
    {
      id: "player",
      title: "Wixtory Player",
      href: "/player",
      accent: "var(--accent-cyan)",
      catKey: "cat_player",
      p1Key: "player_p1",
      p2Key: "player_p2",
      statusText: hubStr("version_soon"),
      statusAccent: "var(--accent-cyan)",
      images: [{ src: "/apps/wixtory-player-icon.png", alt: hubStr("alt_player") }],
      store: {
        detailUrl: "/wixtory-player",
        isComingSoon: true,
      },
      iconBoxBackground:
        "linear-gradient(145deg, color-mix(in srgb, var(--accent-cyan) 16%, var(--bg-card)), var(--bg-card))",
    },
  ];

  return (
    <div className="hub-page">
      <div className="hub-ambient" aria-hidden="true">
        <span className="hub-orb hub-orb-1" />
        <span className="hub-orb hub-orb-2" />
      </div>

      <MainNavbar />

      <main className="hub-main">
        <PageHero
          badge={hubStr("apps_badge")}
          icon={<Layers size={15} aria-hidden="true" />}
          title={
            <>
              {aStr("hero_pre")}
              <span className="hub-grad-text">{aStr("hero_title")}</span>
            </>
          }
          subtitle={aStr("hero_desc")}
        />

        <section className="hub-section" style={{ paddingTop: 16 }}>
          <div className="container">
            <div style={{ display: "flex", flexDirection: "column", gap: "clamp(56px, 8vw, 100px)" }}>
              {appRows.map((app, idx) => {
                const flipped = idx % 2 === 1;
                return (
                  <article
                    key={app.id}
                    className={`hub-app-row${flipped ? " hub-app-row-flip" : ""}`}
                    style={appAccentStyle(app.accent)}
                  >
                    <Reveal
                      index={idx}
                      side={flipped ? "right" : "left"}
                      className="hub-app-visual"
                    >
                      <WindowShell
                        title={app.title}
                        url={app.href}
                        accentColor={app.accent}
                        badge={app.statusText}
                        badgeColor={app.statusAccent}
                        style={{ maxWidth: 480, marginInline: "auto" }}
                      >
                        <div
                          className="hub-app-visual-frame"
                          style={{
                            border: "none",
                            boxShadow: "none",
                            background: app.iconBoxBackground,
                            maxWidth: 320,
                          }}
                        >
                          {app.images.map((img) => (
                            <Image
                              key={img.src}
                              src={img.src}
                              alt={img.alt}
                              width={300}
                              height={300}
                              priority={idx === 0}
                              className={img.className}
                              style={{
                                width: "100%",
                                height: "auto",
                                maxWidth: 270,
                                objectFit: "contain",
                              }}
                            />
                          ))}
                        </div>
                      </WindowShell>
                    </Reveal>

                    <Reveal
                      index={idx}
                      side={flipped ? "left" : "right"}
                      className="hub-app-content"
                    >
                      <span className="hub-app-kicker">
                        <span>{aStr(app.catKey)}</span>
                        <span className="hub-status" style={{ color: app.statusAccent }}>
                          {app.statusText}
                        </span>
                      </span>

                      <h2 className="hub-app-title">{app.title}</h2>
                      <p className="hub-app-desc">{aStr(app.p1Key)}</p>
                      <p className="hub-app-desc-sm">{aStr(app.p2Key)}</p>

                      <div className="hub-copyline">
                        {app.title} © 2026 Wixtory Software. {rightsText}
                      </div>

                      <StoreBadgesRow
                        appleUrl={app.store.appleUrl}
                        googleUrl={app.store.googleUrl}
                        detailUrl={app.store.detailUrl}
                        detailText={t("explore_app")}
                        isComingSoon={app.store.isComingSoon}
                        comingSoonText={app.store.isComingSoon ? t("coming_soon_stores") : undefined}
                      />
                    </Reveal>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Full-bleed studio culture preview */}
        <section className="hub-section" style={{ paddingTop: 0 }}>
          <div
            className="hub-fullbleed"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, var(--bg-glass) 18%, var(--bg-glass) 82%, transparent 100%)",
              borderTop: "1px solid var(--border-subtle)",
              borderBottom: "1px solid var(--border-subtle)",
              padding: "clamp(52px, 7vw, 88px) 0",
            }}
          >
            <div className="container">
              <div className="hub-app-row" style={appAccentStyle("var(--accent-violet)")}>
                <Reveal index={0} side="left" className="hub-app-visual">
                  <WindowShell
                    title={aStr("life_at")}
                    url="/about"
                    accentColor="var(--accent-violet)"
                    style={{ maxWidth: 520, marginInline: "auto" }}
                  >
                    <div
                      style={{
                        position: "relative",
                        aspectRatio: "16 / 11",
                        borderRadius: 16,
                        overflow: "hidden",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <Image
                        src="/about/studio-life.jpg"
                        alt={hubStr("alt_studio_life")}
                        fill
                        sizes="(max-width: 900px) 100vw, 480px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </WindowShell>
                </Reveal>

                <Reveal index={1} side="right" className="hub-app-content">
                  <h2 className="hub-app-title">{aStr("life_at")}</h2>
                  <p className="hub-app-desc">{aStr("life_desc_1")}</p>
                  <p className="hub-app-desc-sm">{aStr("life_desc_2")}</p>
                  <div>
                    <Link href="/about" className="hub-btn hub-btn-primary">
                      <Sparkles size={17} aria-hidden="true" />
                      <span>{aStr("see_more")}</span>
                      <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section style={{ paddingBottom: "clamp(48px, 7vw, 88px)" }}>
          <div className="container">
            <FadeIn>
              <div className="hub-cta-band">
                <div style={{ maxWidth: 620 }}>
                  <h2
                    style={{
                      fontSize: "clamp(22px, 2.6vw, 30px)",
                      fontWeight: 800,
                      letterSpacing: "-0.025em",
                      marginBottom: 8,
                    }}
                  >
                    {resolveI18n("ecosystem", "hero_headline_1", language)}{" "}
                    <span className="hub-grad-text">
                      {resolveI18n("ecosystem", "hero_headline_2", language)}
                    </span>
                  </h2>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-secondary)", margin: 0 }}>
                    {aStr("hero_desc")}
                  </p>
                </div>
                <div className="hub-hero-actions" style={{ margin: 0 }}>
                  <Link href="/" className="hub-btn hub-btn-primary">
                    <span>{hubStr("back_home")}</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="hub-btn hub-btn-ghost">
                    <span>{resolveI18n("ecosystem", "contact_us_btn", language)}</span>
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <MainFooter />
    </div>
  );
}
