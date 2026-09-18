import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  return (
    <section className="border-b border-border py-14 md:py-20">
      <Container>
        <SectionHeading title="From the studio notes" subtitle="Recent remarks from people who bought and used the goods." />
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
          {testimonials.slice(0, 5).map((t) => (
            <div key={t.id} className="bg-card p-6">
              <StarRating rating={t.rating} showCount={false} size="sm" />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
              <p className="mt-4 text-sm font-medium">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.location}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
