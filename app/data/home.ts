import { featuredFilm } from "./videos";
import { weddingPhotos } from "./weddingPhotos";

export function getHomeMedia() {
  return {
    heroPhotos: weddingPhotos,
    galleryPhotos: weddingPhotos,
    film: featuredFilm,
  };
}
