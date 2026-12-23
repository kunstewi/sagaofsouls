"use client";

import { motion, useReducedMotion } from "framer-motion";
import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";
import ButtonCreativeRight from "../ui/ButtonCreativeRight";

type Player = {
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  getVolume(): number;
  setVolume(volume: number): void;
  playVideo(): void;
  pauseVideo(): void;
  getPlayerState(): number;
  destroy(): void;
};

type YouTubeAPI = {
  Player: new (element: HTMLElement, options: {
    videoId: string;
    playerVars: { controls: 0; playsinline: number; origin: string };
    events: {
      onReady: (event: { target: Player }) => void;
      onAutoplayBlocked: (event: { target: Player }) => void;
      onError: () => void;
    };
  }) => Player;
};

declare global {
  interface Window {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function FloralBorder() {
  const id = useId();
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      <defs>
        <g id={`${id}-sprig`}>
          <path fill="#ad803c" d="M13 0Q5 0 2-8Q10-8 13 0M35 0Q43 0 46-8Q38-8 35 0" />
          <g transform="translate(24 1)" fill="#c24c50" stroke="#8a0002" strokeWidth=".8">
            {[-72, -36, 0, 36, 72].map(angle => (
              <path key={angle} transform={`rotate(${angle})`}
                d="M0 0C-3-3-7-14 0-15C7-14 3-3 0 0Z" />
            ))}
            <circle r="5" fill="#f5bf63" />
          </g>
          <circle cx="24" cy="-7" r="1.2" fill="#ffe2a4" />
        </g>
        <pattern id={`${id}-row`} patternUnits="userSpaceOnUse" width="48" height="16" y="-16">
          <use href={`#${id}-sprig`} y="16" />
        </pattern>
        <pattern id={`${id}-column`} href={`#${id}-row`} patternTransform="rotate(-90)" />
      </defs>
      {[1, -1].map(direction => (
        <g key={direction}>
          <svg x="24" y={direction === 1 ? 0 : "100%"} width="calc(100% - 48px)" height="16" overflow="visible">
            <rect y="-16" width="100%" height="16" transform={`scale(1 ${direction})`} fill={`url(#${id}-row)`} />
          </svg>
          <svg x={direction === 1 ? 0 : "100%"} y="24" width="16" height="calc(100% - 48px)" overflow="visible">
            <rect x="-16" width="16" height="100%" transform={`scale(${direction} 1)`} fill={`url(#${id}-column)`} />
          </svg>
        </g>
      ))}
    </svg>
  );
}

export default function YouTubePlayer({ videoId }: { videoId: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [load, setLoad] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [player, setPlayer] = useState<Player | null>(null);
  const resume = useRef(true);
  const attemptingSound = useRef(false);
  const [showSound, setShowSound] = useState(false);
  const preferenceKey = `film-sound:${videoId}`;

  function enableSound() {
    if (!player) return;
    if (player.getVolume() === 0) player.setVolume(50);
    player.unMute();
    if (player.getPlayerState() !== 1) player.playVideo();
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setLoad(true);
      setVisible(entry.intersectionRatio >= 0.55);
    }, { threshold: [0, 0.55], rootMargin: "0px 0px -80px" });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!load) return;
    const container = host.current!;
    let instance: Player | undefined;
    const initialize = () => {
      if (!window.YT?.Player || instance) return;
      // YouTube replaces its target with an iframe. Keep React's host intact.
      instance = new window.YT.Player(container.appendChild(document.createElement("div")), {
        videoId,
        playerVars: { controls: 0, playsinline: 1, origin: window.location.origin },
        events: {
          onReady: ({ target }) => {
            let muted = false;
            try {
              muted = sessionStorage.getItem(preferenceKey) === "muted";
            } catch {
              // The iframe still retains its volume when storage is unavailable.
            }
            if (muted) target.mute();
            else target.unMute();
            setPlayer(target);
          },
          onAutoplayBlocked: ({ target }) => {
            // Retry only once, even if the browser blocks muted playback too.
            if (!attemptingSound.current) return;
            attemptingSound.current = false;
            target.mute();
            setShowSound(true);
            target.playVideo();
          },
          onError: () => setFailed(true),
        },
      });
    };
    window.onYouTubeIframeAPIReady = initialize;
    initialize();
    return () => {
      if (window.onYouTubeIframeAPIReady === initialize) delete window.onYouTubeIframeAPIReady;
      instance?.destroy();
    };
  }, [load, videoId, preferenceKey]);

  // YouTube has no public volume-change event for its native controls.
  useEffect(() => {
    if (!player || !visible || failed) return;
    let previous: boolean | undefined;
    const timer = window.setInterval(() => {
      if (player.getPlayerState() !== 1) return;
      const muted = player.isMuted() || player.getVolume() === 0;
      setShowSound(muted);
      if (previous === muted) return;
      previous = muted;
      try {
        sessionStorage.setItem(preferenceKey, muted ? "muted" : "enabled");
      } catch {
        // Storage may be disabled in private browsing.
      }
    }, 400);
    return () => window.clearInterval(timer);
  }, [player, visible, failed, preferenceKey]);

  useEffect(() => {
    if (!player || failed) return;
    if (visible) {
      if (resume.current && !reduce) {
        attemptingSound.current = true;
        player.playVideo();
      }
    } else if ([1, 3].includes(player.getPlayerState())) {
      player.pauseVideo();
      resume.current = true;
    } else if ([0, 2].includes(player.getPlayerState())) {
      resume.current = false;
    }
    return () => {
      attemptingSound.current = false;
    };
  }, [player, visible, reduce, failed]);

  return (
    <section aria-label="Featured film" className="px-5 pt-20 pb-32 sm:px-[max(20px,3vw)]">
      <h2 className="mb-20 text-center text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
        Featured <span className="text-primary">Film</span>
      </h2>
      {load && <Script src="https://www.youtube.com/iframe_api" onError={() => setFailed(true)} />}
      <div ref={frame} className="relative mx-auto w-full max-w-[min(96rem,150svh)]">
        {showSound && !failed && (
          <motion.button
            type="button"
            onClick={enableSound}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="absolute bottom-full left-1/2 mb-6 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-background shadow-md hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4 5 9H2v6h3l6 5zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />
            </svg>
            Tap to enable sound
          </motion.button>
        )}
        <motion.div
          initial={false}
          animate={load || reduce
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 48, scale: 0.96 }}
          transition={{ duration: reduce ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <FloralBorder />
          <div className="relative rounded-[25px] border-[6px] border-solid border-primary bg-background p-[3px] shadow-[0_24px_60px_-24px] shadow-primary-dark/25 sm:rounded-[30px] sm:border-[10px] sm:p-1">
            <div className="relative aspect-video min-h-[200px] overflow-hidden rounded-2xl bg-foreground">
              <div ref={host} className="size-full [&>iframe]:size-full" />
              {(!player || failed) && (
                <a href={`https://www.youtube.com/watch?v=${videoId}`}
                  className="absolute inset-0 grid place-items-center bg-cover bg-center"
                  style={{ backgroundImage: `url(https://i.ytimg.com/vi/${videoId}/hqdefault.jpg)` }}>
                  <span className="rounded-full bg-background px-5 py-3 text-sm font-semibold text-primary">
                    {failed ? "Watch on YouTube" : "▶ Play on YouTube"}
                  </span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
      <div className="mt-12 flex justify-center">
        <ButtonCreativeRight href="/films">Explore more films</ButtonCreativeRight>
      </div>
    </section>
  );
}
