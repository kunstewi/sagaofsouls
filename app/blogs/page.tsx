import type { Metadata } from "next";
import Link from "next/link";
import Blocks from "../components/ui/Blocks";

export const metadata: Metadata = {
  title: "Wedding Photography & Film Blog | Saga of Souls",
  description:
    "Wedding stories and planning tips from the photographers and filmmakers at Saga of Souls. Explore our wedding photos and films while we prepare our first post.",
};

export default function BlogsPage() {
  return (
    <main className="relative isolate grid min-h-svh place-items-center overflow-hidden px-6 pt-16 pb-28 text-center">
      <div aria-hidden="true" className="absolute inset-0 -z-10 [container-type:size]">
        <Blocks />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Coming soon
        </p>
        <h1 className="mt-5 font-heading text-5xl leading-none tracking-tight sm:text-7xl">
          Wedding photography <br />
          <em className="text-primary">&amp; film blog</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-secondary">
          We’re preparing our first stories from behind the camera, with tips
          for planning your wedding portraits and making time for candid moments.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold text-primary underline underline-offset-4">
          <Link href="/photos">Browse wedding photos</Link>
          <Link href="/films">Watch wedding films</Link>
        </div>
      </div>
    </main>
  );
}
