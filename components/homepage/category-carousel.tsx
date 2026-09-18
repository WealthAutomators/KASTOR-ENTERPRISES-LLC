"use client";

import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const functionOrder = [
  "home",
  "kitchen-dining",
  "workspace",
  "organization",
  "travel",
  "outdoor",
  "fitness",
  "tech",
  "apparel",
  "accessories",
];

export function CategoryCarousel() {
  const ordered = functionOrder
    .map((slug) => categories.find((c) => c.slug === slug))
    .filter((c): c is (typeof categories)[number] => Boolean(c));

  return (
    <section className="border-b border-border py-14 md:py-20">
      <Container>
        <SectionHeading
          title="Shop by function"
          subtitle="A store organized around how things are used."
          viewMoreLink="/categories"
          viewMoreText="All categories"
        />
        <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-5">
          {ordered.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative overflow-hidden bg-card"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="font-display text-sm font-medium tracking-wide text-bone md:text-base">
                    {category.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
