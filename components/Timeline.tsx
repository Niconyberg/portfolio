import { STREAMS, type Entry } from "@/content/entries";
import { EntryMedia } from "@/components/EntryMedia";

export function Timeline({
  items,
}: {
  items: { entry: Entry; id: number }[];
}) {
  const entries = items.map((x) => x.entry);
  const showYear = entries.map(
    (e, i) => i === 0 || e.year !== entries[i - 1].year
  );

  const total = entries.length;

  // One entry per full-screen step. The step's year sits behind it as a
  // giant numeral; the first step of each year also carries the year mark
  // the ruler jumps to.
  return (
    <div className="timeline" id="timeline">
      {entries.map((e, i) => {
        return (
          <section
            className="step"
            key={items[i].id}
            aria-label={`${e.date}: ${e.title}`}
            style={{ viewTransitionName: `entry-${items[i].id}` }}
          >
            <div className="step-bg" aria-hidden="true">
              {e.year}
            </div>
            <div className="step-inner">
              <div className="step-count" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
                <span> / {String(total).padStart(2, "0")}</span>
              </div>
              {showYear[i] && (
                <div className="year" id={`y${e.year}`}>
                  {e.year}
                </div>
              )}
              <article
                className={`entry${e.note ? " note" : ""}`}
                data-stream={e.stream}
                style={{ ["--stream" as string]: `var(--c-${e.stream})` }}
              >
                <div className="e-date">
                  <span className="e-stream">{STREAMS[e.stream]}</span>
                  {e.date}
                </div>
                <div className="e-title">{e.title}</div>
                {e.body && (
                  <div
                    className="e-body"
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
                        <div className="num">{m.num}</div>
                        <div className="lbl">{m.lbl}</div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </div>
          </section>
        );
      })}
    </div>
  );
}
