"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

import styles from "./Navbar.module.css";

const items = [
  { label: "Home", href: "/", icon: "/home.png" },
  { label: "Films", href: "/films", icon: "/films.png" },
  { label: "Photos", href: "/photos", icon: "/photos.png" },
  { label: "About", href: "/about", icon: "/about.png" },
  { label: "Team", href: "/team", icon: "/team.png" },
  { label: "FAQs", href: "/faq", icon: "/faq.png" },
  { label: "Contact", href: "/contact", icon: "/contact.png" },
];

type DockItemProps = {
  item: (typeof items)[number];
  mouseX: MotionValue<number>;
  active: boolean;
};

function DockItem({ item, mouseX, active }: DockItemProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const distance = useTransform(mouseX, x => {
    const rect = ref.current?.getBoundingClientRect();
    return rect ? x - rect.left - rect.width / 2 : Infinity;
  });
  const scale = useSpring(useTransform(distance, [-100, 0, 100], [1, 1.35, 1]), {
    mass: 0.1, stiffness: 150, damping: 12,
  });

  return (
    <Link
      ref={ref}
      href={item.href}
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      className={styles.item}
    >
      <motion.span className={styles.icon} style={{ scale }}>
        <Image src={item.icon} width={48} height={48} alt="" draggable={false} />
      </motion.span>
      <span aria-hidden="true" className={styles.tooltip}>{item.label}</span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();

  return (
    <nav
      aria-label="Main"
      onPointerMove={event => mouseX.set(!reduce && event.pointerType === "mouse" ? event.clientX : Infinity)}
      onPointerLeave={() => mouseX.set(Infinity)}
      className={styles.dock}
    >
      {items.map(item => (
        <DockItem key={item.href} item={item} active={pathname === item.href} mouseX={mouseX} />
      ))}
    </nav>
  );
}
