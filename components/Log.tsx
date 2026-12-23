import { STREAMS, type Entry } from "@/content/entries";
import { EntryMedia } from "@/components/EntryMedia";

/** The whole log: one full-screen slide per year, newest first. */
export function Log({ entries }: { entries: Entry[] }) {
  const years: { year: number; items: Entry[] }[] = [];
  for (const e of entries) {
    const last = years[years.length - 1];
    if (last && last.year === e.year) last.items.push(e);
    else years.push({ year: e.year, items: [e] });
  }

  return (
    <div id="log">
      {years.map(({ year, items }) => (
        <section
          key={year}
          className={`slide log${items.length > 1 ? " log-many" : ""}`}
          aria-label={String(year)}
        >
          <div className="log-year">
            <span className="year" data-reveal aria-hidden="true">
              {year}
            </span>
          </div>
          <div className="log-body">
            {items.map((e, i) => (
              <article
                key={i}
                className={`log-entry is-${e.stream}${e.note ? " log-note" : ""}`}
                data-reveal
                style={{ ["--i" as string]: i + 1 }}
              >
                {(STREAMS[e.stream] || e.date !== String(e.year)) && (
                  <div className="log-meta">
                    {STREAMS[e.stream] && (
                      <span className={`stream stream-${e.stream}`}>
                        {STREAMS[e.stream]}
                      </span>
                    )}
                    {e.date !== String(e.year) && <span>{e.date}</span>}
                  </div>
                )}
                <h3>{e.title}</h3>
                {e.body && (
                  <div
                    className="log-text"
                    dangerouslySetInnerHTML={{ __html: e.body }}
                  />
                )}
                {e.media && e.media.length > 0 && (
                  <EntryMedia media={e.media} />
                )}
                {e.metrics && e.metrics.length > 0 && (
                  <div className="metrics">
                    {e.metrics.map((m, j) => (
                      <div className="metric" key={j}>
                        <div className="m-num">{m.num}</div>
                        <div className="m-lbl">{m.lbl}</div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
