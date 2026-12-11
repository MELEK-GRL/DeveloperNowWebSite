"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useAppSelector } from "@/store/hooks";
import { selectProducts } from "@/store/selectors";
import ProductShowcase from "./ProductShowcase";

/** One showcase per entry in src/data/products.ts (via the Redux store). */
export default function Products() {
  const { dict } = useLocale();
  const products = useAppSelector(selectProducts);
  const t = dict.products;

  return (
    <Section id="products" labelledBy="products-title">
      <SectionHeading id="products-title" eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="mt-14 space-y-10 sm:space-y-14">
        {products.map((product) => (
          <ProductShowcase key={product.slug} product={product} />
        ))}
      </div>
    </Section>
  );
}
