import type { Project } from "@/content/projects";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <section className="projects" aria-labelledby="work-heading">
      <h2 className="section-title" id="work-heading">
        Selected work
      </h2>
      <div className="cards">
        {projects.map((p) => (
          <article className="card" key={p.title}>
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
                  >
                    <span className="arw">↗</span>
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
