import Blocks from "../components/ui/Blocks";
import Team from "./Team";

export const metadata = {
  title: "Meet our Team | Saga of Souls",
  description: "Meet the creative team behind Saga of Souls wedding photography.",
};

export default function TeamPage() {
  return (
    <main className="relative isolate">
      <Blocks />
      <Team />
    </main>
  );
}
