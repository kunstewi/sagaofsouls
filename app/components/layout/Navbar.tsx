"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useRef } from "react";

const items = [
  { label: "Home", href: "/", icon: <path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z" /> },
  { label: "Films", href: "/films", icon: <>
    <path d="M12 22a10 10 0 1 1 8-4l-3 4h5M12 22h5" />
    <circle cx="12" cy="7" r="1.6" /><circle cx="12" cy="17" r="1.6" />
    <circle cx="7" cy="12" r="1.6" /><circle cx="17" cy="12" r="1.6" />
  </> },
  { label: "Photos", href: "/photos", icon: <>
    <rect x="6" y="2" width="16" height="16" rx="2" />
    <circle cx="11" cy="7" r="1.5" />
    <path d="M6 16l4-4 2 2 5-5 5 5M2 6v14q0 2 2 2h14" />
  </> },
  { label: "About", href: "/about", icon: <>
    <circle cx="12" cy="12" r="10" /><path d="M12 11v5m0-9v.3" />
  </> },
  { label: "Team", href: "/team", icon: <>
    <circle cx="9" cy="8" r="4" />
    <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 4a4 4 0 0 1 0 8m2 3a5 5 0 0 1 4 5v1" />
  </> },
  { label: "Blogs", href: "/blogs", icon: <>
    <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />
  </> },
  { label: "FAQs", href: "/faq", icon: <>
    <path d="M20 15a3 3 0 0 1-3 3H9l-5 4V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3Z" />
    <path d="M10 8a2 2 0 1 1 3 1.73c-.7.4-1 .77-1 1.77M12 14.5h.01" />
  </> },
  { label: "Contact", href: "/contact", icon: <path d="M5 3h3l2 5-3 3q2 4 6 6l3-3 5 2v3q0 3-4 2C10 20 4 14 3 7Q2 3 5 3Z" /> },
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
  const size = useSpring(useTransform(distance, [-100, 0, 100], [40, 60, 40]), {
    mass: 0.1, stiffness: 150, damping: 12,
  });

  return (
    <Link
      ref={ref}
      href={item.href}
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      className="group relative rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <motion.span
        style={{ width: size, height: size }}
        className="flex max-w-[calc(12.5vw_-_9px)] max-h-[calc(12.5vw_-_9px)] items-center justify-center rounded-full border border-white/70 bg-background/60 shadow-[inset_0_1px_1px_#ffffff80,0_1px_3px_#200e001a] text-secondary transition-colors group-hover:border-primary/40 group-hover:bg-surface group-hover:text-primary group-aria-[current=page]:border-primary group-aria-[current=page]:bg-primary group-aria-[current=page]:text-background min-[480px]:max-h-none min-[480px]:max-w-none"
      >
        <svg aria-hidden="true" className="size-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {item.icon}
        </svg>
      </motion.span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 rounded-xl bg-primary px-3 py-2 text-sm text-background opacity-0 shadow-lg group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-safe:transition-all">
        {item.label}
        <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-primary" />
      </span>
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
      className="fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 mx-auto flex h-14 w-fit items-center min-[480px]:items-end gap-1 rounded-full border border-white/70 bg-surface/90 supports-backdrop-filter:bg-surface/45 bg-linear-to-br from-white/45 via-white/10 to-transparent p-2 shadow-[inset_0_1px_1px_#ffffffcc,inset_0_-1px_2px_#49382f1a,0_6px_24px_#200e0026] backdrop-blur-xl backdrop-saturate-150 min-[480px]:gap-2"
    >
      {items.map(item => (
        <Fragment key={item.href}>
          <DockItem item={item} active={pathname === item.href} mouseX={mouseX} />
          {["/", "/photos", "/team"].includes(item.href) && (
            <span aria-hidden="true" className="h-2/3 w-px shrink-0 self-center bg-border" />
          )}
        </Fragment>
      ))}
    </nav>
  );
}
