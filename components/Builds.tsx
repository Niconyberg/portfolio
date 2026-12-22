"use client";

import { useState } from "react";
import type { Build } from "@/content/builds";

/**
 * The "Selected builds" slide. On wide screens the left column shows a big
 * screenshot of whichever build you point at (MONS by default); on phones
 * each screenshot sits inside its own row instead.
 */
export function Builds({ builds }: { builds: Build[] }) {
  const withImage = builds
    .map((b, i) => (b.image ? i : -1))
    .filter((i) => i >= 0);
  const [active, setActive] = useState(withImage[withImage.length - 1] ?? -1);

  return (
    <>
      <div className="builds-intro">
        <h2 id="builds-h" data-reveal style={{ ["--i" as string]: 1 }}>
          If I can imagine it, I can build it.
        </h2>
        {withImage.length > 0 && (
          <div className="shot" data-reveal style={{ ["--i" as string]: 2 }}>
            {withImage.map((i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={builds[i].image}
                alt={`${builds[i].title}, screenshot`}
                className={i === active ? "on" : undefined}
                loading="lazy"
              />
            ))}
            <span className="shot-cap">{builds[active]?.title}</span>
          </div>
        )}
        <p className="lead" data-reveal style={{ ["--i" as string]: 3 }}>
          I go deep on whatever catches my curiosity and build the experience
          around it. AI is the multiplier: I push each new model until it
          breaks, pull back to where I can control it, then push again.
        </p>
      </div>
      <ol className="build-list">
        {builds.map((b, i) => {
          const last = i === builds.length - 1;
          const show = () => b.image && setActive(i);
          return (
            <li
              key={b.title}
              className={`build${b.image ? " has-shot" : ""}${
                i === active ? " is-active" : ""
              }`}
              data-reveal
              style={{ ["--i" as string]: i + 1 }}
              onMouseEnter={show}
              onFocus={show}
            >
              <div>
                <h3 className={last ? "big" : undefined}>{b.title}</h3>
                <p dangerouslySetInnerHTML={{ __html: b.text }} />
              </div>
              {b.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="build-img"
                  src={b.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
