"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import ButtonCreativeRight from "../ui/ButtonCreativeRight";


export type GalleryItem = {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
};

const defaults: GalleryItem[] = [
  { src: "https://cdn.21st.dev/assets/mirror/e7/e7a332af3b7d4f1d9ed407976bcbb4515dff5926b4e5e21643141559e2ca9b72.jpg", alt: "Villa" },
  { src: "https://cdn.21st.dev/assets/mirror/11/1196eabb585176bc09874d358e4acb3c736f45f074651bac3008af3434aae79c.jpg", alt: "Pavilion" },
  { src: "https://cdn.21st.dev/assets/mirror/d6/d6fdc6667dca3237659ff8d3b71bdf2fd9d8eb705098e54bf84edb2aa4d7854b.jpg", alt: "Mansion" },
  { src: "https://cdn.21st.dev/assets/mirror/ef/efc2962ee9f3e9dc43ffbc5398e06e554ca8f08d7eef93e5b6589dc7aa5e5aee.jpg", alt: "Interior" },
  { src: "https://cdn.21st.dev/assets/mirror/b1/b1ff84a0e2287cc671952a2d44ecfa693a2fc16085ba564f275ab1c28db645db.jpg", alt: "Courtyard" },
  { src: "https://cdn.21st.dev/assets/mirror/44/447a16d360600da40bac95afbf1210dfec0719114b797697ce877e26bca54ceb.jpg", alt: "Facade" },
  { src: "https://cdn.21st.dev/assets/mirror/48/48db070b82ddcf8b658c59af85c75da59a27c6e58a5f00516c5f04e2bb56bfcc.jpg", alt: "Loft" },
  { src: "https://cdn.21st.dev/assets/mirror/03/034fafd261aa494f27831b60b82214ed41742abde84ff88545b7f0d4537a1688.jpg", alt: "Concrete" },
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
              key={it.src}
              className="absolute top-0 left-1/2 h-full w-[min(22.5rem,67vw)] motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-out"
              style={{
                transform: `translate3d(calc(-50% + ${distance} * min(44vw, 310px)), 0, ${-depth * 110}px) rotateY(${angle}deg) scale(${1 - depth * 0.04})`,
                opacity: 1 - Math.min(depth / 3.4, 0.85),
                zIndex: 100 - depth * 10,
              }}
            >
              <button
                type="button"
                aria-current={i === active}
                tabIndex={-1}
                onClick={() => { if (!swiped.current) setActive(i); }}
                className="relative block cursor-pointer size-full overflow-hidden rounded-3xl border border-border text-left shadow-2xl shadow-foreground/25 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Image
                  src={it.src}
                  alt={it.alt}
                  fill
                  unoptimized
                  draggable={false}
                  className="object-cover"
                />
                {(it.title || it.subtitle) && (
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/90 to-transparent p-5 pt-12 text-background">
                    {it.title && <span className="block text-lg font-semibold tracking-tight">{it.title}</span>}
                    {it.subtitle && <span className="block text-xs text-background/75">{it.subtitle}</span>}
                  </span>
                )}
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
