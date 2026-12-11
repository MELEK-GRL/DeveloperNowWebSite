import type { RootState } from "./index";

export const selectProducts = (state: RootState) => state.products.items;
export const selectProductBySlug = (slug: string) => (state: RootState) =>
  state.products.items.find((p) => p.slug === slug);
export const selectMobileMenuOpen = (state: RootState) => state.ui.mobileMenuOpen;
export const selectActiveSection = (state: RootState) => state.ui.activeSection;
