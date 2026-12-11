import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./slices/uiSlice";
import productsReducer from "./slices/productsSlice";

/**
 * A new store per render tree (recommended for Next.js App Router), so state
 * is never shared between prerendered pages.
 */
export function makeStore() {
  return configureStore({
    reducer: {
      ui: uiReducer,
      products: productsReducer,
    },
    middleware: (getDefault) =>
      getDefault({
        // Product records hold static image metadata, which is plain but large.
        serializableCheck: { ignoredPaths: ["products.items"] },
        immutableCheck: { ignoredPaths: ["products.items"] },
      }),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
