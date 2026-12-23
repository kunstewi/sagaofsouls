"use client";
import { useRef, useState } from "react";
import ButtonCreativeRight from "../ui/ButtonCreativeRight";


export type GalleryItem = { title: string; subtitle: string; hue: number };

const defaults: GalleryItem[] = [
  { title: "Dawn", subtitle: "Warm light, long shadows", hue: 40 },
  { title: "Tide", subtitle: "Slow blues and greens", hue: 200 },
  { title: "Ember", subtitle: "Low glow, high contrast", hue: 20 },
  { title: "Moss", subtitle: "Soft, quiet, organic", hue: 140 },
  { title: "Dusk", subtitle: "Rose into charcoal", hue: 350 },
  { title: "Sand", subtitle: "Dry, bright, minimal", hue: 85 },
];

export function PerspectiveGallery({
  title = "The colours of a wedding",
  description = "Emotions framed in Photographs",
  items = defaults,
  className,
}: {
  title?: string;
  description?: string;
  items?: GalleryItem[];
  className?: string;
}) {
  const [active, setActive] = useState(Math.floor(items.length / 2));
  const touchStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const arrowClass = "grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-surface text-primary transition-colors enabled:hover:bg-primary enabled:hover:text-background focus-visible:outline-primary disabled:cursor-default disabled:opacity-30";
  if (!items.length) return null;

  const clamp = (n: number) => Math.max(0, Math.min(items.length - 1, n));

  return (
    <section
      aria-roledescription="carousel"
      aria-label={title}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setActive((a) => clamp(a + 1));
        if (e.key === "ArrowLeft") setActive((a) => clamp(a - 1));
      }}
      className={`flex flex-col items-center overflow-hidden bg-background px-6 pt-4 pb-36 text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${className ?? ""}`}
    >
      <h2 className="max-w-2xl text-balance text-center text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">{title}</h2>
      <p className="mt-4 text-center text-sm text-secondary">{description}</p>

      <div
        onPointerDown={event => {
          swiped.current = false;
          if (event.pointerType === "touch") touchStart.current = event.clientX;
        }}
        onPointerUp={event => {
          if (event.pointerType !== "touch" || touchStart.current === null) return;
          const delta = touchStart.current - event.clientX;
          touchStart.current = null;
          swiped.current = Math.abs(delta) > 35;
          if (swiped.current) setActive(index => clamp(index + Math.sign(delta)));
        }}
        onPointerCancel={() => { touchStart.current = null; }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setActive(clamp(Math.round(((e.clientX - r.left) / r.width) * (items.length - 1))));
        }}
        className="relative mt-12 h-[26rem] touch-pan-y w-full max-w-[88rem] sm:h-[30rem] [perspective:1400px] [transform-style:preserve-3d]"
      >
        {items.map((it, i) => {
          const distance = i - active;
          const depth = Math.min(Math.abs(distance), 3);
          const angle = -Math.sign(distance) * Math.min(depth, 1.4) * 38;
          return (
            <div
              key={it.title}
              className="absolute top-0 left-1/2 h-full w-[min(22.5rem,67vw)] motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-out"
              style={{
                transform: `translate3d(calc(-50% + ${distance} * min(44vw, 310px)), 0, ${-depth * 110}px) rotateY(${angle}deg) scale(${1 - depth * 0.04})`,
                opacity: 1 - Math.min(depth / 3.4, 0.85),
                zIndex: 100 - depth * 10,
              }}
            >
              <button
                type="button"
                aria-label={`${it.title}, ${it.subtitle}`}
                aria-current={i === active}
                tabIndex={-1}
                onClick={() => { if (!swiped.current) setActive(i); }}
                className="relative block cursor-pointer size-full overflow-hidden rounded-3xl border border-border text-left shadow-2xl shadow-foreground/25 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                style={{ background: `radial-gradient(120% 90% at 25% 15%, oklch(0.88 0.13 ${it.hue}), transparent 55%), radial-gradient(100% 80% at 85% 90%, oklch(0.55 0.17 ${it.hue + 40}), transparent 60%), oklch(0.28 0.05 ${it.hue + 20})` }}
              >
                <span aria-hidden="true" className="absolute inset-0 opacity-30 mix-blend-overlay [background-image:repeating-linear-gradient(115deg,transparent_0_14px,rgba(255,255,255,.35)_14px_15px)]" />
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/25 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/90 to-transparent p-5 pt-12 text-background">
                  <span className="block text-lg font-semibold tracking-tight">{it.title}</span>
                  <span className="block text-xs text-background/75">{it.subtitle}</span>
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex w-full flex-wrap items-center justify-center gap-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
        <div className="flex items-center gap-2 sm:col-start-2 sm:gap-4">
          <button type="button" aria-label="Previous" onClick={() => setActive((a) => clamp(a - 1))} disabled={active === 0} className={arrowClass}>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <p className="w-16 text-center text-sm tabular-nums text-secondary" aria-live="polite">{active + 1} / {items.length}</p>
          <button type="button" aria-label="Next" onClick={() => setActive((a) => clamp(a + 1))} disabled={active === items.length - 1} className={arrowClass}>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
        <div className="justify-self-start">
          <ButtonCreativeRight href="/photos">Explore More Photos</ButtonCreativeRight>
        </div>
      </div>
    </section>
  );
}
