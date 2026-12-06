import {
  galleryAlbumTitles,
  galleryCovers,
  galleryMedia,
  galleryVideos,
} from "../generated/gallery-media";
import type { GalleryAlbum, GalleryMedia } from "../types/gallery";

interface GalleryAlbumOverrides {
  title?: string;
  description?: string;
}

const albumOverrides: Record<string, GalleryAlbumOverrides> = {
  "gilgal2026-convention": {
    description:
      "GILGAL2026 is the annual Believers Gospel Mission convention — a powerful gathering of worship, the Word, and divine impartation. Relive the moments that marked this year's convention.",
  },
  "gilgal2026-convention-day-4": {
    description:
      "Highlights from Day 4 of the GILGAL2026 Convention — moments of worship, the Word, and fellowship captured on the final day of the gathering.",
  },
  "gilgal2026-convention-sunday-service-day-5": {
    description:
      "Moments from the Sunday Service of the GILGAL2026 Convention — a day of worship, thanksgiving, and the Word as the convention drew to a close.",
  },
};

const buildImageMedia = (title: string, images: string[]): GalleryMedia[] =>
  images.map((src, index) => ({
    type: "image",
    src,
    alt: `${title} — photo ${index + 1} of ${images.length}`,
  }));

const buildAlbum = (slug: string): GalleryAlbum | null => {
  const overrides = albumOverrides[slug] ?? {};
  const title = overrides.title ?? galleryAlbumTitles[slug] ?? slug;
  const images = galleryMedia[slug] ?? [];
  const videos = galleryVideos[slug] ?? [];
  const coverSrc = galleryCovers[slug] ?? images[0];

  if (!coverSrc) return null;

  const media: GalleryMedia[] = [
    ...buildImageMedia(title, images),
    ...videos.map((src, index) => ({
      type: "video" as const,
      src,
      thumbnail: coverSrc,
      title: `${title} — video ${index + 1}`,
    })),
  ];

  return {
    slug,
    title,
    description: overrides.description,
    media,
    coverImage: {
      type: "image",
      src: coverSrc,
      alt: `${title} — cover photo`,
    },
  };
};

export const galleryAlbums: GalleryAlbum[] = Object.keys(galleryMedia)
  .map(buildAlbum)
  .filter((album): album is GalleryAlbum => album !== null)
  .filter((album) => album.media.length > 0);

export const getGalleryAlbum = (slug: string): GalleryAlbum | undefined =>
  galleryAlbums.find((album) => album.slug === slug);

export const getGalleryAlbumPath = (album: GalleryAlbum): string =>
  `/gallery/${album.slug}`;
