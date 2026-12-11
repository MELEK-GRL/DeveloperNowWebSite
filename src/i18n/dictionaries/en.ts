/**
 * English site copy. Turkish lives in tr.ts and must have the same shape
 * (TypeScript will complain if a key is missing).
 * Product-specific text lives in src/data/products.ts.
 */
const en = {
  meta: {
    title: "DeveloperNow — Digital products by Melek Gürel",
    description:
      "DeveloperNow is the independent product studio of Melek Gürel: Health Tracker AI and Manifest, mobile apps designed, built and maintained end to end and available on Google Play.",
    ogAlt: "DeveloperNow — independent digital products by Melek Gürel",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    language: "Language",
    switchTo: "Türkçe sürüme geç",
    previous: "Previous screenshots",
    next: "Next screenshots",
    opensInNewTab: "(opens in a new tab)",
    appIcon: "{name} app icon",
  },
  nav: {
    products: "Products",
    engineering: "Engineering",
    vision: "Vision",
    founder: "Founder",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Independent product studio · İzmir, Türkiye",
    title: "Building Digital Products That Make Everyday Life Better.",
    subtitle:
      "Independent software developer building mobile products at the intersection of health technology, personal development, and scalable software.",
    explore: "Explore {name}",
    founderLine: "Built independently by Melek Gürel.",
    facts: [
      { value: "2", label: "mobile apps live on Google Play" },
      { value: "2", label: "backend stacks in production: Node.js and .NET" },
      { value: "1", label: "founder owning design, code and operations" },
    ],
    previewLabel: "App previews",
  },
  founder: {
    eyebrow: "About the founder",
    title: "One builder, the whole product.",
    paragraphs: [
      "I'm Melek Gürel, an independent software developer and product founder based in İzmir. DeveloperNow is where I design, build and maintain my own digital products — from the first idea to the version running on people's phones.",
      "My work sits on React Native for mobile and on backend services I write and operate myself, in Node.js and in .NET. I care about shipping products that are genuinely useful, that stay reliable after launch, and that can grow without becoming expensive to run.",
    ],
    ownsTitle: "What I take care of, end to end",
    owns: [
      { title: "Product ideation", text: "Finding a real everyday need and shaping it into a focused product." },
      { title: "Mobile development", text: "React Native and TypeScript apps, published on Google Play." },
      { title: "Backend development", text: "Node.js / Express and .NET services that power each app." },
      { title: "API architecture", text: "REST APIs, an API gateway and service boundaries that stay clear." },
      { title: "Database integration", text: "MongoDB and PostgreSQL data models, designed per product." },
      { title: "Deployment & maintenance", text: "Containerized releases, health checks and ongoing updates." },
      { title: "Product improvement", text: "Regular releases shaped by usage and feedback." },
    ],
    role: "Independent Software Developer & Product Founder",
  },
  products: {
    eyebrow: "Products",
    title: "Real apps, live on Google Play.",
    intro:
      "Each product is designed, developed and maintained independently — mobile app, backend and infrastructure included.",
    featuresLabel: "What it does",
    techLabel: "Technology",
    screenshotsLabel: "Screenshots",
    playCta: "Google Play",
    availableOn: "Get it on",
  },
  engineering: {
    eyebrow: "Technology & Engineering",
    title: "Engineered to be maintained, not just launched.",
    intro:
      "Both products follow the same principles: a typed React Native client, a clearly separated API layer, and containerized services that one person can operate with confidence.",
    pillars: [
      {
        key: "mobile",
        title: "React Native mobile",
        text: "Cross-platform apps in TypeScript with lightweight state (Zustand), native navigation, local reminders and push notifications.",
      },
      {
        key: "api",
        title: "Backend API architecture",
        text: "REST APIs in Node.js / Express, and a set of .NET 9 microservices behind a YARP API gateway with OpenAPI documentation.",
      },
      {
        key: "data",
        title: "Database management",
        text: "MongoDB with Mongoose for document-shaped health records; PostgreSQL with Entity Framework Core for relational data.",
      },
      {
        key: "security",
        title: "Authentication & security",
        text: "JWT-based sessions, bcrypt password hashing, Google Sign-In, email verification, Helmet headers and rate limiting.",
      },
      {
        key: "deploy",
        title: "Containerized deployment",
        text: "Every service ships as a Docker image with health checks and restart policies, configured as code.",
      },
      {
        key: "quality",
        title: "Quality & maintainability",
        text: "TypeScript, ESLint, automated tests with Jest and xUnit, and versioned releases for both apps.",
      },
    ],
    diagram: {
      title: "How the products are put together",
      layers: [
        { label: "Mobile apps", detail: "React Native · TypeScript" },
        { label: "API layer", detail: "REST · JWT · API gateway" },
        { label: "Services", detail: "Node.js · .NET microservices" },
        { label: "Data", detail: "MongoDB · PostgreSQL" },
      ],
    },
    infra: {
      title: "Infrastructure: today and next",
      todayLabel: "Today",
      today:
        "Both backends run as Docker containers on Railway, which keeps operations simple while the products grow.",
      nextLabel: "Next",
      next:
        "As usage grows, the goal is to move toward scalable, managed cloud infrastructure — for example AWS services — with cost efficiency treated as a core engineering requirement.",
      goals: [
        "Clear cost visibility per service",
        "Scaling containers with demand",
        "Managed databases with backups",
        "Monitoring and alerting from day one",
      ],
    },
  },
  vision: {
    eyebrow: "Product vision",
    title: "Useful products, built to last.",
    intro:
      "The long-term goal is simple: build and maintain independent digital products that can serve growing communities of users — carefully, sustainably and in the open on public app stores.",
    principles: [
      { key: "accessibility", title: "Accessibility", text: "Clear language, readable interfaces and multilingual apps, so more people can use them comfortably." },
      { key: "useful", title: "Useful experiences", text: "Every feature should solve a real everyday problem, not add noise." },
      { key: "reliable", title: "Reliable infrastructure", text: "Products people return to daily need services that stay up and data that stays safe." },
      { key: "sustainable", title: "Sustainable development", text: "A pace and an architecture that one focused builder can maintain for years." },
      { key: "scalable", title: "Scalable architecture", text: "Service boundaries and containerized deployment that leave room to grow." },
      { key: "improvement", title: "Continuous improvement", text: "Frequent, careful releases informed by how the apps are actually used." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    text: "For questions about the products, collaboration or anything else, I'm happy to hear from you.",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    location: "Location",
    appsTitle: "The apps",
  },
  footer: {
    rights: "All rights reserved.",
    note: "DeveloperNow is the name under which Melek Gürel independently designs and publishes software. It is not a registered company.",
    trademark: "Google Play and the Google Play logo are trademarks of Google LLC.",
    backToTop: "Back to top",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for doesn't exist or has moved.",
    home: "Back to the homepage",
  },
};

export default en;
export type Dictionary = typeof en;
