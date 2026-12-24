"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

// Sample roster pending studio confirmation.
const members = [
  { name: "David Kim", role: "Lead Photographer", image: "david", category: "Photography" },
  { name: "Sarah Chen", role: "Director of Photography", image: "sarah", category: "Film" },
  { name: "James Mitchell", role: "Film Editor", image: "james", category: "Editing" },
  { name: "Marcus Rodriguez", role: "Cinematographer", image: "marcus", category: "Film" },
  { name: "Olivia Koe", role: "Photographer", image: "olivia", category: "Photography" },
  { name: "Amara Okonkwo", role: "Photo Editor", image: "amara", category: "Editing" },
];

const categories = ["All", ...new Set(members.map(member => member.category))];

export default function TeamGrid() {
  const [active, setActive] = useState("All");
  const reducedMotion = useReducedMotion();
  const visible = members.filter(member => active === "All" || member.category === active);

  return (
    <>
      <div role="group" aria-label="Filter by discipline" className="my-9 flex flex-wrap justify-center gap-2 md:my-12">
        {categories.map(category => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className="min-h-11 cursor-pointer rounded-full border border-border px-3 text-sm font-semibold text-secondary transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-background sm:px-6"
          >
            {category}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{visible.length} team members shown</p>
      <ul className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map(member => (
            <motion.li
              key={member.image}
              layout={!reducedMotion}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.35 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-md bg-surface"
            >
              <Image
                src={`/team/${member.image}.webp`}
                alt=""
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
                className="object-cover object-top grayscale group-hover:grayscale-0 motion-safe:transition-[filter,scale] motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-foreground/95 via-foreground/50 via-25% to-transparent to-60% p-6 text-background">
                <h2 className="text-4xl leading-tight font-medium tracking-tight">{member.name}</h2>
                <p className="mt-1 text-sm font-medium">{member.role}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
