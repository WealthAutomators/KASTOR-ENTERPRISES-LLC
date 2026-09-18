import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Layers, Compass, Box } from "lucide-react";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[4/3]">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Brand story">
            <p>
              KASTOR ENTERPRISES LLC is a contemporary retailer of useful, durable, thoughtfully
              designed products. The assortment is built around modern utility — objects that earn
              a place in a home, a workspace, a bag, or a weekend away.
            </p>
            <p className="mt-4">
              We look for honest materials, clear function, and a visual quiet that still feels
              current. Nothing here is merchandised as novelty. The store is organized so you can
              find what you need, understand what it is, and put it to work.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Box, title: "Everyday performance", desc: "Products selected to be used often, not admired once." },
            { icon: Layers, title: "Thoughtful design", desc: "Proportion, material, and finish before extra features." },
            { icon: Compass, title: "Practical living", desc: "Home, work, travel, and outdoor tools in one cohesive edit." },
            { icon: Check, title: "Clear merchandising", desc: "Straightforward specs, pricing, and support by email." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card p-6">
              <Icon className="h-5 w-5 text-accent" />
              <h3 className="mt-4 font-display text-lg">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="Notes from customers" className="mt-16">
          <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-5">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="rounded-none">
            <Link href="/shop">Shop the collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
