/**
 * PRODUCT CATALOG — the single place to add or edit products.
 *
 * To add a new app:
 *   1. Put its assets in src/assets/products/<slug>/ (see README → "Images").
 *   2. Import the icon and screenshots below.
 *   3. Add a new object to `products`. Cards, navigation, hero buttons,
 *      contact links and structured data are generated from this list.
 *
 * Only list features and technologies that exist in the app's code.
 */
import type { Product } from "@/types/product";

import healthIcon from "@/assets/products/health-tracker-ai/icon.webp";
import health1 from "@/assets/products/health-tracker-ai/1_lab_results.webp";
import health2 from "@/assets/products/health-tracker-ai/2_home.webp";
import health3 from "@/assets/products/health-tracker-ai/3_vaccines.webp";
import health4 from "@/assets/products/health-tracker-ai/4_medications.webp";
import health5 from "@/assets/products/health-tracker-ai/5_pet_vaccines.webp";
import health6 from "@/assets/products/health-tracker-ai/6_pets.webp";
import health7 from "@/assets/products/health-tracker-ai/7_my_health.webp";
import health8 from "@/assets/products/health-tracker-ai/8_google_sign_in.webp";

import manifestIcon from "@/assets/products/manifest/icon.webp";
import manifest1 from "@/assets/products/manifest/1_home.webp";
import manifest2 from "@/assets/products/manifest/2_affirmation.webp";
import manifest3 from "@/assets/products/manifest/3_manifest.webp";
import manifest4 from "@/assets/products/manifest/4_manifest_board.webp";
import manifest5 from "@/assets/products/manifest/5_ritual.webp";
import manifest6 from "@/assets/products/manifest/6_meditation.webp";
import manifest7 from "@/assets/products/manifest/7_angel_numbers.webp";
import manifest8 from "@/assets/products/manifest/8_hidirellez.webp";

