import projects from "../project-data";
import Image from "next/image";

export default function ProjectsContent() {
  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <p className="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> Projects</p>
          <h1>Selected work.</h1>
          <p>
            A selection of web applications, real-time systems, and computer-vision
            projects, with screenshots and technologies used.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Filter projects by category">
            <button className="chip" type="button" data-filter="all" aria-pressed="true">All</button>
            <button className="chip" type="button" data-filter="fullstack" aria-pressed="false">Full-stack</button>
            <button className="chip" type="button" data-filter="ai" aria-pressed="false">AI &amp; computer vision</button>
          </div>

          <div className="proj-grid">
            {Object.entries(projects).map(([id, project]) => (
              <article className="proj" data-category={project.filter} key={id}>
                <div className="proj__thumb" aria-hidden="true">
                  <Image className="proj__image" src={project.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" />
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>{project.category}</span></div>
                  <h2 className="proj__title">{project.title}</h2>
                  <p className="proj__desc">{project.description}</p>
                  <div className="tag-row">
                    {project.stack.slice(0, 3).map((technology) => (
                      <span className="tag" key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="proj__foot">
                    <a className="proj__link" href={`/project?id=${id}`}>
                      Project details
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
