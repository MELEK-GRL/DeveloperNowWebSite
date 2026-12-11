import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n";

export default function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink-950 text-lavender-100/70">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-md space-y-4">
          <Logo tone="light" />
          <p className="text-sm leading-relaxed">{dict.footer.note}</p>
          <p className="text-xs text-lavender-100/50">{dict.footer.trademark}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm sm:items-end">
          <a href="#top" className="font-medium text-white hover:text-lavender-300">
            {dict.footer.backToTop} ↑
          </a>
          <p>
            © {year} {siteConfig.founder.name} · {siteConfig.name}. {dict.footer.rights}
          </p>
        </div>
      </Container>
    </footer>
  );
}
