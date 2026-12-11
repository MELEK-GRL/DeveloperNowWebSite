import type { IconType } from "react-icons";
import {
  HiOutlineArrowTrendingUp,
  HiOutlineArrowsPointingOut,
  HiOutlineHeart,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineSun,
} from "react-icons/hi2";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n";

const principleIcons: Record<string, IconType> = {
  accessibility: HiOutlineHeart,
  useful: HiOutlineSparkles,
  reliable: HiOutlineShieldCheck,
  sustainable: HiOutlineSun,
  scalable: HiOutlineArrowsPointingOut,
  improvement: HiOutlineArrowTrendingUp,
};

export default function Vision({ dict }: { dict: Dictionary }) {
  const t = dict.vision;
  return (
    <Section id="vision" labelledBy="vision-title">
      <SectionHeading id="vision-title" eyebrow={t.eyebrow} title={t.title} intro={t.intro} align="center" />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.principles.map((p) => {
          const Icon = principleIcons[p.key] ?? HiOutlineSparkles;
          return (
            <li
              key={p.key}
              className="reveal group rounded-2xl bg-surface p-6 ring-1 ring-line transition-shadow hover:shadow-lg hover:shadow-lavender-200/40"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-lavender-100 to-lavender-200 text-lavender-700">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
