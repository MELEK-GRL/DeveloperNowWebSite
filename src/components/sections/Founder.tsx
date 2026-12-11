import type { IconType } from "react-icons";
import {
  HiOutlineArrowPath,
  HiOutlineCircleStack,
  HiOutlineCloudArrowUp,
  HiOutlineDevicePhoneMobile,
  HiOutlineLightBulb,
  HiOutlineServerStack,
  HiOutlineSquares2X2,
} from "react-icons/hi2";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n";

// Same order as dict.founder.owns
const ownIcons: IconType[] = [
  HiOutlineLightBulb,
  HiOutlineDevicePhoneMobile,
  HiOutlineServerStack,
  HiOutlineSquares2X2,
  HiOutlineCircleStack,
  HiOutlineCloudArrowUp,
  HiOutlineArrowPath,
];

export default function Founder({ dict }: { dict: Dictionary }) {
  const t = dict.founder;
  return (
    <Section id="founder" labelledBy="founder-title" className="bg-surface">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading id="founder-title" eyebrow={t.eyebrow} title={t.title} />
          <div className="reveal mt-6 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-pretty">
                {p}
              </p>
            ))}
          </div>

          <div className="reveal mt-10 flex items-center gap-4 rounded-2xl bg-canvas p-4 ring-1 ring-line">
            <span
              aria-hidden
              className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ink-800 to-ink-950 font-display text-lg font-semibold text-lavender-200"
            >
              MG
            </span>
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-ink-900">{siteConfig.founder.name}</p>
              <p className="text-sm text-ink-600">{t.role}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                <HiOutlineLocationMarker aria-hidden className="size-3.5" />
                {siteConfig.founder.location}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="reveal rounded-3xl bg-canvas p-6 ring-1 ring-line sm:p-8">
            <h3 className="font-display text-lg font-semibold text-ink-900">{t.ownsTitle}</h3>
            <ul className="mt-6 divide-y divide-line">
              {t.owns.map((item, i) => {
                const Icon = ownIcons[i] ?? HiOutlineLightBulb;
                return (
                  <li key={item.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-lavender-100 text-lavender-700">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-ink-900">{item.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
