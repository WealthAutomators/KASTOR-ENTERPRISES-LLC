import Link from "next/link";
import { promoStrip } from "@/data/homepage";

export function PromoStrip() {
  return (
    <section className="bg-graphite text-bone">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm tracking-wide">{promoStrip.label}</p>
        <Link
          href={promoStrip.href}
          className="text-[11px] font-medium uppercase tracking-[0.2em] underline-offset-4 hover:underline"
        >
          {promoStrip.cta}
        </Link>
      </div>
    </section>
  );
}
