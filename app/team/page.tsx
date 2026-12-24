import Blocks from "../components/ui/Blocks";
import TeamGrid from "./TeamGrid";

export const metadata = {
  title: "Meet the Team | Saga of Souls",
  description: "Meet the photographers, filmmakers and editors behind Saga of Souls.",
};

export default function TeamPage() {
  return (
    <main className="relative isolate min-h-svh w-full bg-background">
      <div className="absolute inset-0 -z-10 max-h-svh [container-type:size]">
        <Blocks />
      </div>
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-32 md:px-10 md:pt-24">
        <h1 className="text-center text-6xl leading-[0.95] font-medium tracking-tight md:text-8xl">
          Meet the <em className="text-primary">team</em>
        </h1>
        <TeamGrid />
      </div>
    </main>
  );
}
