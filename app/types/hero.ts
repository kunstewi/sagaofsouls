import type { MotionValue } from "framer-motion";
import type { Photo } from "./photos";

export type CurtainCardProps = {
  photo: Photo;
  index: number;
  progress: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

export type CurtainSplitHeroProps = { photos: Photo[] };
