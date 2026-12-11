import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SectionId = "top" | "products" | "engineering" | "vision" | "founder" | "contact";

export interface UiState {
  mobileMenuOpen: boolean;
  /** Section currently in view; drives the active link in the header. */
  activeSection: SectionId;
}

const initialState: UiState = {
  mobileMenuOpen: false,
  activeSection: "top",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    setActiveSection(state, action: PayloadAction<SectionId>) {
      state.activeSection = action.payload;
    },
  },
});

export const { toggleMobileMenu, closeMobileMenu, setActiveSection } = uiSlice.actions;
export default uiSlice.reducer;
