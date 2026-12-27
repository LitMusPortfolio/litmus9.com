import { Option } from "effect";
import type { ReactNode } from "react";

import { youtubeThumbnailOf } from "#/pages/works/lib/youtube";

import { PlayOverlay } from "./play-overlay";

const YoutubeThumbnail = ({
  link,
  title,
  thumbnail,
}: Readonly<{ link: string; title: string; thumbnail?: string | undefined }>): ReactNode => {
  const youtubeThumbnail = youtubeThumbnailOf(link);
  const src = thumbnail ?? Option.getOrUndefined(youtubeThumbnail);
  if (src === undefined) {
    return <div className="bg-background size-full" />;
  }
  return (
    <>
      <img
        src={src}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="absolute top-0 left-0 size-full object-cover text-transparent"
      />
      {Option.isSome(youtubeThumbnail) ? <PlayOverlay /> : null}
    </>
  );
};

export { YoutubeThumbnail };
