"use client";

import Image from "next/image";
import ButtonCreativeTop from "../ui/Button";
import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useState } from "react";
import { weddingPhotos as IMAGES } from "./weddingPhotos";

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
    const spread = outer ? 36 : 39;
    // Pull the cards inward where the hero has extra horizontal space.
    return `calc(${side * p} * (${spread}cqw - clamp(0px, 12.5cqw - 12.5cqh, 7.5cqw)) + ${side * shift}px)`;
  });
  const y = useTransform(() => {
    const p = progress.get();
    return `calc(${(offset * 19 + 2) * p}cqh + ${pointerY.get() * p}px)`;
  });
  const rotate = useTransform(progress, [0, 1], [side * row * 3, side * offset * 6]);

  return (
    <motion.div
      style={{ x, y, rotate }}
      className="absolute w-[min(28cqw,21cqh)] md:w-[min(25cqw,24cqh)] hover:z-10"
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
      className="relative isolate flex h-[max(36rem,calc(100svh-5rem-env(safe-area-inset-bottom)))] select-none items-center justify-center overflow-hidden bg-background [container-type:size]"
      onWheel={event => {
        if (!event.ctrlKey && event.deltaY > 2) setOpen(true);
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
      <motion.div style={{ opacity, y }} className="flex w-[51%] flex-col items-center text-center mix-blend-multiply">
        <Image
          src="/logo.png"
          alt="Saga of Souls"
          width={1254}
          height={1254}
          sizes="(max-width: 505px) 38vw, 192px"
          loading="eager"
          className="h-auto w-[min(38cqw,21cqh,12rem)]"
        />
        <h1 id="hero-title" className="mt-[1.5cqh] text-[min(7.8cqw,9.4cqh,5.5rem)] leading-[0.92] font-medium tracking-[-0.045em]">
          Best Bengali<br />
          <em className="text-primary">Wedding Photographers.</em>
        </h1>
        <motion.div style={{ scaleX: opacity }} className="my-[2cqh] h-px w-20 bg-primary" />
        <p className="max-w-[36ch] text-sm leading-relaxed text-secondary sm:text-base lg:text-lg">
          We capture emotions in its purests form. 
        </p>
        <div inert={!open} className="mt-[2.5cqh] flex flex-col items-center gap-2 sm:flex-row sm:gap-4 text-base lg:[&>a]:h-12 lg:[&>a]:w-36">
          <ButtonCreativeTop href="/faq">FAQs</ButtonCreativeTop>
          <ButtonCreativeTop href="/contact">Get a Quote</ButtonCreativeTop>
        </div>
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
        onClick={() => setOpen(value => !value)}
        className="absolute bottom-[4cqh] z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-secondary/20 bg-secondary/10 text-secondary shadow-sm transition-colors hover:border-secondary/40 hover:bg-secondary/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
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
