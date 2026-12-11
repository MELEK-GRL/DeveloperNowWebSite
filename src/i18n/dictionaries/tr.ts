import type { Dictionary } from "./en";

/** Turkish site copy. Must match the shape of en.ts. */
const tr: Dictionary = {
  meta: {
    title: "DeveloperNow — Melek Gürel'in dijital ürünleri",
    description:
      "DeveloperNow, Melek Gürel'in bağımsız ürün stüdyosudur: Health Tracker AI ve Manifest, uçtan uca tasarlanıp geliştirilen ve sürdürülen, Google Play'de yayında olan mobil uygulamalar.",
    ogAlt: "DeveloperNow — Melek Gürel'in bağımsız dijital ürünleri",
  },
  a11y: {
    skipToContent: "İçeriğe geç",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    mainNav: "Ana menü",
    language: "Dil",
    switchTo: "Switch to English",
    previous: "Önceki ekran görüntüleri",
    next: "Sonraki ekran görüntüleri",
    opensInNewTab: "(yeni sekmede açılır)",
    appIcon: "{name} uygulama ikonu",
  },
  nav: {
    products: "Ürünler",
    engineering: "Mühendislik",
    vision: "Vizyon",
    founder: "Kurucu",
    contact: "İletişim",
  },
  hero: {
    eyebrow: "Bağımsız ürün stüdyosu · İzmir, Türkiye",
    title: "Günlük Hayatı Kolaylaştıran Dijital Ürünler Geliştiriyorum.",
    subtitle:
      "Sağlık teknolojisi, kişisel gelişim ve ölçeklenebilir yazılımın kesişiminde mobil ürünler geliştiren bağımsız yazılım geliştirici.",
    explore: "{name} uygulamasını keşfet",
    founderLine: "Melek Gürel tarafından bağımsız olarak geliştirildi.",
    facts: [
      { value: "2", label: "mobil uygulama Google Play'de yayında" },
      { value: "2", label: "farklı backend yayında: Node.js ve .NET" },
      { value: "1", label: "kurucu; tasarım, kod ve operasyon tek elde" },
    ],
    previewLabel: "Uygulama önizlemeleri",
  },
  founder: {
    eyebrow: "Kurucu hakkında",
    title: "Tek geliştirici, ürünün tamamı.",
    paragraphs: [
      "Ben Melek Gürel; İzmir'de yaşayan bağımsız bir yazılım geliştirici ve ürün kurucusuyum. DeveloperNow, kendi dijital ürünlerimi tasarladığım, geliştirdiğim ve sürdürdüğüm yer — ilk fikirden insanların telefonunda çalışan sürüme kadar.",
      "Mobil tarafta React Native, arka planda ise kendim yazıp işlettiğim Node.js ve .NET servisleriyle çalışıyorum. Gerçekten işe yarayan, yayından sonra da güvenilir kalan ve çalıştırması pahalılaşmadan büyüyebilen ürünler çıkarmayı önemsiyorum.",
    ],
    ownsTitle: "Uçtan uca üstlendiğim işler",
    owns: [
      { title: "Ürün fikri", text: "Gerçek bir günlük ihtiyacı bulup odaklı bir ürüne dönüştürmek." },
      { title: "Mobil geliştirme", text: "React Native ve TypeScript ile, Google Play'de yayınlanan uygulamalar." },
      { title: "Backend geliştirme", text: "Her uygulamayı çalıştıran Node.js / Express ve .NET servisleri." },
      { title: "API mimarisi", text: "REST API'ler, API gateway ve net servis sınırları." },
      { title: "Veritabanı entegrasyonu", text: "Ürüne göre tasarlanmış MongoDB ve PostgreSQL veri modelleri." },
      { title: "Yayın ve bakım", text: "Konteyner tabanlı sürümler, sağlık kontrolleri ve sürekli güncellemeler." },
      { title: "Ürün iyileştirme", text: "Kullanım ve geri bildirimle şekillenen düzenli sürümler." },
    ],
    role: "Bağımsız Yazılım Geliştirici ve Ürün Kurucusu",
  },
  products: {
    eyebrow: "Ürünler",
    title: "Gerçek uygulamalar, Google Play'de yayında.",
    intro:
      "Her ürün bağımsız olarak tasarlanıyor, geliştiriliyor ve sürdürülüyor — mobil uygulama, backend ve altyapı dahil.",
    featuresLabel: "Neler yapar",
    techLabel: "Teknoloji",
    screenshotsLabel: "Ekran görüntüleri",
    playCta: "Google Play",
    availableOn: "Hemen indirin",
  },
  engineering: {
    eyebrow: "Teknoloji ve Mühendislik",
    title: "Sadece yayınlanmak için değil, sürdürülmek için tasarlandı.",
    intro:
      "İki ürün de aynı ilkeleri izliyor: tipli bir React Native istemcisi, net ayrılmış bir API katmanı ve tek bir kişinin güvenle işletebileceği konteyner tabanlı servisler.",
    pillars: [
      {
        key: "mobile",
        title: "React Native ile mobil",
        text: "TypeScript ile yazılmış, hafif durum yönetimi (Zustand), native navigasyon, yerel hatırlatmalar ve anlık bildirimler içeren çapraz platform uygulamalar.",
      },
      {
        key: "api",
        title: "Backend API mimarisi",
        text: "Node.js / Express ile REST API'ler ve YARP API gateway arkasında, OpenAPI ile belgelenmiş .NET 9 mikroservisleri.",
      },
      {
        key: "data",
        title: "Veritabanı yönetimi",
        text: "Doküman yapısındaki sağlık kayıtları için MongoDB ve Mongoose; ilişkisel veriler için PostgreSQL ve Entity Framework Core.",
      },
      {
        key: "security",
        title: "Kimlik doğrulama ve güvenlik",
        text: "JWT tabanlı oturumlar, bcrypt ile şifre hash'leme, Google ile giriş, e-posta doğrulama, Helmet başlıkları ve istek sınırlama.",
      },
      {
        key: "deploy",
        title: "Konteyner tabanlı yayın",
        text: "Her servis, sağlık kontrolleri ve yeniden başlatma politikalarıyla, kod olarak yapılandırılmış bir Docker imajı olarak yayınlanır.",
      },
      {
        key: "quality",
        title: "Kalite ve sürdürülebilirlik",
        text: "TypeScript, ESLint, Jest ve xUnit ile otomatik testler ve iki uygulama için sürümlü yayınlar.",
      },
    ],
    diagram: {
      title: "Ürünler nasıl bir araya geliyor",
      layers: [
        { label: "Mobil uygulamalar", detail: "React Native · TypeScript" },
        { label: "API katmanı", detail: "REST · JWT · API gateway" },
        { label: "Servisler", detail: "Node.js · .NET mikroservisleri" },
        { label: "Veri", detail: "MongoDB · PostgreSQL" },
      ],
    },
    infra: {
      title: "Altyapı: bugün ve sonrası",
      todayLabel: "Bugün",
      today:
        "İki backend de Railway üzerinde Docker konteynerleri olarak çalışıyor; bu, ürünler büyürken operasyonu sade tutuyor.",
      nextLabel: "Sonraki adım",
      next:
        "Kullanım arttıkça hedef, ölçeklenebilir ve yönetilen bir bulut altyapısına — örneğin AWS servislerine — geçmek; maliyet verimliliğini temel bir mühendislik gereksinimi olarak ele almak.",
      goals: [
        "Servis bazında net maliyet görünürlüğü",
        "Talebe göre ölçeklenen konteynerler",
        "Yedeklemeli, yönetilen veritabanları",
        "İlk günden izleme ve uyarı",
      ],
    },
  },
  vision: {
    eyebrow: "Ürün vizyonu",
    title: "Kalıcı olmak için yapılmış, işe yarayan ürünler.",
    intro:
      "Uzun vadeli hedef açık: büyüyen kullanıcı topluluklarına hizmet edebilecek bağımsız dijital ürünler geliştirmek ve sürdürmek — özenle, sürdürülebilir biçimde ve herkese açık uygulama mağazalarında.",
    principles: [
      { key: "accessibility", title: "Erişilebilirlik", text: "Açık bir dil, okunaklı arayüzler ve çok dilli uygulamalarla daha fazla insanın rahatça kullanabilmesi." },
      { key: "useful", title: "İşe yarayan deneyimler", text: "Her özellik gerçek bir günlük sorunu çözmeli, kalabalık yaratmamalı." },
      { key: "reliable", title: "Güvenilir altyapı", text: "Her gün dönülen ürünler, ayakta kalan servisler ve güvende tutulan veriler ister." },
      { key: "sustainable", title: "Sürdürülebilir geliştirme", text: "Odaklı tek bir geliştiricinin yıllarca sürdürebileceği bir tempo ve mimari." },
      { key: "scalable", title: "Ölçeklenebilir mimari", text: "Büyümeye alan bırakan servis sınırları ve konteyner tabanlı yayın." },
      { key: "improvement", title: "Sürekli iyileştirme", text: "Uygulamaların gerçek kullanımından beslenen sık ve özenli sürümler." },
    ],
  },
  contact: {
    eyebrow: "İletişim",
    title: "Konuşalım.",
    text: "Ürünler, iş birliği ya da başka herhangi bir konuda sizden haber almaktan memnuniyet duyarım.",
    email: "E-posta",
    linkedin: "LinkedIn",
    github: "GitHub",
    location: "Konum",
    appsTitle: "Uygulamalar",
  },
  footer: {
    rights: "Tüm hakları saklıdır.",
    note: "DeveloperNow, Melek Gürel'in bağımsız olarak yazılım tasarlayıp yayınladığı addır. Kayıtlı bir şirket değildir.",
    trademark: "Google Play ve Google Play logosu Google LLC'nin ticari markalarıdır.",
    backToTop: "Başa dön",
  },
  notFound: {
    title: "Sayfa bulunamadı",
    text: "Aradığınız sayfa mevcut değil ya da taşınmış.",
    home: "Ana sayfaya dön",
  },
};

export default tr;
