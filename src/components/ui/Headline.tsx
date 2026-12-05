import type { FC } from "react";

export const Headline: FC<{
  heading: string;
  title?: string;
}> = ({ heading, title }) => {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold tracking-wide text-[#e41e26] uppercase">
        {heading}
      </span>
      {title && (
        <span className="text-lg font-semibold text-[#050505] md:text-xl">
          {title}
        </span>
      )}
    </div>
  );
};
