"use client";

import { curatedCollectionSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function CuratedCollection() {
  const products = getProductsBySlugs(curatedCollectionSlugs);

  return (
    <section className="border-b border-border py-14 md:py-20">
      <Container>
        <SectionHeading
          title="Curated collection"
          subtitle="Smaller objects that complete a room, a desk, or a bag."
          viewMoreLink="/shop"
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
