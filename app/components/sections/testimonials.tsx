import type { Testimonial } from "@/app/types/testimonials";
import Image from "next/image";
import { testimonials } from "../../data/testimonials";

const middle = Math.floor(testimonials.length / 2);
const rows = [testimonials.slice(0, middle), testimonials.slice(middle)];

function ReviewCard({ profile, name, username, body }: Testimonial) {
  return (
    <figure className="flex w-[min(85vw,24rem)] shrink-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-5 sm:p-6 text-foreground transition-colors hover:border-primary/50">
      <figcaption className="flex items-center gap-3">
        <Image unoptimized src={profile} alt="" width={48} height={48}
          className="size-12 rounded-full object-cover ring-1 ring-border" />
        <div>
          <p className="text-base font-medium">{name}</p>
          <p className="text-sm text-secondary">{username}</p>
        </div>
        <span aria-hidden="true" className="ml-auto font-heading text-5xl leading-none text-primary">“</span>
      </figcaption>
      <blockquote className="text-base leading-6">{body}</blockquote>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="mx-auto max-w-7xl pb-36">
      <h2 id="testimonials-title" className="mb-12 text-center text-4xl font-semibold tracking-tight sm:text-6xl">
        Client <span className="text-primary">testimonials</span>
      </h2>
      <div className="relative grid gap-4 overflow-hidden">
        {rows.map((reviews, row) => (
          <div key={row} className="review-row flex" dir="ltr">
            {[0, 1, 2].map(copy => (
              <div key={copy} aria-hidden={copy !== 0} className="review-group flex shrink-0 gap-4 pr-4">
                {reviews.map(review => <ReviewCard key={review.username} {...review} />)}
              </div>
            ))}
          </div>
        ))}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/12 bg-linear-to-r from-background sm:w-1/4 motion-reduce:hidden" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/12 bg-linear-to-l from-background sm:w-1/4 motion-reduce:hidden" />
      </div>
    </section>
  );
}
