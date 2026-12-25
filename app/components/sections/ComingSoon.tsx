import type { ComingSoonProps } from "@/app/types/sections";
export default function ComingSoon({ label }: ComingSoonProps) {
  return (
    <main className="grid min-h-svh place-content-center gap-4 pb-20 text-center">
      <h1 className="text-7xl text-primary">{label}</h1>
      <p className="text-sm tracking-widest text-secondary uppercase">Coming soon</p>
    </main>
  );
}
