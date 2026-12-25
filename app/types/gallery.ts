import type { Photo } from "./photos";

export type GalleryItem = Photo;

export type PerspectiveGalleryProps = {
  title?: string;
  description?: string;
  items: GalleryItem[];
  className?: string;
};
