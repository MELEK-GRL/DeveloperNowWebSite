"use client";

import { useEffect } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { useLocale } from "@/components/providers/LocaleProvider";
import { navSections } from "@/config/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectActiveSection, selectMobileMenuOpen } from "@/store/selectors";
import { closeMobileMenu, toggleMobileMenu } from "@/store/slices/uiSlice";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const { dict } = useLocale();
  const dispatch = useAppDispatch();
  const menuOpen = useAppSelector(selectMobileMenuOpen);
  const active = useAppSelector(selectActiveSection);

  // Close the mobile menu with Escape or when the viewport becomes wide.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dispatch(closeMobileMenu());
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && dispatch(closeMobileMenu());
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [menuOpen, dispatch]);

  const close = () => dispatch(closeMobileMenu());

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-canvas/80 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" onClick={close} className="rounded-md" aria-label="DeveloperNow">
          <Logo />
        </a>

        <nav aria-label={dict.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navSections.map(({ id, labelKey }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? "bg-lavender-100 text-ink-900" : "text-ink-600 hover:text-ink-900"
                    }`}
                  >
                    {dict.nav[labelKey]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? dict.a11y.closeMenu : dict.a11y.openMenu}
            className="inline-flex size-11 items-center justify-center rounded-full text-ink-900 ring-1 ring-line transition-colors hover:bg-lavender-50 md:hidden"
          >
            {menuOpen ? <HiXMark aria-hidden className="size-5" /> : <HiBars3 aria-hidden className="size-5" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-line/70 bg-canvas md:hidden"
      >
        <nav aria-label={dict.a11y.mainNav}>
          <Container>
            <ul className="flex flex-col py-3">
              {navSections.map(({ id, labelKey }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={close}
                    aria-current={active === id ? "location" : undefined}
                    className="flex min-h-12 items-center rounded-lg px-2 text-base font-medium text-ink-800 hover:bg-lavender-50"
                  >
                    {dict.nav[labelKey]}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      </div>
    </header>
  );
}
