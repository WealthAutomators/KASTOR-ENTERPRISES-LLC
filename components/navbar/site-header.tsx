"use client";

import { Navbar } from "@/components/navbar/navbar";
import { SearchBar } from "@/components/navbar/search-bar";
import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm">
      <div className="border-b border-white/10 bg-charcoal text-bone">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-1.5 text-[11px] tracking-[0.16em] uppercase sm:px-6 lg:px-8">
          <p className="truncate">Complimentary shipping over ${FREE_SHIPPING_THRESHOLD}</p>
          <p className="hidden truncate sm:block">{company.tagline}</p>
          <a href={`mailto:${company.email}`} className="hidden truncate normal-case tracking-normal md:block hover:text-white">
            {company.email}
          </a>
        </div>
      </div>
      <Navbar />
      <SearchBar />
    </div>
  );
}
