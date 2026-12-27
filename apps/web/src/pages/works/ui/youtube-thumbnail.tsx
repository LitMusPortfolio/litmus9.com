import { Option } from "effect";
import type { ReactNode } from "react";

import { youtubeThumbnailOf } from "#/pages/works/lib/youtube";

import { PlayOverlay } from "./play-overlay";

type YoutubeThumbnailProps = Readonly<{
  link: string;
  title: string;
  thumbnail?: string | undefined;
}>;

const ThumbnailImage = ({ src, title }: Readonly<{ src: string; title: string }>): ReactNode => (
  <img
    src={src}
    alt={title}
    loading="lazy"
    className="absolute top-0 left-0 size-full object-cover text-transparent"
  />
);

const YoutubeThumbnail = ({ link, title, thumbnail }: YoutubeThumbnailProps): ReactNode =>
  Option.match(Option.fromNullishOr(thumbnail), {
    onNone: () =>
      Option.match(youtubeThumbnailOf(link), {
        onNone: () => <div className="bg-background size-full" />,
        onSome: (src) => (
          <>
            <ThumbnailImage src={src} title={title} />
            <PlayOverlay />
          </>
        ),
      }),
    onSome: (src) => <ThumbnailImage src={src} title={title} />,
  });

export { YoutubeThumbnail };
