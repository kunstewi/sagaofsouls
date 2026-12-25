import { getHomeMedia } from "./data/home";
import CTASection from "./components/sections/CTASection";
import Testimonials from "./components/sections/Testimonials";
import Services from "./components/sections/Services";
import CoupleSearch from "./components/ui/CoupleSearch";
import { PerspectiveGallery } from "./components/sections/PerspectiveGallery";
import YouTubePlayer from "./components/sections/YouTubePlayer";
import CurtainSplitHero from "./components/sections/Hero";

export default function Home() {
  const { heroPhotos, galleryPhotos, film } = getHomeMedia();

  return (
    <main>
      <div className="relative min-h-dvh">
        <div className="absolute inset-x-0 top-4 z-20 mx-auto w-[min(20rem,90vw)]">
          <CoupleSearch />
        </div>
        <CurtainSplitHero photos={heroPhotos} />
      </div>
      <YouTubePlayer videoId={film.youtubeId} />
      <PerspectiveGallery items={galleryPhotos} />
      <Services />
      <Testimonials />
      <CTASection />
    </main>
  );
}
