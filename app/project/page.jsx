import { notFound } from "next/navigation";
import Image from "next/image";
import projects from "../project-data";

export async function generateMetadata({ searchParams }) {
  const { id } = await searchParams;
  const project = projects[id];

  return {
    title: project?.title || "Project",
    description: project?.description || "Selected project by Umar Fazal.",
  };
}

export default async function ProjectPage({ searchParams }) {
  const { id } = await searchParams;
  const project = projects[id];

  if (!project) {
    notFound();
  }

  const screenshots = [
    { src: project.image, alt: project.imageAlt, caption: "Project overview" },
    ...(project.detailImages || []),
  ];

  return (
    <main id="main">
      <section className="pd-hero">
        <div className="wrap">
          <p className="crumbs">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/projects">Projects</a> <span aria-hidden="true">/</span> {project.title}
          </p>
          <h1>{project.title}</h1>
          <p className="lede">{project.description}</p>
          <div className="tag-row mt-3">
            {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
          <div className="hero__cta mt-4">
            <a className="btn btn--primary" href="/contact">Get in touch</a>
            <a className="btn btn--ghost" href="/projects">All projects</a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="pd-block">
          <h2><span className="n">01</span> Project screenshots</h2>
          <div className={`shot-grid${screenshots.length === 1 ? " shot-grid--single" : ""}`}>
            {screenshots.map((screenshot) => (
              <figure className="shot" key={screenshot.src} style={{ margin: 0 }}>
                <div className="shot__frame">
                  <Image className="shot__image" src={screenshot.src} alt={screenshot.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                </div>
                <figcaption className="shot__cap">{screenshot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
