import Image from "next/image";
import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="relative min-h-[420px] overflow-hidden md:min-h-[520px]">
      <Image
        src={promotionalBanner.image}
        alt={promotionalBanner.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-charcoal/50" />
      <div className="relative mx-auto flex min-h-[420px] max-w-[1440px] items-end px-4 py-14 sm:px-6 md:min-h-[520px] md:py-20 lg:px-8">
        <div className="max-w-xl text-bone">
          <p className="text-[11px] uppercase tracking-[0.24em] text-bone/70">Travel edit</p>
          <h2 className="font-display mt-3 text-3xl tracking-tight md:text-5xl">{promotionalBanner.title}</h2>
          <p className="mt-4 max-w-md text-bone/85 leading-relaxed">{promotionalBanner.description}</p>
          <Button asChild size="lg" className="mt-8 rounded-none bg-bone text-charcoal hover:bg-white">
            <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
