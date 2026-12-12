"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import type { Entry, Stream } from "@/content/entries";
import { Filters } from "@/components/Filters";
import { Timeline } from "@/components/Timeline";

export function TimelineSection({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState<Stream | null>(null);
  // Keep each entry's position in the full list as a stable id, so the
  // same entry keeps its identity (and its view-transition-name) when
  // filters hide the ones around it.
  const indexed = entries.map((entry, id) => ({ entry, id }));
  const visible = active
    ? indexed.filter((x) => x.entry.stream === active)
    : indexed;

  function select(key: Stream) {
    const update = () => setActive((a) => (a === key ? null : key));
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!document.startViewTransition || reduce) {
      update();
      return;
    }
    // Entries that stay glide to their new place; the rest fade out.
    document.startViewTransition(() => flushSync(update));
  }

  return (
    <section data-section="The whole log">
      <div className="wrap">
        <h2 className="section-title timeline-title">The whole log</h2>
        <Filters active={active} onSelect={select} />
      </div>
      <div className="wrap">
        <Timeline items={visible} />
      </div>
    </section>
  );
}
