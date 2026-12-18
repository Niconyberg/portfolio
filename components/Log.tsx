import { STREAMS, type Entry } from "@/content/entries";
import { EntryMedia } from "@/components/EntryMedia";

/** The whole log: one full-screen slide per entry, newest first. */
export function Log({ entries }: { entries: Entry[] }) {
  const total = String(entries.length).padStart(2, "0");

  return (
    <div id="log">
      {entries.map((e, i) => (
        <section
          key={i}
          className={`slide log${e.note ? " log-note" : ""}`}
          aria-label={`${e.date}: ${e.title}`}
        >
          <div className="log-year">
            <span className="kicker">
              04 / 04 — Log · {String(i + 1).padStart(2, "0")} / {total}
            </span>
            <span className="year" data-reveal aria-hidden="true">
              {e.year}
            </span>
          </div>
          <article className="log-body">
            <div className="log-meta" data-reveal>
              <span className="stream">{STREAMS[e.stream]}</span>
              <span>{e.date}</span>
            </div>
            <h3 data-reveal style={{ ["--i" as string]: 1 }}>
              {e.title}
            </h3>
            {e.body && (
              <div
                className="log-text"
                data-reveal
                style={{ ["--i" as string]: 2 }}
                dangerouslySetInnerHTML={{ __html: e.body }}
              />
            )}
            {e.media && e.media.length > 0 && (
              <div data-reveal style={{ ["--i" as string]: 3 }}>
                <EntryMedia media={e.media} />
              </div>
            )}
            {e.metrics && e.metrics.length > 0 && (
              <div className="metrics" data-reveal style={{ ["--i" as string]: 4 }}>
                {e.metrics.map((m, j) => (
                  <div className="metric" key={j}>
                    <div className="m-num">{m.num}</div>
                    <div className="m-lbl">{m.lbl}</div>
                  </div>
                ))}
              </div>
            )}
          </article>
        </section>
      ))}
    </div>
  );
}
