import type { Project } from "@/content/projects";
import { Showcase } from "@/components/Showcase";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section
      className="projects"
      aria-labelledby="work-heading"
      data-section="Selected work"
    >
      <h2 className="section-title" id="work-heading">
        Selected work
      </h2>
      <div className="cards">
        {projects.map((p, i) => (
          <article
            className={`card${p.media ? " has-media" : ""}`}
            key={p.title}
            data-cursor="card"
            style={{ ["--i" as string]: i }}
          >
            <div className="card-text">
              <div className="card-kind">{p.kind}</div>
              <h3 className="card-title">{p.title}</h3>
              {p.role && <div className="card-role">{p.role}</div>}
              <p
                className="card-body"
                dangerouslySetInnerHTML={{ __html: p.body }}
              />
              {p.tags && p.tags.length > 0 && (
                <ul className="card-tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {p.links && p.links.length > 0 && (
                <div className="card-links">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      className="m-link"
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                    >
                      <span className="arw" aria-hidden="true">
                        ↗
                      </span>
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {p.media && (
              <Showcase
                src={p.media.src}
                alt={p.media.alt}
                id={`media-${i}`}
              />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
