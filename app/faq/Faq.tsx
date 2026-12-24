"use client";

import Blocks from "../components/ui/Blocks";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const questions = [
  ["How do we check your availability?", "Send us your wedding date, venue or city, and a list of the celebrations you’re planning. If your dates are flexible, include the options you’re considering."],
  ["Can we book both photos and a film?", "Yes, we photograph and film weddings. Tell us which events you’d like covered and whether you want both formats for each one."],
  ["What should we include in a quote request?", "Along with your dates and venues, share the approximate guest count, the start and end times of each event, and any extras you have in mind, like a pre-wedding shoot."],
  ["Where should we shoot our pre-wedding photos?", "Start with a place that means something to you. The café where you met or a familiar stretch of coastline can make the photographs feel like yours. Check whether the location requires permission for a shoot."],
  ["What if we’re shy in front of the camera?", "You don’t need to practise poses. Try taking a walk together or telling each other a story. It gives you something familiar to do while we capture the little moments in between."],
  ["How can we plan family portraits?", "Make a short list of the groups you’d love to have together. Ask someone who knows both families to gather everyone, and choose a time when the people on your list will be nearby."],
  ["Do you work on projects beyond weddings?", "Yes. We also make music videos and photograph corporate events, teams, products and workplaces. Share your brief, intended audience and ideal shoot date when you get in touch."],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const [wave, setWave] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function greet() {
    window.clearTimeout(timer.current);
    setWave(true);
    timer.current = window.setTimeout(() => setWave(false), 1300);
  }

  useEffect(() => {
    const hello = window.setTimeout(greet, 650);
    return () => {
      window.clearTimeout(hello);
      window.clearTimeout(timer.current);
    };
  }, []);

  function navigate(event: KeyboardEvent, index: number) {
    const count = questions.length;
    const targets: Record<string, number> = {
      ArrowDown: (index + 1) % count,
      ArrowUp: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    buttons.current[targets[event.key]]?.focus();
  }

  return (
    <main className="relative isolate grid min-h-svh w-full items-center overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10 [container-type:size]">
        <Blocks />
      </div>
      <section
        aria-labelledby="faq-title"
        className="group/card grid w-full grid-cols-1 items-start gap-4 px-[6vw] pt-12 pb-[calc(100px+env(safe-area-inset-bottom))] motion-safe:animate-[faq-rise_.48s_ease-out_backwards] min-[801px]:grid-cols-[40%_1fr] min-[801px]:gap-[6%] min-[801px]:px-[8vw] min-[801px]:pt-[clamp(60px,6vw,100px)]"
      >
        <div className="text-center text-[clamp(32px,9vw,48px)] min-[801px]:text-left min-[801px]:text-[clamp(36px,4.35vw,54px)]">
          <h1 id="faq-title" className="font-heading font-medium leading-[0.95] tracking-tight">
            Frequently asked <br /><em className="text-primary">questions</em>
          </h1>
          <div className="group/mascot relative mx-auto mt-[18px] w-[110px] mix-blend-multiply hue-rotate-[133deg] saturate-120 min-[801px]:mt-9 min-[801px]:w-[min(72%,245px)] motion-safe:data-[wave=true]:animate-[faq-bob_.45s_ease-in-out_2] [&_img]:h-auto [&_img]:w-full" aria-hidden="true" data-wave={wave}>
            <Image unoptimized src="/faq/M0.webp" width={497} height={580} alt="" />
            <Image unoptimized src="/faq/M1.webp" width={497} height={332} alt="" className="absolute inset-0 opacity-0 group-has-[.faq-list:hover]/card:opacity-100 group-has-[.faq-list:focus-within]/card:opacity-100" />
            <Image unoptimized src="/faq/M2.webp" width={497} height={332} alt="" className="absolute inset-0 opacity-0 group-data-[wave=true]/mascot:opacity-100" />
          </div>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer], index) => {
            const expanded = open === index;
            return (
              <div key={question} className="border-b border-border motion-safe:animate-[faq-rise_.48s_ease-out_backwards]" style={{ animationDelay: index * 55 + "ms" }}>
                <h2>
                  <button
                    className="group flex w-full scroll-my-[100px] cursor-pointer items-center justify-between gap-4 py-4 text-left font-body text-[1.0625rem] leading-[1.45] font-semibold text-primary-dark min-[801px]:py-[19px]"
                    ref={node => { buttons.current[index] = node; }}
                    aria-expanded={expanded}
                    aria-controls={`answer-${index}`}
                    onKeyDown={event => navigate(event, index)}
                    onClick={() => {
                      setOpen(expanded ? null : index);
                      if (!expanded) greet();
                    }}
                  >
                    {question}
                    <span aria-hidden="true" className="relative h-0.5 w-4 shrink-0 bg-primary">
                      <span className="absolute inset-0 rotate-90 bg-primary group-aria-expanded:rotate-0 motion-safe:transition-transform motion-safe:duration-250" />
                    </span>
                  </button>
                </h2>
                <div id={`answer-${index}`} className="grid grid-rows-[1fr] inert:grid-rows-[0fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-360 motion-safe:not-inert:[&_p]:animate-[faq-rise_.3s_.08s_backwards]" inert={!expanded}>
                  <div className="overflow-hidden">
                    <p className="pr-[18px] pb-5 text-[.94rem] leading-[1.7] text-secondary">{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
          <p className="mt-6 text-sm text-secondary">
            Still have questions? <Link className="font-semibold text-primary underline underline-offset-4" href="/contact">Get in touch</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
