"use client";

// Adapted from Khoa Phan's Stacking Cards (https://www.pldkhoa.dev).
import { Children, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function StackingCardItem({ children, index, count, progress }: {
  children: ReactNode;
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  const scale = useTransform(
    progress,
    [index / count, 1],
    [1, 1 - (count - index - 1) * 0.035],
  );

  return (
    <div
      className="motion-safe:[@media(min-height:42rem)]:sticky"
      style={{ top: `calc(6svh + ${index * 1.25}rem)` }}
    >
      <motion.div className="origin-top motion-reduce:transform-none! [@media(max-height:42rem)]:transform-none!" style={{ scale }}>
        {children}
      </motion.div>
    </div>
  );
}

export default function StackingCards({ children }: { children: ReactNode }) {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end end"],
  });
  const cards = Children.toArray(children);

  return (
    <div ref={target} className="grid gap-8 motion-safe:[@media(min-height:42rem)]:gap-[18svh] motion-safe:[@media(min-height:42rem)]:pb-[22svh]">
      {cards.map((card, index) => (
        <StackingCardItem key={index} index={index} count={cards.length} progress={scrollYProgress}>
          {card}
        </StackingCardItem>
      ))}
    </div>
  );
}
