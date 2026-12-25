import type { MotionValue } from "framer-motion";
import type { ReactNode } from "react";

export type StackingCardItemProps = {
  children: ReactNode;
  index: number;
  count: number;
  progress: MotionValue<number>;
};

export type StackingCardsProps = { children: ReactNode };
