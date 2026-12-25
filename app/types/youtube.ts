export type Player = {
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

export type YouTubeAPI = {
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

export type YouTubePlayerProps = { videoId: string };
