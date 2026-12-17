import Image from "next/image";
import type { Media } from "@/content/entries";
import { embedUrl } from "@/lib/embed";
import { InlineVideo } from "@/components/InlineVideo";

/** Items with an empty url are skipped, so drafts never show on the live site. */
export function EntryMedia({ media }: { media: Media[] }) {
  const filled = media.filter((m) =>
    "img" in m ? m.img : "video" in m ? m.video : m.link
  );
  if (filled.length === 0) return null;

  return (
    <div className="e-media">
      {filled.map((m, i) => {
        if ("img" in m) {
          return (
            <div key={i}>
              <figure className="m-img">
                <Image
                  src={m.img}
                  alt={m.cap || ""}
                  fill
                  sizes="(max-width: 720px) 100vw, 672px"
                />
              </figure>
              {m.cap && <div className="m-cap">{m.cap}</div>}
            </div>
          );
        }

        if ("video" in m && /\.(mp4|webm|mov)$/i.test(m.video)) {
          return (
            <figure key={i} className="m-clip" data-cursor="media">
              <InlineVideo
                src={m.video}
                poster={m.poster}
                label={m.cap || "Video"}
              />
              {m.cap && <figcaption className="m-cap">{m.cap}</figcaption>}
            </figure>
          );
        }

        if ("video" in m) {
          return (
            <div key={i} className="m-video">
              <iframe
                src={embedUrl(m.video)}
                allowFullScreen
                loading="lazy"
              />
            </div>
          );
        }

        const href = m.link;
        return (
          <a
            key={i}
            className="m-link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="arw">↗</span>
            {m.label || href}
          </a>
        );
      })}
    </div>
  );
}
