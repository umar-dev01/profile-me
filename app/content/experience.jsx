export default function ExperienceContent() {
  return (
    <main id="main">
      <section className="page-head">
          <div className="wrap">
            <p className="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> Experience</p>
            <h1>Where I've worked, and what I did there.</h1>
            <p>
              Three roles across AI products, industrial computer vision and full-stack
              web applications, with remote delivery and end-to-end ownership.
            </p>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap">
            <div className="timeline reveal">
      
              <div className="tl-item">
                <div className="tl-when"><strong>Jun 2025 — Sep 2026</strong>Full-time · Remote</div>
                <div className="tl-body">
                  <h3 className="tl-role">Full-Stack Developer</h3>
                  <p className="tl-org">XIS.ai</p>
                  <ul>
                    <li>Built AI-based web products with Next.js, TypeScript, React and Django.</li>
                    <li>Implemented live features with WebSockets and Django Channels.</li>
                    <li>Worked on a live job portal, Walmart bakery product-scanning system and private data-annotation tool.</li>
                    <li>Designed clear, usable admin dashboards and production-facing workflows.</li>
                  </ul>
                  <div className="tag-row">
                    <span className="tag">Next.js</span><span className="tag">Django</span><span className="tag">TypeScript</span>
                    <span className="tag">Django Channels</span><span className="tag">PostgreSQL</span><span className="tag">WebSockets</span>
                  </div>
                </div>
              </div>
      
              <div className="tl-item">
                <div className="tl-when"><strong>May 2024 — May 2025</strong>Full-time · Remote</div>
                <div className="tl-body">
                  <h3 className="tl-role">Full-Stack Engineer</h3>
                  <p className="tl-org">X-Ray Lab</p>
                  <ul>
                    <li>Delivered a dual-camera computer-vision inspection system for a German bottling factory.</li>
                    <li>Built the Next.js/React frontend and Django backend for real-time defect inference.</li>
                    <li>Exposed inspection results through REST and WebSocket endpoints.</li>
                    <li>Containerized services with Docker and deployed them to AWS EC2, resolving CORS and camera connectivity issues during pilot testing.</li>
                  </ul>
                  <div className="tag-row">
                    <span className="tag">Next.js</span><span className="tag">Django</span><span className="tag">Computer Vision</span><span className="tag">Docker</span><span className="tag">AWS EC2</span>
                  </div>
                </div>
              </div>
      
              <div className="tl-item">
                <div className="tl-when"><strong>Jan 2023 — Jan 2024</strong>Internship · Remote</div>
                <div className="tl-body">
                  <h3 className="tl-role">Full-Stack Web Developer</h3>
                  <p className="tl-org">Sapphire Solutions</p>
                  <ul>
                    <li>Architected and delivered full-stack applications with React, Node.js, Express and MongoDB.</li>
                    <li>Implemented JWT authentication and session management.</li>
                    <li>Reduced API response times by 40% through query and schema optimisation.</li>
                    <li>Translated Figma designs into responsive, pixel-focused Tailwind CSS interfaces.</li>
                  </ul>
                  <div className="tag-row">
                    <span className="tag">JavaScript</span><span className="tag">React</span><span className="tag">Express</span><span className="tag">MongoDB</span>
                  </div>
                </div>
              </div>
      
            </div>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap wrap--narrow center reveal">
            <h2 className="sec-title" style={{margin: "0 auto 1rem", maxWidth: "20ch"}}>The full picture is on the résumé.</h2>
            <p className="sec-lede" style={{margin: "0 auto 2rem", textAlign: "center"}}>A one-page summary of experience, skills and education.</p>
            <div className="hero__cta" style={{justifyContent: "center"}}>
              <a className="btn btn--primary" href="/resume">View résumé</a>
              <a className="btn btn--ghost" href="/contact">Get in touch</a>
            </div>
          </div>
        </section>
    </main>
  );
}
