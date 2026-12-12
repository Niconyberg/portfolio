import { entries } from "@/content/entries";
import { TimelineSection } from "@/components/TimelineSection";
import { Ruler } from "@/components/Ruler";
import { Projects } from "@/components/Projects";
import { projects } from "@/content/projects";
import { Motion } from "@/components/Motion";
import { Cursor } from "@/components/Cursor";

export default function Page() {
  const years = entries.map((e) => e.year);

  return (
    <>
      <div className="wrap">
        <header>
          <div className="kicker" data-parallax="0.32">
            Customer Journey Lead at Rightware · Helsinki
          </div>
          <h1 data-parallax="0.28">
            Nico
            <br />
            Nyberg
          </h1>
          <p className="tagline" data-parallax="0.18">
            I can&apos;t stop <span className="accent">building.</span>
          </p>
          <p className="intro" data-parallax="0.08">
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
      </div>

      <div className="wrap">
        <Projects projects={projects} />
      </div>

      <TimelineSection entries={entries} />

      <footer>
        START OF LOG · shovel in hand, 2001 ·{" "}
        <a href="https://github.com/Niconyberg">github.com/Niconyberg</a>
      </footer>

      <Ruler years={years} />
      <Motion />
      <Cursor />
    </>
  );
}
