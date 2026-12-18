import fs from "node:fs";
import path from "node:path";
import { entries } from "@/content/entries";
import { builds } from "@/content/builds";
import { Log } from "@/components/Log";
import { Slides } from "@/components/Slides";

/** Where "Work with me" goes. TODO: confirm with Nico (email or LinkedIn). */
const CONTACT = "mailto:hello@niconyberg.com";

/** Photos are optional at build time: drop them in public/media to show them. */
function photo(name: string) {
  const file = path.join(process.cwd(), "public", "media", name);
  return fs.existsSync(file) ? `/media/${name}` : null;
}

export default function Page() {
  const then = photo("then.jpg");
  const now = photo("now.jpg");
  const shown = builds.filter((b) => !b.text.startsWith("TODO"));

  return (
    <main>
      {/* 01 — Hero: then and now */}
      <section className="slide hero" id="top" aria-label="Nico Nyberg">
        <nav className="nav" aria-label="Main">
          <a className="nav-name" href="#top">
            Nico Nyberg
          </a>
          <div className="nav-links">
            <a href="#builds">Work</a>
            <a href="#what">What I do</a>
            <a href="#log">Log</a>
            <a href="https://github.com/Niconyberg">GitHub</a>
            <a className="btn" href={CONTACT}>
              Work with me
            </a>
          </div>
        </nav>
        <figure className="photo photo-then" data-reveal style={{ ["--i" as string]: 0 }}>
          <span className="tag tag-dark">2001 — First build</span>
          {then ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={then} alt="Nico at 11, shovel in hand on a building site" />
          ) : (
            <span className="photo-empty">Kid with shovel, building site</span>
          )}
        </figure>
        <figure className="photo photo-now" data-reveal style={{ ["--i" as string]: 1 }}>
          <span className="tag tag-yellow">Today — still building</span>
          {now ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={now} alt="Nico today" />
          ) : (
            <span className="photo-empty">Today</span>
          )}
        </figure>
        <div className="hero-id">
          <h1 data-reveal style={{ ["--i" as string]: 2 }}>
            Nico
            <br />
            Nyberg
          </h1>
          <div className="hero-copy">
            <p className="tagline" data-reveal style={{ ["--i" as string]: 3 }}>
              Product development in the spirit of Kaizen.
            </p>
            <p className="summary" data-reveal style={{ ["--i" as string]: 4 }}>
              Half business, half technology. I design customer journeys and
              build the products and systems behind them, with AI in my hands
              every day.
            </p>
          </div>
        </div>
      </section>

      {/* 02 — Selected builds */}
      <section className="slide builds" id="builds" aria-labelledby="builds-h">
        <div className="builds-intro">
          <span className="kicker" data-reveal>
            02 / 04 — Selected builds
          </span>
          <h2 id="builds-h" data-reveal style={{ ["--i" as string]: 1 }}>
            If I can imagine it, I can build it.
          </h2>
          <p className="lead" data-reveal style={{ ["--i" as string]: 2 }}>
            I go deep on whatever catches my curiosity and build the experience
            around it. AI is the multiplier: I push each new model until it
            breaks, pull back to where I can control it, then push again.
          </p>
          <div className="loop" aria-label="Push, break, control, repeat" data-reveal style={{ ["--i" as string]: 3 }}>
            <span className="chip chip-yellow">Push</span>→
            <span className="chip">Break</span>→
            <span className="chip">Control</span>→ ↺
          </div>
        </div>
        <ol className="build-list">
          {shown.map((b, i) => {
            const last = i === shown.length - 1;
            const label = `${String(i + 1).padStart(2, "0")} · ${b.label}`;
            return (
              <li
                key={b.title}
                className="build"
                data-reveal
                style={{
                  ["--i" as string]: i + 1,
                  ["--bar" as string]: `${Math.round(((i + 1) / shown.length) * 92 + 6)}%`,
                }}
              >
                <span className="build-label">
                  {label}
                  <span className="bar" aria-hidden="true" />
                </span>
                <div>
                  <h3 className={last ? "big" : undefined}>{b.title}</h3>
                  <p dangerouslySetInnerHTML={{ __html: b.text }} />
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 03 — What I do */}
      <section className="slide what" id="what" aria-labelledby="what-h">
        <div className="band">
          <span>03 / 04 — What I do</span>
          <span aria-hidden="true">■ ■ ■</span>
        </div>
        <div className="what-head">
          <span className="kicker" data-reveal>
            UX builder, not UX designer
          </span>
          <h2 id="what-h" data-reveal style={{ ["--i" as string]: 1 }}>
            I don&apos;t hand over mockups. I hand over the working thing.
          </h2>
        </div>
        <div className="what-cols">
          <div className="col" data-reveal style={{ ["--i" as string]: 2 }}>
            <span className="num">01</span>
            <h3>The journey</h3>
            <p>
              How people find you, sign up, buy and get help. Mapped end to
              end, then built, so nobody waits on an email.
            </p>
            <p className="proof">
              E.g. Kanzi portal: sign-up, download, trial and licences in one
              place
            </p>
          </div>
          <div className="col" data-reveal style={{ ["--i" as string]: 3 }}>
            <span className="num">02</span>
            <h3>The details</h3>
            <p>
              The small decisions that decide whether something is easy to
              use. On a screen or on a shelf.
            </p>
            <p className="proof">
              E.g. beard oil: a bottle that fits a parcel locker and pours
              without a pipette
            </p>
          </div>
          <div className="col col-yellow" data-reveal style={{ ["--i" as string]: 4 }}>
            <span className="num">03</span>
            <h3>The hidden layer</h3>
            <p>
              AI and automation that the people using it never see. The
              experience just works, and keeps getting better.
            </p>
            <p className="proof">E.g. MONS: the coach plans every day, you just train</p>
          </div>
        </div>
        <div className="cta">
          <span>Got something that needs building?</span>
          <a className="btn" href={CONTACT}>
            Work with me →
          </a>
        </div>
      </section>

      {/* 04 — The log, one entry per slide */}
      <Log entries={entries} />

      <footer className="foot">
        <span>Start of log · shovel in hand, 2001</span>
        <a href="#top">Back to top ↑</a>
      </footer>

      <Slides />
    </main>
  );
}
