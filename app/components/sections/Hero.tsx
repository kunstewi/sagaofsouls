"use client";

import Image from "next/image";
import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

const IMAGES = [
  { src: "https://cdn.21st.dev/assets/mirror/e7/e7a332af3b7d4f1d9ed407976bcbb4515dff5926b4e5e21643141559e2ca9b72.jpg", alt: "Villa" },
  { src: "https://cdn.21st.dev/assets/mirror/11/1196eabb585176bc09874d358e4acb3c736f45f074651bac3008af3434aae79c.jpg", alt: "Pavilion" },
  { src: "https://cdn.21st.dev/assets/mirror/d6/d6fdc6667dca3237659ff8d3b71bdf2fd9d8eb705098e54bf84edb2aa4d7854b.jpg", alt: "Mansion" },
  { src: "https://cdn.21st.dev/assets/mirror/ef/efc2962ee9f3e9dc43ffbc5398e06e554ca8f08d7eef93e5b6589dc7aa5e5aee.jpg", alt: "Interior" },
  { src: "https://cdn.21st.dev/assets/mirror/b1/b1ff84a0e2287cc671952a2d44ecfa693a2fc16085ba564f275ab1c28db645db.jpg", alt: "Courtyard" },
  { src: "https://cdn.21st.dev/assets/mirror/44/447a16d360600da40bac95afbf1210dfec0719114b797697ce877e26bca54ceb.jpg", alt: "Facade" },
  { src: "https://cdn.21st.dev/assets/mirror/48/48db070b82ddcf8b658c59af85c75da59a27c6e58a5f00516c5f04e2bb56bfcc.jpg", alt: "Loft" },
  { src: "https://cdn.21st.dev/assets/mirror/03/034fafd261aa494f27831b60b82214ed41742abde84ff88545b7f0d4537a1688.jpg", alt: "Concrete" },
];

const SPRING_CONFIG = { stiffness: 65, damping: 22, mass: 0.5 };

type CardProps = {
  index: number;
  progress: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

function CurtainCard({ index, progress, pointerX, pointerY }: CardProps) {
  const side = index % 2 ? 1 : -1;
  const row = Math.floor(index / 2);
  const offset = row - 1.5;
  const outer = Math.abs(offset) > 1;
  const x = useTransform(() => {
    const p = progress.get();
    const shift = row * 4 * (1 - p) + pointerX.get() * p;
    return `calc(${side * p * (outer ? 36 : 39)}cqw + ${side * shift}px)`;
  });
  const y = useTransform(() => {
    const p = progress.get();
    return `calc(${offset * 19 * p}cqh + ${pointerY.get() * p}px)`;
  });
  const rotate = useTransform(progress, [0, 1], [side * row * 3, side * offset * 6]);

  return (
    <motion.div
      style={{ x, y, rotate }}
      className="absolute w-[min(18cqw,13cqh)] md:w-[min(16cqw,15cqh)] hover:z-10"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface shadow-xl shadow-foreground/20 ring-1 ring-foreground/10 motion-safe:transition-transform motion-safe:hover:scale-110">
        <Image src={IMAGES[index].src} alt={IMAGES[index].alt} fill unoptimized loading="eager" draggable={false} className="object-cover" />
      </div>
    </motion.div>
  );
}

export default function CurtainSplitHero() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  const progress = useSpring(0, SPRING_CONFIG);
  const curtain = useTransform(progress, [0, 1], [
    "M3 4H12Q12 11 12 14L12 21H3Z",
    "M3 4H12Q11 11 6 14L8 21H3Z",
  ]);
  const pointerX = useSpring(0, SPRING_CONFIG);
  const pointerY = useSpring(0, SPRING_CONFIG);
  const opacity = useTransform(progress, [0.55, 1], [0, 1]);
  const y = useTransform(progress, [0, 1], [30, 0]);

  useEffect(() => {
    const target = open ? 1 : 0;
    if (reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.jump(target);
      pointerX.jump(0);
      pointerY.jump(0);
    } else {
      progress.set(target);
    }
  }, [open, reduce, progress, pointerX, pointerY]);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex h-[max(36rem,calc(100svh-5rem-env(safe-area-inset-bottom)))] cursor-pointer select-none items-center justify-center overflow-hidden bg-background [container-type:size]"
      onClick={() => setOpen(value => !value)}
      onWheel={event => {
        if (!event.ctrlKey && Math.abs(event.deltaY) > 2) setOpen(event.deltaY > 0);
      }}
      onPointerMove={event => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 20);
        pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 16);
      }}
      onPointerLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[24px_24px] opacity-50 mask-radial-from-10% mask-radial-to-80%" />
      <motion.div style={{ opacity, y }} className="flex w-[51%] flex-col items-center text-center">
        <span className="text-[clamp(0.56rem,1vw,0.75rem)] font-bold uppercase tracking-[0.22em] text-primary">
            Saga Of Souls
        </span>
        <h1 id="hero-title" className="mt-5 text-[min(8.3vw,13cqh)] leading-[0.92] font-medium tracking-[-0.045em]">
          Best Bengali<br />
          <em className="text-primary">Wedding Photographers.</em>
        </h1>
        <motion.div style={{ scaleX: opacity }} className="my-6 h-px w-16 bg-primary" />
        <p className="max-w-[36ch] text-xs leading-relaxed text-secondary sm:text-base">
          We capture emotions in its purests form. 
        </p>
      </motion.div>
      {IMAGES.map(({ src }, index) => (
        <CurtainCard key={src} {...{ index, progress, pointerX, pointerY }} />
      ))}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="hero-title"
        aria-label={open ? "Close curtain" : "Open curtain"}
        title={open ? "Close curtain" : "Open curtain"}
        onClick={event => {
          event.stopPropagation();
          setOpen(value => !value);
        }}
        className="absolute bottom-[max(4rem,7cqh)] z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-secondary/20 bg-secondary/10 text-secondary shadow-sm transition-colors hover:border-secondary/40 hover:bg-secondary/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M1.5 4h21" />
          <motion.path d={curtain} fill="currentColor" fillOpacity={0.18} />
          <motion.path d={curtain} transform="translate(24 0) scale(-1 1)" fill="currentColor" fillOpacity={0.18} />
          <path d="M6 4v5m12-5v5" />
        </svg>
      </button>
    </section>
  );
}
