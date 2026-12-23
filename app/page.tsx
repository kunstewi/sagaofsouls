import { PerspectiveGallery } from "./components/sections/PerspectiveGallery";
import YouTubePlayer from "./components/sections/YouTubePlayer";
import CurtainSplitHero from "./components/sections/Hero";

export default function Home() {
  return (
    <main>
      <div className="min-h-dvh">
        <CurtainSplitHero />
      </div>
      <YouTubePlayer videoId="jfK1-BOtBXk" />
      <PerspectiveGallery />
    </main>
  );
}
