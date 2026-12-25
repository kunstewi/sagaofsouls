import type * as React from "react";

export type ScriptBox = { x0: number; x1: number; top: number }
export type ScriptWord = { main: string; extra: string[]; width: number; top: number; bottom: number; boxes: ScriptBox[] }

export type Spot = { x: number; y: number; size: number; rotate: number; depth: number }

export type StickerKind = "burst" | "smiley" | "heart" | "bubble" | "daisy" | "camera" | "bolt"

export type StickerSpec =
  | StickerKind
  | {
      kind?: StickerKind
      /** Your own sticker art (an <img>, an <svg>…). Replaces `kind`. */
      node?: React.ReactNode
      /** Accessible name, e.g. "Smiley sticker". */
      label?: string
      /** Text on the burst / bubble stickers. */
      text?: string
      /** Position in % of the wordmark box; omit to let it find a letter. */
      x?: number
      y?: number
      /** Width in % of the wordmark box. */
      size?: number
      rotate?: number
    }

export type SocialKind = "linkedin" | "instagram" | "tiktok" | "x" | "youtube" | "dribbble"
export type Social = { kind: SocialKind; href: string; label?: string }
export type WorkLink = { title: string; href?: string }
export type Credit = { role: string; name: string; href?: string }

export interface StickerSlapFooterProps {
  /** The giant script wordmark. Letters a–z, `!` and `.`; anything else is a space. */
  wordmark?: string
  chatHref?: string
  chatLabel?: string
  workLabel?: string
  /** `[]` hides the column. */
  workLinks?: WorkLink[]
  studioLabel?: string
  testimonialLabel?: string
  testimonialHref?: string
  contactLabel?: string
  /** Click copies it (falls back to `mailto:`). `""` hides it. */
  email?: string
  copiedLabel?: string
  /** Small print under the contact lines. `""` hides it. */
  note?: string
  socials?: Social[]
  stickers?: StickerSpec[]
  /** `[]` hides the credits pill. */
  credits?: Credit[]
  /** Minimum height. Any definite CSS length. */
  height?: string
  /** Caps the wordmark's height so short words don't get enormous. */
  wordmarkMaxHeight?: string
  /** The frame. */
  paper?: string
  /** The panel. */
  panel?: string
  /** Text on the frame and the tags. */
  ink?: string
  /** The wordmark and the panel text. Defaults to `paper`. */
  cream?: string
  /** The nav starburst. */
  accent?: string
  fontSans?: string
  onStickerMove?: (index: number, x: number, y: number) => void
  className?: string
}

export type Placed = { x: number; y: number }

export type ScriptTextProps = { text: string; cx: number; cy: number; w: number; color: string; stroke?: number };

export type StickerArt = { shape: React.ReactNode; art: React.ReactNode };

export type StickerSvgProps = { kind: StickerKind; text?: string };

export type FooterHeadingProps = { children: string };

export type StickerDrag = { i: number; id: number; sx: number; sy: number; px: number; py: number; lx: number; t: number; tilt: number; w: number; h: number; went: boolean };
