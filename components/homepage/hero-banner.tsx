"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative min-h-[78vh] w-full overflow-hidden md:min-h-[86vh]">
      <Image
        src={slide.image}
        alt={slide.headline}
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/45 via-charcoal/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/25 via-transparent to-charcoal/10" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-[1440px] items-end px-4 pb-14 pt-28 sm:px-6 md:min-h-[86vh] md:pb-20 lg:px-8">
        <motion.div
          className="max-w-2xl text-bone"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-bone/75">KASTOR ENTERPRISES LLC</p>
          <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {slide.headline}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-bone/85 sm:text-lg">{slide.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-none bg-bone text-charcoal hover:bg-white">
              <Link href={slide.ctaLink}>{slide.ctaText}</Link>
            </Button>
            {slide.secondaryCtaText && slide.secondaryCtaLink && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-none border-bone/50 bg-transparent text-bone hover:bg-bone/10 hover:text-bone"
              >
                <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
