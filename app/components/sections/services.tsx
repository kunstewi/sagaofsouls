import type { ServiceEmblemProps } from "@/app/types/sections";
import { Building2, Clapperboard, Heart, Store } from "lucide-react";
import StackingCards from "../ui/StackingCards";

const services = [
  {
    title: "Pre-wedding",
    description: "A walk through your favourite neighbourhood or a quiet morning by the water. We photograph the two of you in places that feel like yours.",
    icon: Heart,
  },
  {
    title: "Weddings",
    description: "From the first garland to the last dance, our photographs and films capture the ceremony and the moments you might have missed.",
    icon: null,
  },
  {
    title: "Music videos",
    description: "We build a visual story around your track, from the colours and locations to the way each cut lands on the beat.",
    icon: Clapperboard,
  },
  {
    title: "Corporate shoots",
    description: "Executive portraits, team photographs and event coverage for company websites, annual reports and press releases.",
    icon: Building2,
  },
  {
    title: "Business shoots",
    description: "Show customers what you make and how you make it with product photographs, storefront details and films of your craft.",
    icon: Store,
  },
];

function ServiceEmblem({ icon: Icon, index }: ServiceEmblemProps) {
  return (
    <div aria-hidden="true" className="relative grid size-32 shrink-0 place-items-center sm:size-[min(30vw,38svh)]">
      <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth=".45" className="absolute inset-0 opacity-60">
        {[42, 46, 96].map(r => <circle key={r} r={r} />)}
        {Array.from({ length: 36 }, (_, i) => (
          <ellipse key={i} cy="-69" rx={9 + index * 3} ry="23" transform={`rotate(${i * 10})`} />
        ))}
        {!Icon && <g strokeWidth="2"><circle cx="-11" r="18" /><circle cx="11" r="18" /></g>}
      </svg>
      {Icon && <Icon className="size-[27%]" strokeWidth={1} />}
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="mx-auto max-w-6xl px-5 pb-36 sm:px-10">
      <h2 id="services-heading" className="mb-12 text-center text-4xl font-semibold tracking-tight sm:text-6xl">
        Our <span className="text-primary">services</span>
      </h2>
      <StackingCards>
        {services.map(({ title, description, icon }, index) => (
          <article
            key={title}
            className={`rounded-3xl border p-2 shadow-lg shadow-foreground/10 ${index % 2
              ? "border-primary-dark bg-primary text-background"
              : "border-border bg-surface text-primary"}`}
          >
            <div className="flex min-h-[54svh] flex-col-reverse items-center justify-center gap-6 rounded-2xl border border-current/25 px-5 py-8 text-center sm:flex-row sm:justify-between sm:px-[6%] sm:text-left">
              <div>
                <span className="text-xs font-semibold tracking-[0.25em]">0{index + 1} / 0{services.length}</span>
                <h3 className="mt-3 text-4xl font-semibold leading-none tracking-tight sm:text-5xl lg:text-7xl">{title}</h3>
                <p className={`mt-5 max-w-md text-sm leading-relaxed lg:text-base ${index % 2 ? "" : "text-secondary"}`}>{description}</p>
              </div>
              <ServiceEmblem icon={icon} index={index} />
            </div>
          </article>
        ))}
      </StackingCards>
    </section>
  );
}
