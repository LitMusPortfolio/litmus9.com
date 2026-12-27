import { Option } from "effect";
import type { ReactNode } from "react";

import { youtubeThumbnailOf } from "#/pages/works/lib/youtube";

import { PlayOverlay } from "./play-overlay";

type YoutubeThumbnailProps = Readonly<{
  link: string;
  title: string;
  thumbnail?: string | undefined;
}>;

const YoutubeThumbnail = ({ link, title, thumbnail }: YoutubeThumbnailProps): ReactNode => {
  const youtubeThumbnail = youtubeThumbnailOf(link);
  const src = Option.fromNullishOr(thumbnail).pipe(Option.orElse(() => youtubeThumbnail));
  return Option.match(src, {
    onNone: () => <div className="bg-background size-full" />,
    onSome: (src) => (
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
    ),
  });
};

export { YoutubeThumbnail };
