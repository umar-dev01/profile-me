import { notFound } from "next/navigation";
import projects from "../project-data";

function MockThumbnail({ variant = 0 }) {
  return (
    <div className="mock">
      <div className="mock__bar">
        <span className="mock__dot" />
        <span className="mock__dot" />
        <span className="mock__dot" />
      </div>
      <div className="mock__row mock__row--w40" />
      <div className="mock__panel">
        {variant % 2 === 0 ? (
          <>
            <div className="mock__cell mock__cell--accent" />
            <div className="mock__cell" />
            <div className="mock__cell" />
            <div className="mock__cell mock__cell--ochre" />
          </>
        ) : (
          <>
            <div className="mock__cell" />
            <div className="mock__cell mock__cell--ochre" />
            <div className="mock__cell mock__cell--accent" />
            <div className="mock__cell" />
          </>
        )}
      </div>
    </div>
  );
}

export async function generateMetadata({ searchParams }) {
  const { id } = await searchParams;
  const project = projects[id];

  return {
    title: project ? `${project.title} — Full-Stack Developer` : "Project — Full-Stack Developer",
    description: project?.lede || "Project case study.",
  };
}

export default async function ProjectPage({ searchParams }) {
  const { id } = await searchParams;
  const project = projects[id];

  if (!project) {
    notFound();
  }

  return (
    <main id="main">
      <section className="pd-hero">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/projects">Projects</a> <span aria-hidden="true">/</span> {project.title}
          </p>
          <h1>{project.title}</h1>
          <p className="lede">{project.lede}</p>
          <dl className="pd-meta">
            <div><dt>Category</dt><dd>{project.category}</dd></div>
            <div><dt>Year</dt><dd>{project.year}</dd></div>
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>
            <div><dt>Team</dt><dd>{project.team}</dd></div>
          </dl>
          <div className="hero__cta mt-4">
            {project.links.demo ? (
              <a className="btn btn--primary" href={project.links.demo} rel="noopener">Live demo</a>
            ) : (
              <span className="btn btn--ghost" aria-disabled="true" style={{ opacity: 0.55, cursor: "not-allowed" }}>
                Live demo — placeholder
              </span>
            )}
            {project.links.repo ? (
              <a className="btn btn--ghost" href={project.links.repo} rel="noopener">GitHub</a>
            ) : (
              <span className="btn btn--ghost" aria-disabled="true" style={{ opacity: 0.55, cursor: "not-allowed" }}>
                GitHub — placeholder
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="pd-block">
          <h2><span className="n">01</span> Overview</h2>
          <div className="prose"><p>{project.lede}</p></div>
          <div className="tag-row mt-3">
            {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
        </section>

        <section className="pd-block">
          <h2><span className="n">02</span> The problem</h2>
          <div className="prose"><p>{project.problem}</p></div>
        </section>

        <section className="pd-block">
          <h2><span className="n">03</span> The solution</h2>
          <div className="prose"><p>{project.solution}</p></div>
        </section>

        <section className="pd-block">
          <h2><span className="n">04</span> My responsibilities</h2>
          <div className="prose"><ul>{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </section>

        <section className="pd-block">
          <h2><span className="n">05</span> Key features</h2>
          <div className="prose"><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </section>

        <section className="pd-block">
          <h2><span className="n">06</span> Development challenges</h2>
          <div className="prose">
            {project.challenges.map(({ h, p }) => (
              <div key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pd-block">
          <h2><span className="n">07</span> Technical implementation</h2>
          <div className="prose"><p>{project.implementation}</p></div>
        </section>

        <section className="pd-block">
          <h2><span className="n">08</span> Screenshots</h2>
          <p className="small muted" style={{ marginBottom: "1.25rem" }}>
            {project.shots.some((shot) => shot.src)
              ? "Provided project screenshots are shown; remaining views will be added when available."
              : "Visual placeholders — replace with real screenshots of the project."}
          </p>
          <div className="shot-grid">
            {project.shots.map((shot, index) => (
              <figure className="shot" style={{ margin: 0 }} key={shot.cap}>
                <div className="shot__frame">
                  {shot.src ? (
                    <img className="shot__image" src={shot.src} alt={shot.alt || shot.cap} loading="lazy" />
                  ) : (
                    <div aria-hidden="true"><MockThumbnail variant={index} /></div>
                  )}
                </div>
                <figcaption className="shot__cap">{shot.cap}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="pd-block">
          <h2><span className="n">09</span> Outcome</h2>
          <div className="callout callout--ochre">{project.outcome}</div>
        </section>

        <section className="pd-block">
          <div className="flex-between">
            <a className="btn btn--ghost" href="/projects">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All projects
            </a>
            <a className="btn btn--primary" href="/contact">Discuss a project like this</a>
          </div>
        </section>
      </div>
    </main>
  );
}
