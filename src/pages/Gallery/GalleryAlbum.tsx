import type { FC } from "react";
import { Link, useParams } from "react-router";
import { GalleryAlbumHeader } from "../../components/gallery/GalleryAlbumHeader";
import { GalleryAlbumView } from "../../components/gallery/GalleryAlbumView";
import { getGalleryAlbum } from "../../data/gallery";

export const GalleryAlbum: FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const album = slug ? getGalleryAlbum(slug) : undefined;

  if (!album) {
    return (
      <main className="flex min-h-screen w-full flex-col items-center justify-center gap-5 bg-[#050505] px-6 pt-28 text-center">
        <h1 className="text-3xl font-bold text-white">Album not found</h1>
        <p className="max-w-md text-white/70">
          The album you are looking for may have been moved or does not exist.
        </p>
        <Link
          to="/gallery"
          className="rounded-md bg-[#e41e26] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c91a20]"
        >
          Back to Gallery
        </Link>
      </main>
    );
  }

  return (
    <main className="w-full overflow-x-clip">
      <GalleryAlbumHeader album={album} />
      <section className="flex w-full flex-col items-start gap-8 px-6 py-16 sm:px-8 lg:py-20">
        <GalleryAlbumView media={album.media} title={album.title} />
      </section>
    </main>
  );
};
