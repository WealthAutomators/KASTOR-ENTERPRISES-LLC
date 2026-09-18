"use client";

import Image from "next/image";
import Link from "next/link";
import { kastorEdit, kastorEditSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function KastorEdit() {
  const products = getProductsBySlugs(kastorEditSlugs);
  const [lead, ...rest] = products;
  if (!lead) return null;

  return (
    <section className="border-b border-border bg-card py-14 md:py-20">
      <Container>
        <SectionHeading title={kastorEdit.title} subtitle={kastorEdit.description} viewMoreLink="/shop" />
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          <Link href={`/product/${lead.slug}`} className="group relative min-h-[420px] overflow-hidden lg:col-span-7 lg:min-h-[560px]">
            <Image
              src={lead.images[0]}
              alt={lead.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-bone md:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-bone/70">{lead.category}</p>
              <h3 className="font-display mt-2 text-2xl md:text-3xl">{lead.name}</h3>
              <p className="mt-2 text-sm text-bone/80">{formatPrice(lead.salePrice ?? lead.price)}</p>
            </div>
          </Link>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {rest.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group grid grid-cols-[120px_1fr] overflow-hidden border border-border bg-background sm:grid-cols-1 sm:border-0 lg:grid-cols-[140px_1fr] lg:border lg:border-border"
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="160px"
                  />
                </div>
                <div className="flex flex-col justify-center p-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{product.category}</p>
                  <h3 className="mt-1 font-medium leading-snug group-hover:text-accent">{product.name}</h3>
                  <p className="mt-1 text-sm">{formatPrice(product.salePrice ?? product.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
