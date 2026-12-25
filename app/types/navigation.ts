import type { MotionValue } from "framer-motion";
import type { ReactElement } from "react";

export type NavigationItem = { label: string; href: string; icon: ReactElement };

export type DockItemProps = {
  item: NavigationItem;
  mouseX: MotionValue<number>;
  active: boolean;
};
