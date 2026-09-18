"use client";

import Image from "next/image";
import Link from "next/link";
import { everydayUtility, everydayUtilitySlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function EverydayUtility() {
  const products = getProductsBySlugs(everydayUtilitySlugs);

  return (
    <section className="border-b border-border py-14 md:py-20">
      <Container>
        <div className="grid items-stretch gap-0 lg:grid-cols-2">
          <div className="relative min-h-[360px] overflow-hidden lg:min-h-[520px]">
            <Image
              src={everydayUtility.image}
              alt={everydayUtility.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center border border-t-0 border-border bg-card p-8 lg:border-l-0 lg:border-t lg:p-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Field notes</p>
            <h2 className="font-display mt-3 text-3xl tracking-tight md:text-4xl">{everydayUtility.title}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{everydayUtility.description}</p>
            <ul className="mt-8 space-y-4">
              {products.map((product) => (
                <li key={product.id}>
                  <Link href={`/product/${product.slug}`} className="group flex items-baseline justify-between gap-4 border-b border-border pb-3">
                    <span className="font-medium group-hover:text-accent">{product.name}</span>
                    <span className="shrink-0 text-sm text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 w-fit rounded-none">
              <Link href={everydayUtility.ctaLink}>{everydayUtility.ctaText}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
