import type { IconType } from "react-icons";
import {
  HiArrowDown,
  HiArrowRight,
  HiOutlineCheckBadge,
  HiOutlineCircleStack,
  HiOutlineCube,
  HiOutlineDevicePhoneMobile,
  HiOutlineServerStack,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/i18n";

const pillarIcons: Record<string, IconType> = {
  mobile: HiOutlineDevicePhoneMobile,
  api: HiOutlineServerStack,
  data: HiOutlineCircleStack,
  security: HiOutlineShieldCheck,
  deploy: HiOutlineCube,
  quality: HiOutlineCheckBadge,
};

export default function Engineering({ dict }: { dict: Dictionary }) {
  const t = dict.engineering;
  return (
    <Section id="engineering" labelledBy="engineering-title" className="relative isolate overflow-hidden bg-ink-900">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-lavender-600/20 blur-3xl" />
        <div className="absolute -bottom-56 -left-32 h-[28rem] w-[28rem] rounded-full bg-lavender-400/10 blur-3xl" />
      </div>

      <SectionHeading id="engineering-title" eyebrow={t.eyebrow} title={t.title} intro={t.intro} tone="dark" />

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.pillars.map((pillar) => {
          const Icon = pillarIcons[pillar.key] ?? HiOutlineCube;
          return (
            <li
              key={pillar.key}
              className="reveal rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.07]"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-lavender-400/15 text-lavender-300">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-lavender-100/75">{pillar.text}</p>
            </li>
          );
        })}
      </ul>

      {/* Architecture overview */}
      <div className="reveal mt-16 rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10 sm:p-8">
        <h3 className="font-display text-lg font-semibold text-white">{t.diagram.title}</h3>
        <ol className="mt-6 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          {t.diagram.layers.map((layer, i) => (
            <li key={layer.label} className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row">
              <div className="w-full rounded-2xl bg-ink-800 px-5 py-4 text-center ring-1 ring-lavender-300/20">
                <p className="text-sm font-semibold text-white">{layer.label}</p>
                <p className="mt-1 text-xs text-lavender-200/80">{layer.detail}</p>
              </div>
              {i < t.diagram.layers.length - 1 && (
                <>
                  <HiArrowDown aria-hidden className="size-4 shrink-0 text-lavender-300 lg:hidden" />
                  <HiArrowRight aria-hidden className="hidden size-4 shrink-0 text-lavender-300 lg:block" />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Infrastructure today / next */}
      <div className="reveal mt-6 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 lg:grid-cols-2">
        <div className="bg-ink-900 p-6 sm:p-8">
          <h3 className="font-display text-lg font-semibold text-white">{t.infra.title}</h3>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-lavender-300">{t.infra.todayLabel}</p>
          <p className="mt-2 leading-relaxed text-lavender-100/80">{t.infra.today}</p>
        </div>
        <div className="bg-ink-900 p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lavender-300 lg:mt-[3.25rem]">{t.infra.nextLabel}</p>
          <p className="mt-2 leading-relaxed text-lavender-100/80">{t.infra.next}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {t.infra.goals.map((goal) => (
              <li key={goal} className="flex items-start gap-2 text-sm text-lavender-100/90">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-lavender-400" />
                {goal}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
