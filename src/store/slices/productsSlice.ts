import { createSlice } from "@reduxjs/toolkit";
import { products } from "@/data/products";
import type { Product } from "@/types/product";

export interface ProductsState {
  items: Product[];
}

/** Products come from src/data/products.ts; the store exposes them app-wide. */
const initialState: ProductsState = {
  items: products,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export default productsSlice.reducer;
