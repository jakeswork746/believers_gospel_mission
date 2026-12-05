import type { FC } from "react";
import { ArrowDown, Camera } from "lucide-react";
import { galleryAlbums } from "../../data/gallery";

export const GalleryHero: FC = () => {
  const primaryAlbum = galleryAlbums[0];
  const coverA = primaryAlbum?.coverImage;
  const coverB = primaryAlbum?.media.find(
    (item) => item.type === "image" && item.src !== coverA?.src,
  );

  return (
    <section className="relative flex w-full overflow-hidden bg-[#050505]">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(circle at 82% 18%, rgba(228,30,38,0.4), transparent 42%)",
        }}
        aria-hidden="true"
      />

      <div className="relative grid w-full px-6 pt-44 pb-16 sm:px-8 lg:grid-cols-12 lg:pb-24">
        <div className="flex flex-col justify-center gap-6 lg:col-span-7 lg:pr-14">
          <div className="flex items-center gap-3" data-aos="fade-up">
            <Camera size={18} className="text-[#e41e26]" />
            <span className="text-sm font-semibold tracking-widest text-white/70 uppercase">
              01 / Gallery
            </span>
          </div>

          <h1
            className="text-3xl leading-tight font-bold text-white md:text-5xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Moments That Matter.
          </h1>

          <div
            className="flex flex-col gap-4 md:max-w-2xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <p className="text-base leading-relaxed text-white/80 md:text-lg">
              A visual collection of Believers Gospel Mission{"'"}s events,
              programs, outreaches, and moments of impact.
            </p>
            <p className="text-sm leading-relaxed text-white/70 md:text-base">
              Every album tells the story of people, faith, and transformation —
              explore our journey through the moments that shaped it.
            </p>
          </div>

          <a
            href="#albums"
            className="flex w-fit items-center gap-2 rounded-lg bg-[#e41e26] px-8 py-4 font-medium text-white transition-opacity duration-200 hover:opacity-90"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Explore the Albums <ArrowDown size={18} />
          </a>
        </div>

        {coverA && (
          <div
            className="relative hidden lg:col-span-5 lg:block"
            data-aos="fade-left"
            data-aos-delay="250"
          >
            <div className="relative aspect-[3/4] w-full">
              <div className="absolute -top-5 -left-5 h-full w-full border-2 border-[#e41e26]/50" />
              <img
                src={coverA.src}
                alt={coverA.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {coverB && coverB.type === "image" && (
              <div className="absolute -right-6 -bottom-10 hidden w-44 border-4 border-white shadow-2xl xl:block">
                <img
                  src={coverB.src}
                  alt={coverB.alt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
            )}

            <div className="absolute bottom-8 left-0 rounded-sm bg-[#e41e26] px-5 py-3">
              <span className="text-xs font-bold tracking-widest text-white uppercase">
                BGM · Moments of impact
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
