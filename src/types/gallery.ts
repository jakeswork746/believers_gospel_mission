export type GalleryMedia =
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "video";
      src: string;
      thumbnail?: string;
      title?: string;
    };

export interface GalleryAlbum {
  slug: string;
  title: string;
  description?: string;
  media: GalleryMedia[];
  coverImage: Extract<GalleryMedia, { type: "image" }>;
}
