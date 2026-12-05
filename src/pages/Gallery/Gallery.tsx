import type { FC } from "react";
import { GalleryAlbumGrid } from "../../components/gallery/GalleryAlbumGrid";
import { GalleryHero } from "../../components/gallery/GalleryHero";

export const Gallery: FC = () => {
  return (
    <main className="w-full overflow-x-clip">
      <GalleryHero />
      <GalleryAlbumGrid />
    </main>
  );
};
