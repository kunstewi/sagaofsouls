"use client";
import Image from "next/image";
import { weddingPhotos } from "../../data/weddingPhotos";
import { useRef, useState } from "react";
import ButtonCreativeRight from "../ui/ButtonCreativeRight";


export type GalleryItem = {
  src: string;
  alt: string;
};

export function PerspectiveGallery({
  title = "The colours of a wedding",
  description = "Emotions framed in Photographs",
  items = weddingPhotos,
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
      <h2 className="max-w-2xl text-balance text-center text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
        {title.endsWith("wedding") ? (
          <>{title.slice(0, -7)}<span className="text-primary">wedding</span></>
        ) : title}
      </h2>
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
