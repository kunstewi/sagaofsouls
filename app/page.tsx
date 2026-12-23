import YouTubePlayer from "./components/sections/YouTubePlayer";
import CurtainSplitHero from "./components/sections/Hero";

export default function Home() {
  return (
    <main>
      <CurtainSplitHero />
      <YouTubePlayer videoId="jfK1-BOtBXk" />
    </main>
  );
}
