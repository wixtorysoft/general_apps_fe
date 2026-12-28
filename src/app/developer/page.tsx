"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MainNavbar } from "@/components/MainNavbar";
import { MainFooter } from "@/components/MainFooter";
import { useLanguage } from "@/context/LanguageContext";
import {
  Mail,
  MapPin,
  Globe,
  ExternalLink,
  Code,
  Copy,
  Check,
  Lock,
  Zap,
  Cpu,
  Layers,
  BookOpen,
  Sparkles,
  MessageSquare,
  Terminal,
  ArrowRight,
} from "lucide-react";
import { resolveI18n } from "@/i18n";
import {
  FadeIn,
  Reveal,
  PageHero,
  SectionHeading,
  WindowShell,
  appAccentStyle,
} from "@/components/hub/HubPrimitives";

import { LanguageCode } from "@/data/translations";

export default function DeveloperPage() {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const devI18n: Record<string, Record<LanguageCode, string>> = {
    hero_badge: {
      tr: "Geliştirici & Sistem Mimarı", en: "Developer & System Architect", it: "Sviluppatore & Architetto di Sistema", pt: "Desenvolvedor & Arquiteto de Sistemas",
      es: "Desarrollador & Arquitecto de Sistemas", fr: "Développeur & Architecte Système", de: "Entwickler & Systemarchitekt", ru: "Разработчик и Архитектор Систем",
      ja: "開発者＆システムアーキテクト", zh: "核心开发者与系统架构师", ar: "مطور ومهندس معماري للنظم"
    },
    hero_role: {
      tr: "Senior Software Engineer & Wixtory Kurucusu", en: "Senior Software Engineer & Founder of Wixtory", it: "Senior Software Engineer & Fondatore di Wixtory", pt: "Engenheiro de Software Sênior & Fundador da Wixtory",
      es: "Ingeniero de Software Senior & Fundador de Wixtory", fr: "Ingénieur Logiciel Senior & Fondateur de Wixtory", de: "Senior Software Engineer & Gründer von Wixtory", ru: "Ведущий Инженер-Программист и Основатель Wixtory",
      ja: "シニアソフトウェアエンジニア＆Wixtory創設者", zh: "资深软件工程师兼 Wixtory 创始人", ar: "مهندس برمجيات أول ومؤسس Wixtory"
    },
    hero_bio: {
      tr: "Gizlilik öncelikli yerel mimariler, modern Flutter mobil deneyimleri ve kurumsal Spring Boot sistemleri inşa eden yazılım mühendisi.",
      en: "Architecting privacy-first on-device mobile applications with modern Flutter performance and resilient Spring Boot backends.",
      it: "Progetta applicazioni mobili con privacy locale prioritaria, alte prestazioni Flutter e backend Spring Boot resilienti.",
      pt: "Desenvolve aplicativos móveis com foco em privacidade local, alta performance em Flutter e backends robustos em Spring Boot.",
      es: "Diseña aplicaciones móviles con privacidad local garantizada, alto rendimiento en Flutter y backends sólidos en Spring Boot.",
      fr: "Conçoit des applications mobiles axées sur la confidentialité locale, des performances Flutter de pointe et des backends Spring Boot résilients.",
      de: "Entwickelt datenschutzorientierte On-Device-Apps mit modernem Flutter und robusten Spring Boot-Microservices.",
      ru: "Проектирует мобильные приложения с приоритетом приватности на Flutter и надежные микросервисы на Spring Boot.",
      ja: "端末内完結のプライバシー最優先設計、最新Flutterによる俊敏な動作、堅牢なSpring Bootバックエンドを構築。",
      zh: "专注于隐私至上的设备端架构、原生级流畅的现代 Flutter 移动体验以及高可用 Spring Boot 企业微服务体系。",
      ar: "هندسة تطبيقات جوال تركز على الخصوصية المحلية وأداء فلاتر فائق مع خلفيات برمجية قوية بـ Spring Boot."
    },
    email_label: {
      tr: "E-Posta", en: "Email", it: "Email", pt: "E-mail",
      es: "Correo", fr: "E-mail", de: "E-Mail", ru: "Эл. почта",
      ja: "メールアドレス", zh: "电子邮箱", ar: "البريد الإلكتروني"
    },
    copy_label: {
      tr: "Kopyala", en: "Copy", it: "Copia", pt: "Copiar",
      es: "Copiar", fr: "Copier", de: "Kopieren", ru: "Копировать",
      ja: "コピー", zh: "复制", ar: "نسخ"
    },
    copied_label: {
      tr: "Kopyalandı", en: "Copied", it: "Copiato", pt: "Copiado",
      es: "Copiado", fr: "Copié", de: "Kopiert", ru: "Скопировано",
      ja: "コピー完了", zh: "已复制", ar: "تم النسخ"
    },
    location_label: {
      tr: "Konum", en: "Location", it: "Posizione", pt: "Localização",
      es: "Ubicación", fr: "Localisation", de: "Standort", ru: "Местоположение",
      ja: "拠点", zh: "所在地", ar: "الموقع"
    },
    portal_label: {
      tr: "Resmi Web Portalı", en: "Official Web Portal", it: "Portale Web Ufficiale", pt: "Portal Web Oficial",
      es: "Portal Web Oficial", fr: "Portail Web Officiel", de: "Offizielles Webportal", ru: "Официальный Веб-Портал",
      ja: "公式ウェブポータル", zh: "官方网络门户", ar: "البوابة الإلكترونية الرسمية"
    },
    apps_heading: {
      tr: "Geliştirilen Uygulamalar", en: "Developed Applications", it: "Applicazioni Sviluppate", pt: "Aplicativos Desenvolvidos",
      es: "Aplicaciones Desarrolladas", fr: "Applications Développées", de: "Entwickelte Anwendungen", ru: "Разработанные Приложения",
      ja: "開発アプリケーション", zh: "已开发旗舰应用矩阵", ar: "التطبيقات المطورة"
    },
    apps_desc: {
      tr: "Wixtory ekosisteminde aktif olarak geliştirilen, sıfır-üyelik ve %100 yerel gizlilik mimarisiyle çalışan 4 amiral mobil uygulama:",
      en: "The 4 flagship mobile applications actively architected and published under the Wixtory ecosystem:",
      it: "Le 4 applicazioni mobili di punta sviluppate nell'ecosistema Wixtory con zero account e privacy locale al 100%:",
      pt: "Os 4 aplicativos móveis emblemáticos desenvolvidos no ecossistema Wixtory com zero contas e 100% de privacidade local:",
      es: "Las 4 aplicaciones móviles emblemáticas desarrolladas en el ecosistema Wixtory sin cuentas y con 100% de privacidad local:",
      fr: "Les 4 applications mobiles phares développées dans l'écosystème Wixtory sans compte et avec une confidentialité locale à 100% :",
      de: "Die 4 Flaggschiff-Apps im Wixtory-Ökosystem, entwickelt ohne Kontozwang und mit 100% lokalem Datenschutz:",
      ru: "4 флагманских мобильных приложения экосистемы Wixtory, созданных без регистрации со 100% локальной защитой данных:",
      ja: "Wixtoryエコシステムのもとで開発された、会員登録不要・端末内プライバシー100%の4大フラッグシップアプリ：",
      zh: "Wixtory 生态系统自主设计研发的 4 大旗舰移动应用，践行零注册、100% 设备端离线隐私架构：",
      ar: "التطبيقات الأربعة الرائدة المطورة في منظومة Wixtory بدون تسجيل وخصوصية محلية بنسبة 100%:"
    },
    explore_app_hub: {
      tr: "Uygulama Sayfasını İncele", en: "Explore App Hub", it: "Esplora Hub App", pt: "Explorar Hub de Apps",
      es: "Explorar Centro de Apps", fr: "Explorer le Hub de l'App", de: "App-Hub Erkunden", ru: "Перейти к Приложению",
      ja: "アプリ詳細を見る", zh: "查看应用详情", ar: "استعراض تفاصيل التطبيق"
    },
    vision_heading: {
      tr: "Mühendislik Vizyonu", en: "Engineering Vision", it: "Visione Ingegneristica", pt: "Visão de Engenharia",
      es: "Visión de Ingeniería", fr: "Vision Ingénierie", de: "Engineering-Vision", ru: "Инженерное Видение",
      ja: "エンジニアリングビジョン", zh: "核心工程哲学与架构愿景", ar: "رؤية الهندسة البرمجية"
    },
    vision_desc: {
      tr: "Wixtory ekosisteminde geliştirilen tüm ürünler, aşağıdaki 4 değişmez mühendislik ilkesi doğrultusunda inşa edilmektedir:",
      en: "Every product developed under the Wixtory brand adheres strictly to the following 4 foundational engineering pillars:",
      it: "Ogni prodotto dell'ecosistema Wixtory è realizzato secondo i seguenti 4 pilastri ingegneristici fondamentali:",
      pt: "Todos os produtos desenvolvidos no ecossistema Wixtory seguem rigorosamente estes 4 pilares de engenharia:",
      es: "Cada producto desarrollado en el ecosistema Wixtory cumple estrictamente estos 4 pilares fundamentales de ingeniería:",
      fr: "Chaque produit développé dans l'écosystème Wixtory adhère rigoureusement à ces 4 piliers d'ingénierie fondamentaux :",
      de: "Jedes im Wixtory-Ökosystem entwickelte Produkt folgt strikt diesen 4 grundlegenden Engineering-Säulen:",
      ru: "Каждый продукт экосистемы Wixtory создается в строгом соответствии с 4 фундаментальными инженерными принципами:",
      ja: "Wixtoryエコシステムのすべての製品は、以下の4つの不変のエンジニアリング原則に基づいて設計されています：",
      zh: "Wixtory 生态系统旗下的所有产品与技术组件，均严格恪守以下 4 大核心工程基石：",
      ar: "كل منتج يتم تطويره في منظومة Wixtory يلتزم بدقة بالمبادئ الهندسية الأربعة التالية:"
    },
    app_lang_badge: {
      tr: "Kelime & Dil Öğrenimi", en: "Vocabulary & Language", it: "Vocabolario & Lingue", pt: "Vocabulário & Idiomas",
      es: "Vocabulario & Idiomas", fr: "Vocabulaire & Langues", de: "Vokabeln & Sprachen", ru: "Словарный Запас и Языки",
      ja: "語彙＆言語学習", zh: "词汇与多语言启蒙", ar: "المفردات وتعلم اللغات"
    },
    app_lang_desc: {
      tr: "Oyunlaştırılmış aralıklı tekrar sistemi (SRS), 5+ küresel dil desteği, etkileşimli testler ve %100 yerel çevrimdışı ilerleme takibi.",
      en: "Gamified spaced repetition system (SRS), 5+ global languages, interactive quizzes, and 100% on-device offline progress tracking.",
      it: "Sistema a ripetizione spaziata (SRS) con giochi, oltre 5 lingue globali, quiz interattivi e monitoraggio progressi 100% offline.",
      pt: "Sistema gamificado de repetição espaçada (SRS), mais de 5 idiomas, quizzes interativos e progresso 100% offline no dispositivo.",
      es: "Sistema gamificado de repetición espaciada (SRS), más de 5 idiomas, cuestionarios interactivos y progreso 100% local sin conexión.",
      fr: "Système de répétition espacée (SRS) ludifié, 5+ langues, quiz interactifs et suivi des progrès 100% hors ligne sur l'appareil.",
      de: "Gamifiziertes SRS-Wiederholungssystem, 5+ Sprachen, interaktive Quizze und 100% lokales Offline-Lernen.",
      ru: "Геймифицированная система интервальных повторений (SRS), 5+ языков, тесты и 100% локальное отслеживание прогресса.",
      ja: "ゲーム感覚の間隔反復学習（SRS）、5カ国語以上の対応、インタラクティブクイズ、100%完全オフライン進行管理。",
      zh: "游戏化间隔重复记忆系统（SRS），支持 5+ 种全球语言，交互式词汇闯关，100% 设备端完全离线追踪进度。",
      ar: "نظام تكرار متباعد شيق (SRS) مع دعم أكثر من 5 لغات واختبارات تفاعلية ومتابعة للتقدم بدون اتصال بنسبة 100%."
    },
    app_domain_badge: {
      tr: "Alan Adı Sorgulama & Portföy", en: "Domain Search & Portfolio", it: "Ricerca Domini & Portfolio", pt: "Busca de Domínios & Portfólio",
      es: "Búsqueda de Dominios & Portafolio", fr: "Recherche de Domaines & Portefeuille", de: "Domain-Suche & Portfolio", ru: "Поиск Доменов и Портфолио",
      ja: "ドメイン検索＆ポートフォリオ", zh: "域名查询与资产管理", ar: "البحث عن النطاقات والمحفظة"
    },
    app_domain_desc: {
      tr: "Gerçek zamanlı alan adı müsaitlik kontrolü, çoklu uzantı sorgulama ve yerel favori portföy takip asistanı.",
      en: "Real-time domain availability check, multi-extension search, and local favorite portfolio tracking assistant.",
      it: "Verifica disponibilità domini in tempo reale, ricerca multi-estensione e assistente portfolio preferiti locale.",
      pt: "Verificação de disponibilidade de domínios em tempo real, busca multi-extensão e assistente de portfólio local.",
      es: "Consulta en tiempo real de disponibilidad de dominios, búsqueda multi-extensión y gestor de dominios favoritos local.",
      fr: "Vérification en temps réel de la disponibilité des domaines, recherche multi-extensions et suivi de portefeuille local.",
      de: "Echtzeit-Domainverfügbarkeitsprüfung, Multi-Erweiterungssuche und lokaler Favoriten-Portfolio-Assistent.",
      ru: "Проверка доступности доменов в реальном времени, мульти-расширенный поиск и локальный трекер избранного.",
      ja: "リアルタイムドメイン空き状況確認、複数拡張子の一括検索、端末内完結のドメイン資産管理。",
      zh: "实时顶级域名注册状态毫秒级查询，多后缀批量检索与本地安全资产监控。",
      ar: "فحص فوري لتوفر النطاقات مع بحث متعدد الامتدادات ومساعد محلي لمتابعة المحفظة المفضلة."
    },
    app_astro_badge: {
      tr: "Astroloji & Stil Stüdyosu (Yakında)", en: "Astrology & Style Studio (Coming Soon)", it: "Astrologia & Studio di Stile (In Arrivo)", pt: "Astrologia & Estúdio de Estilo (Em Breve)",
      es: "Astrología & Estudio de Estilo (Próximamente)", fr: "Astrologie & Studio de Style (Bientôt)", de: "Astrologie & Style-Studio (Demnächst)", ru: "Астрология и Студия Стиля (Скоро)",
      ja: "占星術＆スタイルスタジオ（近日公開）", zh: "星座与美学生活馆（即将上线）", ar: "علم الفلك واستوديو الأناقة (قريباً)"
    },
    app_astro_desc: {
      tr: "7 periyotlu derinlikli burç analizleri, tırnak sanatı (nail art) modelleri, mücevher ilhamı ve kozmik yaşam rehberi. Çok yakında yayında!",
      en: "7-period in-depth horoscope analysis, cosmic nail art designs, jewelry inspiration, and celestial lifestyle guide. Launching soon!",
      it: "Oroscopo dettagliato in 7 periodi temporali, nail art zodiacale, ispirazione gioielli e guida lifestyle cosmica. In arrivo!",
      pt: "Análises de horóscopo em 7 períodos, nail art cósmica, joias e guia de estilo de vida celestial. Em breve!",
      es: "Horóscopo detallado en 7 períodos, arte de uñas cósmico, joyería y guía de estilo de vida celestial. ¡Próximamente!",
      fr: "Horoscope sur 7 périodes, nail art cosmique, bijoux et guide lifestyle céleste. Bientôt disponible !",
      de: "Tiefgründige Horoskope über 7 Zeiträume, Nail-Art-Kataloge, Schmuckinspiration und kosmischer Lifestyle. Demnächst verfügbar!",
      ru: "Подробный гороскоп на 7 периодов, идеи маникюра по знакам зодиака, украшения и космический гид стиля. Скоро!",
      ja: "7つの時間軸で届く深層星座占い、星空モチーフのネイルアート、ジュエリー提案、コズミックライフガイド。間もなくリリース！",
      zh: "7 个精细时间跨度的深度星座星盘分析，按星象推荐美甲设计与轻奢配饰灵感，引领先锋美学生活。即将正式推出！",
      ar: "تحليلات أبراج عميقة لـ 7 فترات ونماذج أظافر مستوحاة من الأبراج ومجوهرات ودليل حياة فلكي. قريباً جداً!"
    },
    app_excuse_badge: {
      tr: "Akıllı Bahane & Sosyal Kurtarıcı (Yakında)", en: "Smart Excuse & Social Lifesaver (Coming Soon)", it: "Scuse Intelligenti & Salvavita Sociale (In Arrivo)", pt: "Desculpas Inteligentes & Salva-Vidas Social (Em Breve)",
      es: "Excusas Inteligentes & Salvavidas Social (Próximamente)", fr: "Excuses Intelligentes & Sauvegarde Sociale (Bientôt)", de: "Clevere Ausreden & Sozialer Retter (Demnächst)", ru: "Умные Отговорки и Социальный Спасатель (Скоро)",
      ja: "スマート言い訳＆ソーシャルライフセーバー（近日公開）", zh: "AI 智能借口与社交救急助手（即将上线）", ar: "أعذار ذكية ومنقذ للمواقف الاجتماعية (قريباً)"
    },
    app_excuse_desc: {
      tr: "Beklenmedik krizler, geç kalmalar ve zorlu sosyal durumlar için mizahi ve zeki yanıtlar üreten yapay zeka asistanı. Çok yakında yayında!",
      en: "AI-powered quick social excuse assistant generating clever, contextual, and polite responses for awkward moments. Launching soon!",
      it: "Assistente IA per generare scuse brillanti, contestuali ed educate per imprevisti e momenti imbarazzanti. In arrivo!",
      pt: "Assistente de IA para criar desculpas inteligentes, contextuais e elegantes para situações constrangedoras. Em breve!",
      es: "Asistente con IA para generar excusas ingeniosas, contextuales y educadas para momentos incómodos. ¡Próximamente!",
      fr: "Assistant IA générant des réponses spirituelles, contextuelles et polies face aux situations délicates. Bientôt !",
      de: "KI-Assistent für clevere, kontextbezogene und höfliche Antworten in ungemütlichen sozialen Momenten. Demnächst!",
      ru: "ИИ-ассистент, создающий остроумные, вежливые и правдоподобные ответы для неловких социальных ситуаций. Скоро!",
      ja: "気まずい瞬間や予期せぬピンチに役立つ、文脈に応じた機転の利く言い訳をAIが即座に生成。間もなくリリース！",
      zh: "应对突发社交危机、晚点迟到与尴尬局面的 AI 智能救急助手，生成幽默得体的高情商回复。即将正式推出！",
      ar: "مساعد ذكاء اصطناعي لتوليد ردود ذكية ولبقة ومناسبة للسياق للمواقف المحرجة. قريباً جداً!"
    },
    pillar_privacy_title: {
      tr: "Tasarımda Gizlilik & Sıfır Telemetri", en: "Privacy by Design & Zero Telemetry", it: "Privacy by Design & Zero Telemetria", pt: "Privacidade por Design & Zero Telemetria",
      es: "Privacidad por Diseño & Cero Telemetría", fr: "Confidentialité Dès la Conception & Zéro Télémétrie", de: "Privacy by Design & Keine Telemetrie", ru: "Приватность в Архитектуре и Ноль Телеметрии",
      ja: "プライバシーバイデザイン＆ゼロテレメトリ", zh: "设计即隐私与零遥测架构", ar: "الخصوصية في التصميم وتصفير التتبع"
    },
    pillar_privacy_sub: {
      tr: "Privacy-First Mimari", en: "Privacy-First Architecture", it: "Architettura Privacy-First", pt: "Arquitetura Privacy-First",
      es: "Arquitectura Privacy-First", fr: "Architecture Privacy-First", de: "Privacy-First-Architektur", ru: "Архитектура Privacy-First",
      ja: "プライバシーファースト設計", zh: "隐私第一核心架构", ar: "هندسة الخصوصية أولاً"
    },
    pillar_privacy_desc: {
      tr: "Kullanıcı verisi en büyük emanettir. Wixtory çatısı altındaki hiçbir uygulama zorunlu üyelik, profil kaydı veya kimlik bilgisi talep etmez. Arama geçmişi ve tercihler merkezi sunucularda değil, yalnızca kullanıcının kendi cihazında güvenle barındırılır.",
      en: "Zero telemetry and zero accounts. No personal information is ever collected or tracked on remote servers. All queries, learning history, and favorites stay strictly inside the client's local sandbox storage.",
      it: "Zero telemetria e nessun account. Nessun dato personale viene raccolto sui server. Tutte le ricerche e i preferiti risiedono nella memoria locale del dispositivo.",
      pt: "Zero telemetria e sem contas de usuário. Nenhum dado pessoal é coletado em servidores remotos. Todas as buscas e histórico permanecem no dispositivo.",
      es: "Cero telemetría y sin cuentas. No se recopila información personal en servidores remotos. Todas las consultas y favoritos se guardan localmente.",
      fr: "Zéro télémétrie et sans compte utilisateur. Aucune donnée personnelle n'est envoyée vers des serveurs distants. Tout reste sur l'appareil.",
      de: "Keine Telemetrie und kein Kontozwang. Keine persönlichen Daten werden auf Servern gespeichert. Verlauf und Favoriten verbleiben lokal auf dem Gerät.",
      ru: "Нулевая телеметрия и отсутствие учетных записей. Персональные данные никогда не собираются на удаленных серверах. Все сохраняется локально на устройстве.",
      ja: "ゼロテレメトリ＆アカウント不要。リモートサーバーへの個人情報送信は一切行いません。検索履歴や学習進捗は端末内の保護領域にのみ保存されます。",
      zh: "零用户遥测与零强制账号要求。绝不向云端服务器采集或追踪任何个人私密数据，所有的查询记录、学习进度及收藏夹均被严格保存在本地沙盒之中。",
      ar: "صفر تتبع وبدون حسابات إلزامية. لا نجمع أي بيانات شخصية على خوادم بعيدة، ويبقى كل السجل والمفضلة بأمان في جهازك المحلي فقط."
    },
    pillar_perf_title: {
      tr: "Yüksek Performanslı Yerel Arayüzler", en: "High-Performance Native Interfaces", it: "Interfacce Native ad Alte Prestazioni", pt: "Interfaces Nativas de Alto Desempenho",
      es: "Interfaces Nativas de Alto Rendimiento", fr: "Interfaces Natives Haute Performance", de: "Leistungsstarke Native Interfaces", ru: "Высокопроизводительные Нативные Интерфейсы",
      ja: "高性能ネイティブインターフェース", zh: "极致性能原生交互界面", ar: "واجهات أصلية فائقة الأداء"
    },
    pillar_perf_sub: {
      tr: "Performans & Haptik", en: "Performance & Haptics", it: "Prestazioni & Tattilità", pt: "Performance & Háptica",
      es: "Rendimiento & Háptica", fr: "Performance & Haptique", de: "Performance & Haptik", ru: "Производительность и Тактильность",
      ja: "パフォーマンス＆触覚フィードバック", zh: "极致性能与触感微交互", ar: "الأداء والاستجابة اللمسية"
    },
    pillar_perf_desc: {
      tr: "Flutter'ın modern grafik motoru ile iOS ve Android platformlarında tavizsiz akıcılık, fizik tabanlı mikro-etkileşimler, dokunsal (haptic) geri bildirimler ve bellek sızıntılarından arındırılmış kaynak yönetimi.",
      en: "High-performance native interfaces across iOS and Android with spring physics, responsive micro-animations, tactile haptic feedback, and lean memory footprint.",
      it: "Interfacce native fluide su iOS e Android con animazioni basate sulla fisica, feedback aptico e gestione efficiente della memoria.",
      pt: "Interfaces nativas fluidas no iOS e Android com física elástica, micro-animações responsivas, feedback tátil e consumo enxuto de memória.",
      es: "Interfaces nativas fluidas en iOS y Android con física realista, microanimaciones reactivas, respuesta háptica y uso óptimo de memoria.",
      fr: "Interfaces natives fluides sur iOS et Android avec physique dynamique, micro-animations réactives, retour haptique et gestion mémoire allégée.",
      de: "Flüssige native Oberflächen für iOS und Android mit Federphysik, reaktionsschnellen Mikroanimationen, haptischem Feedback und minimalem Speicherbedarf.",
      ru: "Высокопроизводительные интерфейсы для iOS и Android с физикой пружин, отзывчивой анимацией, тактильным откликом и чистой памятью.",
      ja: "iOSとAndroidの双方でFlutterの最新グラフィックパイプラインを駆使し、物理バネ運動、心地よい触覚フィードバック、メモリ効率を追求。",
      zh: "依托 Flutter 现代化底层渲染引擎，在 iOS 和 Android 双端带来丝般顺滑的弹性物理微交互、精准触觉反馈与零内存泄漏的高能资源管理。",
      ar: "واجهات أصلية فائقة الاستجابة عبر iOS و Android مع حركات فيزيائية حيوية وتغذية راجعة لمسية وإدارة ذكية للذاكرة."
    },
    pillar_domain_title: {
      tr: "Tip Güvenli Domain Modelleri & i18n", en: "Type-Safe Domain Enums & i18n", it: "Modelli di Dominio Type-Safe & i18n", pt: "Modelos de Domínio Type-Safe & i18n",
      es: "Modelos de Dominio con Seguridad de Tipos & i18n", fr: "Modèles de Domaine Type-Safe & i18n", de: "Typsichere Domain-Modelle & i18n", ru: "Типобезопасные Модели Домена и i18n",
      ja: "型安全なドメインモデル＆多言語化", zh: "类型安全领域模型与纯净国际化", ar: "نماذج مجالات آمنة برمجياً ودعم لغوي شامل"
    },
    pillar_domain_sub: {
      tr: "Temiz Mimari", en: "Clean Architecture", it: "Clean Architecture", pt: "Clean Architecture",
      es: "Arquitectura Limpia", fr: "Architecture Propre", de: "Clean Architecture", ru: "Чистая Архитектура",
      ja: "クリーンアーキテクチャ", zh: "整洁架构规范", ar: "هندسة برمجية نظيفة"
    },
    pillar_domain_desc: {
      tr: "Sihirli dizgilerden (magic strings) arındırılmış, domain seviyesinde çift yönlü JSON serileştirme garantisi sunan tip güvenli enum mimarisi. 11 dilde UI katmanından bağımsız yerelleştirme.",
      en: "Strict type-safe domain models eliminating magic strings with bidirectional JSON serialization. Decoupled multilingual engine supporting 11 global languages across client and server.",
      it: "Modelli di dominio type-safe senza stringhe magiche con serializzazione JSON bidirezionale. Motore multilingue disaccoppiato in 11 lingue.",
      pt: "Modelos de domínio estritamente tipados eliminando strings mágicas com serialização bidirecional em JSON. Suporte desacoplado a 11 idiomas.",
      es: "Modelos de dominio seguros sin cadenas mágicas y con serialización JSON bidireccional. Motor multilingüe desacoplado con soporte para 11 idiomas.",
      fr: "Modèles de domaine type-safe éliminant les chaînes magiques avec sérialisation JSON bidirectionnelle. Moteur multilingue découplé en 11 langues.",
      de: "Typsichere Domain-Modelle ohne Magic Strings mit bidirektionaler JSON-Serialisierung. Entkoppelte Lokalisierung für 11 globale Sprachen.",
      ru: "Типобезопасные модели предметной области без магических строк с двусторонней сериализацией JSON. Независимый движок локализации на 11 языков.",
      ja: "マジックストリングを完全に排除し、双方向JSONシリアライズを保証する型安全なドメインモデル。UI層から独立した11言語のグローバル展開。",
      zh: "彻底摒弃魔术字符串，在领域驱动设计层面确保双向 JSON 序列化无误差。UI 展示层与多语言引擎彻底解耦，无缝驱动 11 种全球语言。",
      ar: "نماذج بيانات دقيقة تلغي النصوص العشوائية مع دعم موثوق لتسلسل JSON، ومحرك ترجمة مستقل يدعم 11 لغة عالمية."
    },
    pillar_infra_title: {
      tr: "Dayanıklı Mikroservisler & MinIO CDN", en: "Resilient Backend & MinIO CDN", it: "Backend Resiliente & CDN MinIO", pt: "Backend Resiliente & CDN MinIO",
      es: "Backend Resiliente & CDN MinIO", fr: "Backend Résilient & CDN MinIO", de: "Widerstandsfähiges Backend & MinIO CDN", ru: "Надежный Бэкенд и MinIO CDN",
      ja: "高耐久バックエンド＆MinIO CDN", zh: "高可用企业后端与 MinIO CDN", ar: "خلفية برمجية متينة وبنية MinIO CDN"
    },
    pillar_infra_sub: {
      tr: "Ölçeklenebilir Altyapı", en: "Scalable Infrastructure", it: "Infrastruttura Scalabile", pt: "Infraestrutura Escalável",
      es: "Infraestructura Escalable", fr: "Infrastructure Évolutive", de: "Skalierbare Infrastruktur", ru: "Масштабируемая Инфраструктура",
      ja: "スケーラブルなインフラ", zh: "高弹性扩展基础设施", ar: "بنية تحتية قابلة للتوسع"
    },
    pillar_infra_desc: {
      tr: "Spring Boot kurumsal arka uç altyapısı, JWT tabanlı sıfır-güven (zero-trust) mutasyon güvenliği, TLS 1.3 şifreleme ve MinIO nesne depolama ile gecikmesiz yüksek hızlı medya dağıtımı.",
      en: "Enterprise-grade Spring Boot microservices, zero-trust mutation protection, TLS 1.3 communication, and high-speed MinIO object storage CDN delivery.",
      it: "Microservizi aziendali Spring Boot, sicurezza a tolleranza zero con JWT, crittografia TLS 1.3 e distribuzione multimediale ad alta velocità con MinIO CDN.",
      pt: "Microsserviços Spring Boot corporativos, proteção zero-trust com JWT, criptografia TLS 1.3 e entrega rápida de mídia via MinIO CDN.",
      es: "Microservicios Spring Boot de nivel empresarial, protección de mutación de confianza cero con JWT, cifrado TLS 1.3 y distribución rápida de medios con MinIO.",
      fr: "Microservices d'entreprise Spring Boot, sécurité zéro confiance avec JWT, chiffrement TLS 1.3 et diffusion multimédia haute vitesse MinIO CDN.",
      de: "Enterprise Spring Boot Microservices, Zero-Trust-Mutationsschutz mit JWT, TLS 1.3 und MinIO S3-Objektspeicher für verzögerungsfreie Medienauslieferung.",
      ru: "Корпоративные микросервисы Spring Boot, защита мутаций по модели Zero-Trust с JWT, шифрование TLS 1.3 и быстрая доставка медиа через MinIO CDN.",
      ja: "エンタープライズ水準のSpring Bootマイクロサービス、JWTによるゼロトラスト変更保護、TLS 1.3通信、MinIO S3による高速メディア配信。",
      zh: "企业级 Spring Boot 分布式微服务中枢，JWT 零信任安全数据校验体系，全面启用 TLS 1.3 传输加密，依托 MinIO 对象存储集群实现低延迟极速媒体分发。",
      ar: "خدمات مصغرة مؤسسية بـ Spring Boot مع حماية Zero-Trust وتشفير TLS 1.3 وتخزين كائنات MinIO لتوزيع وسائط عالي السرعة وبدون تأخير."
    },
    role_tag: {
      tr: "Kıdemli Yazılım Mühendisi", en: "Senior Software Engineer", it: "Senior Software Engineer", pt: "Engenheiro de Software Sênior",
      es: "Ingeniero de Software Senior", fr: "Ingénieur Logiciel Senior", de: "Senior Software Engineer", ru: "Ведущий инженер-программист",
      ja: "シニアソフトウェアエンジニア", zh: "资深软件工程师", ar: "مهندس برمجيات أول"
    },
    company_tag: {
      tr: "Wixtory Uygulamaları", en: "Wixtory Apps", it: "App Wixtory", pt: "Apps Wixtory",
      es: "Apps Wixtory", fr: "Applications Wixtory", de: "Wixtory Apps", ru: "Приложения Wixtory",
      ja: "Wixtory アプリ", zh: "Wixtory 应用", ar: "تطبيقات Wixtory"
    },
    location_value: {
      tr: "Ankara, Yenimahalle, Türkiye", en: "Ankara, Yenimahalle, Türkiye", it: "Ankara, Yenimahalle, Turchia", pt: "Ancara, Yenimahalle, Turquia",
      es: "Ankara, Yenimahalle, Turquía", fr: "Ankara, Yenimahalle, Turquie", de: "Ankara, Yenimahalle, Türkei", ru: "Анкара, Енимахалле, Турция",
      ja: "アンカラ、イェニマハレ、トルコ", zh: "土耳其 安卡拉 耶尼马哈莱", ar: "أنقرة، يني محلّة، تركيا"
    },
    copy_title: {
      tr: "E-postayı Kopyala", en: "Copy Email", it: "Copia Email", pt: "Copiar E-mail",
      es: "Copiar Correo", fr: "Copier l'E-mail", de: "E-Mail Kopieren", ru: "Скопировать эл. почту",
      ja: "メールアドレスをコピー", zh: "复制电子邮箱", ar: "نسخ البريد الإلكتروني"
    },
    tag_languages: {
      tr: "11 Dil", en: "11 Languages", it: "11 Lingue", pt: "11 Idiomas",
      es: "11 Idiomas", fr: "11 Langues", de: "11 Sprachen", ru: "11 Языков",
      ja: "11言語", zh: "11 种语言", ar: "11 لغة"
    },
    tag_zero_accounts: {
      tr: "Hesapsız", en: "Zero Accounts", it: "Zero Account", pt: "Sem Contas",
      es: "Sin Cuentas", fr: "Sans Compte", de: "Ohne Konto", ru: "Без Аккаунтов",
      ja: "アカウント不要", zh: "零账号", ar: "بدون حسابات"
    },
    tag_domain_search: {
      tr: "Alan Adı Sorgulama", en: "Domain Search", it: "Ricerca Domini", pt: "Busca de Domínios",
      es: "Búsqueda de Dominios", fr: "Recherche de Domaines", de: "Domain-Suche", ru: "Поиск Доменов",
      ja: "ドメイン検索", zh: "域名查询", ar: "البحث عن النطاقات"
    },
    tag_tld_filter: {
      tr: "TLD Filtresi", en: "TLD Filter", it: "Filtro TLD", pt: "Filtro de TLD",
      es: "Filtro TLD", fr: "Filtre TLD", de: "TLD-Filter", ru: "Фильтр TLD",
      ja: "TLDフィルター", zh: "TLD 筛选", ar: "تصفية النطاقات"
    },
    tag_https_api: {
      tr: "HTTPS API", en: "HTTPS API", it: "API HTTPS", pt: "API HTTPS",
      es: "API HTTPS", fr: "API HTTPS", de: "HTTPS-API", ru: "HTTPS API",
      ja: "HTTPS API", zh: "HTTPS API", ar: "واجهة HTTPS API"
    },
    tag_local_cache: {
      tr: "Yerel Önbellek", en: "Local Cache", it: "Cache Locale", pt: "Cache Local",
      es: "Caché Local", fr: "Cache Local", de: "Lokaler Cache", ru: "Локальный Кэш",
      ja: "ローカルキャッシュ", zh: "本地缓存", ar: "ذاكرة محلية"
    },
    tag_seven_horoscopes: {
      tr: "7 Periyotlu Burç", en: "7-Period Horoscopes", it: "Oroscopi in 7 Periodi", pt: "Horóscopos em 7 Períodos",
      es: "Horóscopos de 7 Períodos", fr: "Horoscopes sur 7 Périodes", de: "7-Zeitraum-Horoskope", ru: "Гороскопы на 7 Периодов",
      ja: "7期間ホロスコープ", zh: "7 周期运势", ar: "أبراج بـ 7 فترات"
    },
    tag_nlp_engine: {
      tr: "NLP Motoru", en: "NLP Engine", it: "Motore NLP", pt: "Motor NLP",
      es: "Motor NLP", fr: "Moteur NLP", de: "NLP-Engine", ru: "NLP-Движок",
      ja: "NLPエンジン", zh: "NLP 引擎", ar: "محرك NLP"
    },
    tag_responsive_ui: {
      tr: "Uyumlu Arayüz", en: "Responsive UI", it: "UI Responsiva", pt: "UI Responsiva",
      es: "UI Adaptable", fr: "UI Responsive", de: "Responsive UI", ru: "Адаптивный Интерфейс",
      ja: "レスポンシブUI", zh: "响应式界面", ar: "واجهة متجاوبة"
    }
  };

  const dStr = (key: string) => devI18n[key]?.[language] || devI18n[key]?.en || "";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("wixtoryy@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const applications = [
    {
      id: "language-box",
      name: "Wixtory Language Box",
      badge: dStr("app_lang_badge"),
      description: dStr("app_lang_desc"),
      tags: [
        "Flutter",
        "SQLite",
        dStr("tag_languages"),
        dStr("tag_zero_accounts"),
      ],
      href: "/language-box",
      icon: BookOpen,
      accentColor: "var(--accent-emerald)",
    },
    {
      id: "domain-track",
      name: "Wixtory: Domain Track",
      badge: dStr("app_domain_badge"),
      description: dStr("app_domain_desc"),
      tags: [
        "Flutter",
        dStr("tag_domain_search"),
        dStr("tag_tld_filter"),
        dStr("tag_https_api"),
        dStr("tag_local_cache"),
      ],
      href: "/domain-track",
      icon: Globe,
      accentColor: "var(--accent-sky)",
    },
    {
      id: "astrovibe",
      name: "AstroVibe",
      badge: dStr("app_astro_badge"),
      isComingSoon: true,
      description: dStr("app_astro_desc"),
      tags: [
        "Flutter",
        "Spring Boot",
        "MinIO CDN",
        dStr("tag_seven_horoscopes"),
      ],
      href: "/astrovibe",
      icon: Sparkles,
      accentColor: "var(--accent-rose)",
    },
    {
      id: "excuse",
      name: "Excuse AI",
      badge: dStr("app_excuse_badge"),
      isComingSoon: true,
      description: dStr("app_excuse_desc"),
      tags: [
        "Spring Boot",
        dStr("tag_nlp_engine"),
        "Flutter",
        dStr("tag_responsive_ui"),
      ],
      href: "/excuse",
      icon: MessageSquare,
      accentColor: "var(--accent-amber)",
    },
  ];

  const visionPillars = [
    {
      title: dStr("pillar_privacy_title"),
      subtitle: dStr("pillar_privacy_sub"),
      icon: Lock,
      color: "var(--accent-emerald)",
      description: dStr("pillar_privacy_desc"),
    },
    {
      title: dStr("pillar_perf_title"),
      subtitle: dStr("pillar_perf_sub"),
      icon: Zap,
      color: "var(--accent-sky)",
      description: dStr("pillar_perf_desc"),
    },
    {
      title: dStr("pillar_domain_title"),
      subtitle: dStr("pillar_domain_sub"),
      icon: Cpu,
      color: "var(--accent-violet)",
      description: dStr("pillar_domain_desc"),
    },
    {
      title: dStr("pillar_infra_title"),
      subtitle: dStr("pillar_infra_sub"),
      icon: Layers,
      color: "var(--accent-amber)",
      description: dStr("pillar_infra_desc"),
    },
  ];

  return (
    <div className="hub-page">
      <div className="hub-ambient" aria-hidden="true">
        <span className="hub-orb hub-orb-1" />
        <span className="hub-orb hub-orb-2" />
      </div>

      {/* Ecosystem Hub Top Navbar */}
      <MainNavbar />

      {/* Main Content Area */}
      <main className="hub-main">
        <PageHero
          badge={dStr("hero_badge")}
          icon={<Code size={15} aria-hidden="true" />}
          title="Wixtory"
          subtitle={dStr("hero_role")}
        >
          <p
            style={{
              maxWidth: 640,
              margin: "12px auto 0",
              textAlign: "center",
              fontSize: 15,
              lineHeight: 1.65,
              color: "var(--text-secondary)",
            }}
          >
            {dStr("hero_bio")}
          </p>
        </PageHero>

        <section className="hub-section" style={{ paddingTop: 8 }}>
          <div className="container" style={{ maxWidth: 980 }}>

          {/* Profile & Contact Details Card */}
          <WindowShell
            title="Wixtory"
            url="/developer"
            accentColor="var(--accent-emerald)"
            style={{ marginBottom: 60 }}
          >
            {/* Profile Info Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 28,
                borderBottom: "1px solid var(--border-subtle)",
                paddingBottom: 22,
                flexWrap: "wrap",
              }}
            >
              {/* Avatar Initial Ring */}
              <div
                aria-hidden="true"
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 20,
                  background:
                    "linear-gradient(135deg, var(--primary) 0%, var(--accent-sky) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontSize: 26,
                  fontWeight: 850,
                  boxShadow: "0 10px 24px -4px var(--primary-glow)",
                  flexShrink: 0,
                }}
              >
                W
              </div>

              <div>
                <h2
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "var(--text-main)",
                    marginBottom: 8,
                  }}
                >
                  Wixtory
                </h2>
                <div className="hub-pill-row" style={{ gap: 8 }}>
                  <span className="hub-chip">{dStr("role_tag")}</span>
                  <span
                    className="hub-status"
                    style={{ color: "var(--accent-emerald)" }}
                  >
                    {dStr("company_tag")}
                  </span>
                </div>
              </div>
            </div>

            {/* Structured Developer Information Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 18,
              }}
            >
              {/* Email Card */}
              <div
                className="hub-panel"
                style={{
                  padding: "16px 20px",
                  borderRadius: 18,
                  background: "var(--bg-glass)",
                  boxShadow: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--text-muted)",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {dStr("email_label")}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title={dStr("copy_title")}
                    aria-label={dStr("copy_title")}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: copied
                        ? "var(--accent-emerald)"
                        : "var(--text-muted)",
                      cursor: "pointer",
                      padding: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {copied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    <span>
                      {copied ? dStr("copied_label") : dStr("copy_label")}
                    </span>
                  </button>
                </div>
                <a
                  href="mailto:wixtoryy@gmail.com"
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: "var(--text-main)",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    overflowWrap: "anywhere",
                  }}
                >
                  <Mail
                    size={16}
                    aria-hidden="true"
                    style={{ color: "var(--primary)", flexShrink: 0 }}
                  />
                  <span>wixtoryy@gmail.com</span>
                </a>
              </div>

              {/* Location Card */}
              <div
                className="hub-panel"
                style={{
                  padding: "16px 20px",
                  borderRadius: 18,
                  background: "var(--bg-glass)",
                  boxShadow: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {dStr("location_label")}
                </span>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: "var(--text-main)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <MapPin
                    size={16}
                    aria-hidden="true"
                    style={{ color: "var(--primary)", flexShrink: 0 }}
                  />
                  <span>{dStr("location_value")}</span>
                </div>
              </div>

              {/* Official Website Card */}
              <div
                className="hub-panel"
                style={{
                  padding: "16px 20px",
                  borderRadius: 18,
                  background: "var(--bg-glass)",
                  boxShadow: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {dStr("portal_label")}
                </span>
                <a
                  href="https://www.wixtory.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: "var(--primary)",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Globe size={16} aria-hidden="true" />
                  <span>www.wixtory.com</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </WindowShell>

          {/* Geliştirilen Uygulamalar (Developed Applications) Section */}
          <section style={{ marginBottom: 64 }}>
            <SectionHeading
              align="start"
              title={dStr("apps_heading")}
              subtitle={dStr("apps_desc")}
            />

            <div className="hub-grid-2" style={{ gap: 20 }}>
              {applications.map((app, idx) => {
                const IconComponent = app.icon;
                return (
                  <Reveal
                    key={app.id}
                    index={idx}
                    side={idx % 2 === 0 ? "left" : "right"}
                    style={{ height: "100%" }}
                  >
                    <Link
                      href={app.href}
                      className="hub-card hub-card-hover hub-interactive"
                      style={{
                        ...appAccentStyle(app.accentColor),
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        padding: 24,
                        textDecoration: "none",
                        color: "inherit",
                        height: "100%",
                      }}
                    >
                      <div>
                        {/* Top Row: Icon + Badge */}
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 12,
                            marginBottom: 16,
                          }}
                        >
                          <div className="hub-icon-box">
                            <IconComponent size={22} aria-hidden="true" />
                          </div>
                          <div
                            className="hub-pill-row"
                            style={{
                              gap: 6,
                              justifyContent: "flex-end",
                            }}
                          >
                            {app.isComingSoon && (
                              <span
                                className="hub-status"
                                style={{ color: "var(--accent-amber)" }}
                              >
                                🚀 {t("coming_soon")}
                              </span>
                            )}
                            <span
                              className="hub-status"
                              style={{ color: app.accentColor }}
                            >
                              {app.badge}
                            </span>
                          </div>
                        </div>

                        {/* App Title */}
                        <h3
                          style={{
                            fontSize: 18,
                            fontWeight: 800,
                            color: "var(--text-main)",
                            margin: "0 0 8px",
                          }}
                        >
                          {app.name}
                        </h3>

                        {/* Description */}
                        <p
                          style={{
                            fontSize: 13.5,
                            color: "var(--text-secondary)",
                            lineHeight: 1.6,
                            margin: "0 0 18px",
                          }}
                        >
                          {app.description}
                        </p>
                      </div>

                      {/* Footer Row: Tags + Link Indicator */}
                      <div>
                        <div
                          className="hub-pill-row"
                          style={{ gap: 6, marginBottom: 16 }}
                        >
                          {app.tags.map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="hub-tag"
                              style={{
                                padding: "4px 9px",
                                borderRadius: 8,
                                fontSize: 11.5,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: 13,
                            fontWeight: 700,
                            color: app.accentColor,
                          }}
                        >
                          <span>{dStr("explore_app_hub")}</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Mühendislik Vizyonu (Engineering Vision) Section */}
          <section style={{ marginBottom: 24 }}>
            <SectionHeading
              align="start"
              kickerIcon={<Terminal size={15} aria-hidden="true" />}
              kicker={resolveI18n("navigation", "developer", language)}
              title={dStr("vision_heading")}
              subtitle={dStr("vision_desc")}
            />

            <div className="hub-grid-2" style={{ gap: 20 }}>
              {visionPillars.map((pillar, pIdx) => {
                const PillarIcon = pillar.icon;
                return (
                  <FadeIn
                    key={pIdx}
                    index={pIdx}
                    style={{ height: "100%" }}
                  >
                    <div
                      className="hub-card hub-card-hover"
                      style={{
                        ...appAccentStyle(pillar.color),
                        padding: 24,
                        height: "100%",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          marginBottom: 14,
                        }}
                      >
                        <div
                          className="hub-icon-box"
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: 12,
                          }}
                        >
                          <PillarIcon size={20} aria-hidden="true" />
                        </div>
                        <div>
                          <span
                            className="hub-app-kicker"
                            style={{
                              fontSize: 11.5,
                              display: "block",
                              marginBottom: 2,
                            }}
                          >
                            {pillar.subtitle}
                          </span>
                          <h3
                            style={{
                              fontSize: 16.5,
                              fontWeight: 800,
                              color: "var(--text-main)",
                              margin: 0,
                            }}
                          >
                            {pillar.title}
                          </h3>
                        </div>
                      </div>
                      <p
                        style={{
                          fontSize: 13.5,
                          color: "var(--text-secondary)",
                          lineHeight: 1.65,
                          margin: 0,
                        }}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </section>

          </div>
        </section>
      </main>

      {/* Main Ecosystem Footer */}
      <MainFooter />
    </div>
  );
}
