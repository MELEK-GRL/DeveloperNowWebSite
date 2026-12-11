interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export default function SectionHeading({ id, eyebrow, title, intro, align = "left", tone = "light" }: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <header className={`reveal max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p
        className={`mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
          dark ? "text-lavender-300" : "text-lavender-700"
        }`}
      >
        <span aria-hidden className={`h-px w-6 ${dark ? "bg-lavender-300" : "bg-lavender-500"}`} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${dark ? "text-lavender-100/80" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </header>
  );
}
