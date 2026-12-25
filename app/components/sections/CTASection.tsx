"use client";

import type { WarpBackgroundProps } from "@/app/types/sections";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { lazy, Suspense, useRef, useState } from "react";

const Dithering = lazy(async () => {
  const { Dithering } = await import("@paper-design/shaders-react");
  return { default: Dithering };
});

function WarpBackground({ hovered }: WarpBackgroundProps) {
  const [accent] = useState(() =>
    getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply [mask-image:radial-gradient(ellipse,transparent_10%,black_85%)]">
      <Suspense fallback={null}>
        <Dithering
          colorBack="#00000000"
          colorFront={accent}
          shape="warp"
          type="4x4"
          speed={hovered ? 0.6 : 0.2}
          className="size-full"
          minPixelRatio={1}
        />
      </Suspense>
    </div>
  );
}

export default function CTASection() {
  const panel = useRef<HTMLDivElement>(null);
  const visible = useInView(panel, { margin: "150px 0px" });
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <section aria-labelledby="cta-title" className="px-4 pb-36 md:px-6">
      <div
        ref={panel}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative isolate mx-auto flex min-h-[600px] max-w-7xl items-center justify-center overflow-hidden rounded-[48px] border border-border bg-surface py-16 shadow-sm"
      >
        {visible && !reduceMotion && <WarpBackground hovered={hovered} />}
        <div className="relative flex max-w-4xl flex-col items-center px-6 text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute size-full rounded-full bg-primary opacity-75 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-primary" />
            </span>
            Photography &amp; films
          </div>
          <h2 id="cta-title" className="mb-8 text-5xl leading-[1.05] font-medium tracking-tight text-foreground md:text-7xl lg:text-8xl">
            Your wedding, <br />
            <em className="text-primary">through our lens.</em>
          </h2>
          <p className="mb-12 max-w-xl text-lg leading-relaxed text-secondary md:text-xl">
            Tell us your date, your venue and the moments you want to remember. We’ll help you plan the photography and film.
          </p>
          <Link
            href="/contact"
            className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-primary px-8 font-medium text-background transition-all duration-300 hover:bg-primary-dark hover:ring-4 hover:ring-primary/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:px-12"
          >
            Get a quote
            <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
