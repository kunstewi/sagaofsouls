"use client";

import { useId, useState, type ReactNode } from "react";

type QuestionProps = {
  title: string;
  initiallyOpen: boolean;
  children: ReactNode;
};

export default function Question({ title, initiallyOpen, children }: QuestionProps) {
  const [open, setOpen] = useState(initiallyOpen);
  const id = useId();

  return (
    <li className="border-t border-border">
      <h2 className="font-body font-semibold">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex min-h-[79px] w-full cursor-pointer items-center justify-between gap-6 px-[18px] py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-primary"
        >
          {title}
          <svg
            className={`size-5 shrink-0 fill-primary transition-transform duration-250 ease-[cubic-bezier(.39,.575,.565,1)] motion-reduce:transition-none ${open ? "rotate-[135deg]" : ""}`}
            viewBox="0.972 0 28.167 28.167"
            aria-hidden="true"
          >
            <path d="M16.139 13V0h-2.167v13h-13v2.167h13v13h2.167v-13h13V13h-13Z" />
          </svg>
        </button>
      </h2>
      <p id={id} hidden={!open} className="-mt-0.5 pr-[19%] pb-[45px] pl-[18px] leading-6 text-secondary max-[801px]:pr-[42px] max-[801px]:pb-8">
        {children}
      </p>
    </li>
  );
}
