import type { ReactNode } from "react";

export default function Chip({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <li
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        tone === "dark"
          ? "bg-white/5 text-lavender-100 ring-1 ring-white/10"
          : "bg-lavender-50 text-ink-700 ring-1 ring-lavender-100"
      }`}
    >
      {children}
    </li>
  );
}
