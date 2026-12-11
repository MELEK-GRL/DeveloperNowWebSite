import { colors } from "@/theme/colors";

/** DeveloperNow wordmark. The mark is a simple "D" with a spark. */
export default function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "dark" ? "text-ink-900" : "text-white";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className={`font-display text-[1.05rem] font-semibold tracking-tight ${text}`}>
        Developer<span className={tone === "dark" ? "text-lavender-600" : "text-lavender-300"}>Now</span>
      </span>
    </span>
  );
}

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden focusable="false">
      <rect width="32" height="32" rx="9" fill={colors.ink[900]} />
      <path
        d="M10 9.5h5.2c4.3 0 7.3 2.7 7.3 6.5s-3 6.5-7.3 6.5H10z"
        fill="none"
        stroke={colors.lavender[300]}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="23.6" cy="8.6" r="1.9" fill={colors.lavender[400]} />
    </svg>
  );
}
