import type { ReactNode } from "react";
import Container from "./Container";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** id of the heading that names this section (for screen readers). */
  labelledBy?: string;
}

export default function Section({ id, children, className = "", labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