export const products: Product[] = [
  {
    slug: "health-tracker-ai",
    name: "Health Tracker AI",
    category: {
      en: "Digital health · AI-assisted",
      tr: "Dijital sağlık · Yapay zekâ destekli",
    },
    tagline: {
      en: "Your health and your pets' health, organized in one place.",
      tr: "Sizin ve evcil dostlarınızın sağlığı, tek bir yerde.",
    },
    description: {
      en: "Health Tracker AI helps people make sense of their laboratory reports and keep everyday health records in order. Users upload a lab report as a PDF and receive a clear, AI-assisted explanation of each value against its reference range — then track vaccines and medications with reminders, for themselves and for their cats and dogs.",
      tr: "Health Tracker AI, tahlil raporlarını anlamayı ve günlük sağlık kayıtlarını düzenli tutmayı kolaylaştırır. Kullanıcı tahlil raporunu PDF olarak yükler; her değer referans aralığıyla birlikte, yapay zekâ desteğiyle anlaşılır şekilde açıklanır. Aşılar ve ilaçlar hatırlatmalarla takip edilir — hem kişinin kendisi hem de kedi ve köpekleri için.",
    },
    playPackageId: "com.pdfaicli",
    icon: healthIcon,
    accent: "health",
    heroScreenshot: health2,
    features: [
      {
        title: { en: "AI lab report analysis", tr: "Yapay zekâ ile tahlil analizi" },
        description: {
          en: "Upload a PDF lab report; values are extracted and explained with reference ranges and low / normal / high indicators.",
          tr: "PDF tahlil raporu yüklenir; değerler çıkarılır ve referans aralıkları ile düşük / normal / yüksek göstergeleriyle açıklanır.",
        },
      },
      {
        title: { en: "History & comparison", tr: "Geçmiş ve karşılaştırma" },
        description: {
          en: "Recent analyses are kept in a history, and two results can be compared side by side.",
          tr: "Son analizler geçmişte saklanır; iki sonuç yan yana karşılaştırılabilir.",
        },
      },
      {
        title: { en: "Vaccine tracking", tr: "Aşı takibi" },
        description: {
          en: "Record vaccines and doses, and get reminder notifications so nothing is missed.",
          tr: "Aşılar ve dozlar kaydedilir; hatırlatma bildirimleriyle hiçbiri kaçmaz.",
        },
      },
      {
        title: { en: "Medication reminders", tr: "İlaç hatırlatmaları" },
        description: {
          en: "Plan medications and daily doses with on-device reminders.",
          tr: "İlaçlar ve günlük dozlar planlanır, cihaz üzerinde hatırlatılır.",
        },
      },
      {
        title: { en: "Pet health", tr: "Evcil hayvan sağlığı" },
        description: {
          en: "A dedicated space for cats and dogs: veterinary lab report analysis, vaccines and medications.",
          tr: "Kedi ve köpekler için ayrı bir alan: veteriner tahlil analizi, aşılar ve ilaçlar.",
        },
      },
      {
        title: { en: "Secure accounts", tr: "Güvenli hesaplar" },
        description: {
          en: "Email verification, Google Sign-In and token-based authentication; available in English and Turkish.",
          tr: "E-posta doğrulama, Google ile giriş ve token tabanlı kimlik doğrulama; İngilizce ve Türkçe.",
        },
      },
    ],
    tech: [
      {
        label: { en: "Mobile", tr: "Mobil" },
        items: ["React Native", "TypeScript", "Zustand", "React Navigation", "Axios", "Notifee", "Firebase Analytics", "Google Sign-In"],
      },
      {
        label: { en: "Backend", tr: "Backend" },
        items: ["Node.js", "Express 5", "MongoDB · Mongoose", "OpenAI API", "PDF parsing", "JWT · bcrypt", "Helmet", "Rate limiting"],
      },
      {
        label: { en: "Delivery & quality", tr: "Yayın ve kalite" },
        items: ["Docker", "Railway", "Jest", "ESLint"],
      },
    ],
    screenshots: [
      { image: health1, alt: { en: "Lab results analysis screen", tr: "Tahlil sonuçları analiz ekranı" } },
      { image: health2, alt: { en: "Home screen with My Health and pets sections", tr: "Sağlığım ve evcil dostlar bölümlerini gösteren ana ekran" } },
      { image: health3, alt: { en: "Vaccine tracking screen", tr: "Aşı takip ekranı" } },
      { image: health4, alt: { en: "Medication reminders screen", tr: "İlaç hatırlatma ekranı" } },
      { image: health5, alt: { en: "Pet vaccines screen", tr: "Evcil hayvan aşıları ekranı" } },
      { image: health6, alt: { en: "Pets overview screen", tr: "Evcil dostlar genel ekranı" } },
      { image: health7, alt: { en: "My Health overview screen", tr: "Sağlığım genel ekranı" } },
      { image: health8, alt: { en: "Sign-in screen with Google Sign-In", tr: "Google ile giriş ekranı" } },
    ],
    note: {
      en: "Health Tracker AI provides informational summaries and does not replace professional medical or veterinary advice.",
      tr: "Health Tracker AI bilgilendirme amaçlı özetler sunar; profesyonel tıbbi veya veteriner değerlendirmesinin yerini tutmaz.",
    },
  },
  {
    slug: "manifest",
    name: "Manifest",
    category: {
      en: "Personal development · Wellbeing",
      tr: "Kişisel gelişim · İyi oluş",
    },
    tagline: {
      en: "A calm daily space to set intentions and stay with them.",
      tr: "Niyet belirlemek ve ona bağlı kalmak için sakin, günlük bir alan.",
    },
    description: {
      en: "Manifest helps people build a more intentional daily routine. Users write their intention, choose an affirmation, create a personal Manifest Board and return to it through rituals, guided meditation and gentle reminders — in a mobile experience designed to feel calm and personal.",
      tr: "Manifest, daha bilinçli bir günlük rutin oluşturmaya yardımcı olur. Kullanıcı niyetini yazar, olumlamasını seçer, kişisel Manifest Panosunu oluşturur ve ritüeller, rehberli meditasyon ve nazik hatırlatmalarla ona geri döner — sakin ve kişisel hissettiren bir mobil deneyimde.",
    },
    playPackageId: "com.manifestappcli",
    icon: manifestIcon,
    accent: "manifest",
    heroScreenshot: manifest1,
    features: [
      {
        title: { en: "Intentions & affirmations", tr: "Niyetler ve olumlamalar" },
        description: {
          en: "Write a daily manifest and pick affirmations that keep the intention visible on the home screen.",
          tr: "Günlük manifest yazılır ve niyeti ana ekranda görünür tutan olumlamalar seçilir.",
        },
      },
      {
        title: { en: "Manifest Board", tr: "Manifest Panosu" },
        description: {
          en: "A personal vision board built from images and words, shareable as a card.",
          tr: "Görsel ve sözcüklerden oluşan kişisel bir vizyon panosu; kart olarak paylaşılabilir.",
        },
      },
      {
        title: { en: "Rituals & meditation", tr: "Ritüeller ve meditasyon" },
        description: {
          en: "Guided rituals and audio meditation sessions for a short, focused daily moment.",
          tr: "Kısa ve odaklı bir günlük an için rehberli ritüeller ve sesli meditasyon.",
        },
      },
      {
        title: { en: "Mood journal", tr: "Duygu günlüğü" },
        description: {
          en: "Track how you feel over time with a simple, private mood log.",
          tr: "Basit ve kişisel bir duygu kaydıyla zaman içindeki hislerinizi takip edin.",
        },
      },
      {
        title: { en: "Daily inspiration", tr: "Günlük ilham" },
        description: {
          en: "Daily tarot, numerology and angel numbers, plus seasonal traditions such as Hıdırellez.",
          tr: "Günlük tarot, numeroloji ve melek sayıları; Hıdırellez gibi mevsimsel gelenekler.",
        },
      },
      {
        title: { en: "Reminders in three languages", tr: "Üç dilde hatırlatmalar" },
        description: {
          en: "Push notifications and gentle reminders; available in English, Turkish and Korean.",
          tr: "Anlık bildirimler ve nazik hatırlatmalar; İngilizce, Türkçe ve Korece.",
        },
      },
    ],
    tech: [
      {
        label: { en: "Mobile", tr: "Mobil" },
        items: ["React Native", "TypeScript", "Zustand", "Reanimated", "React Navigation", "Firebase Cloud Messaging", "Notifee", "Google Sign-In"],
      },
      {
        label: { en: "Backend", tr: "Backend" },
        items: [".NET 9 · ASP.NET Core", "5 microservices", "YARP API Gateway", "Entity Framework Core", "PostgreSQL 16", "JWT", "Swagger / OpenAPI"],
      },
      {
        label: { en: "Delivery & quality", tr: "Yayın ve kalite" },
        items: ["Docker", "Docker Compose", "Railway", "xUnit"],
      },
    ],
    screenshots: [
      { image: manifest1, alt: { en: "Manifest home screen", tr: "Manifest ana ekranı" } },
      { image: manifest2, alt: { en: "Affirmation screen", tr: "Olumlama ekranı" } },
      { image: manifest3, alt: { en: "Write your manifest screen", tr: "Manifest yazma ekranı" } },
      { image: manifest4, alt: { en: "Manifest Board screen", tr: "Manifest Panosu ekranı" } },
      { image: manifest5, alt: { en: "Ritual screen", tr: "Ritüel ekranı" } },
      { image: manifest6, alt: { en: "Meditation screen", tr: "Meditasyon ekranı" } },
      { image: manifest7, alt: { en: "Angel numbers screen", tr: "Melek sayıları ekranı" } },
      { image: manifest8, alt: { en: "Hıdırellez ritual screen", tr: "Hıdırellez ritüel ekranı" } },
    ],
    note: {
      en: "Manifest is a space for reflection and inspiration; it does not replace medical or psychological care.",
      tr: "Manifest bir düşünme ve ilham alanıdır; tıbbi veya psikolojik desteğin yerini tutmaz.",
    },
  },
];

/** Google Play URL in the visitor's language. */
export function playStoreUrl(packageId: string, locale: string): string {
  return `https://play.google.com/store/apps/details?id=${packageId}&hl=${locale}`;
}
