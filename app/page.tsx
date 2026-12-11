import { PITCHES } from "@/lib/pitches.server";
import { entries } from "@/content/entries";
import { TimelineSection } from "@/components/TimelineSection";
import { Ruler } from "@/components/Ruler";
import { PitchBlock } from "@/components/PitchBlock";
import { Projects } from "@/components/Projects";
import { projects } from "@/content/projects";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ to?: string }>;
}) {
  const { to } = await searchParams;
  const pitch = to ? PITCHES[to] ?? null : null;
  const years = entries.map((e) => e.year);

  return (
    <>
      <div className="wrap">
        <header>
          <div className="kicker">
            Customer Journey Lead at Rightware · Helsinki
          </div>
          <h1>
            Nico
            <br />
            Nyberg
          </h1>
          <p className="tagline">
            I can&apos;t stop <span className="accent">building.</span>
          </p>
          <p className="intro">
            By day I lead the customer journey for{" "}
            <strong>Kanzi</strong>, Rightware&apos;s automotive HMI software,
            and build the portal our customers use worldwide, including
            mainland China. Outside work I build my own things: an endurance
            coaching app, open-data tools, websites. It started with a shovel
            on a construction site at 11, and I haven&apos;t stopped since.
          </p>
          <nav className="links" aria-label="Elsewhere">
            <a href="https://github.com/Niconyberg">GitHub</a>
            <a href="https://monsathletics.com">MONS Athletics</a>
            <a href="#timeline">Full timeline ↓</a>
          </nav>
        </header>

        {pitch && <PitchBlock pitch={pitch} />}
      </div>

      <div className="wrap">
        <Projects projects={projects} />
        <h2 className="section-title timeline-title">The whole log</h2>
      </div>

      <TimelineSection entries={entries} />

      <footer>
        START OF LOG · shovel in hand, 2001 ·{" "}
        <a href="https://github.com/Niconyberg">github.com/Niconyberg</a>
      </footer>

      <Ruler years={years} />
    </>
  );
}
