export default function ProjectsContent() {
  return (
    <main id="main">
      <section className="page-head">
          <div className="wrap">
            <p className="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> Projects</p>
            <h1>Work, with the reasoning shown.</h1>
            <p>
              Each project below has a full case study — the problem, what I built, the
              decisions I made and what I'd do differently. Filter by type to narrow it down.
            </p>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap">
      
            <div className="chips" role="group" aria-label="Filter projects by category">
              <button className="chip" type="button" data-filter="all" aria-pressed="true">All</button>
              <button className="chip" type="button" data-filter="fullstack" aria-pressed="false">Full-stack</button>
              <button className="chip" type="button" data-filter="ai" aria-pressed="false">AI integration</button>
              <button className="chip" type="button" data-filter="frontend" aria-pressed="false">Frontend</button>
            </div>
      
            <div className="proj-grid">
      
              <article className="proj" data-category="fullstack">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w40"></div>
                    <div className="mock__panel">
                      <div className="mock__cell mock__cell--accent"></div><div className="mock__cell"></div>
                      <div className="mock__cell"></div><div className="mock__cell mock__cell--ochre"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>Full-stack</span><span>2025</span></div>
                  <h3 className="proj__title">Job Portal Application</h3>
                  <p className="proj__desc">A live job portal with candidate applications and admin dashboards, backed by real-time WebSocket updates on AWS EC2.</p>
                  <div className="tag-row"><span className="tag">Next.js</span><span className="tag">Django</span><span className="tag">PostgreSQL</span></div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=job-portal">Case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
              <article className="proj" data-category="ai">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w60"></div>
                    <div className="mock__panel" style={{gridTemplateColumns: "1fr"}}>
                      <div className="mock__cell mock__cell--accent" style={{height: "26px"}}></div>
                      <div className="mock__cell"></div><div className="mock__cell"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>AI integration</span><span>2025</span></div>
                  <h3 className="proj__title">Frosch Bottle Scanning</h3>
                  <p className="proj__desc">Real-time conveyor camera inspection that identifies bottle damage, dents and scratches through computer-vision inference.</p>
                  <div className="tag-row"><span className="tag">Django Channels</span><span className="tag">Docker</span><span className="tag">WebSockets</span></div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=bottle-scanning">Case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
              <article className="proj" data-category="fullstack">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w80"></div>
                    <div className="mock__panel">
                      <div className="mock__cell"></div><div className="mock__cell mock__cell--ochre"></div>
                      <div className="mock__cell mock__cell--accent"></div><div className="mock__cell"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>Full-stack</span><span>2024</span></div>
                  <h3 className="proj__title">CVAT Data Annotation</h3>
                  <p className="proj__desc">A private image and video annotation platform for datasets and labels, built for an internal AI team.</p>
                  <div className="tag-row"><span className="tag">Next.js</span><span className="tag">Django</span><span className="tag">PostgreSQL</span></div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=data-annotation">Case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
              <article className="proj" data-category="frontend">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w40"></div>
                    <div className="mock__panel" style={{gridTemplateColumns: "1fr 1fr 1fr"}}>
                      <div className="mock__cell mock__cell--accent"></div><div className="mock__cell"></div><div className="mock__cell"></div>
                      <div className="mock__cell"></div><div className="mock__cell mock__cell--ochre"></div><div className="mock__cell"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>Frontend</span><span>2024</span></div>
                  <h3 className="proj__title">Hekto E-Commerce</h3>
                  <p className="proj__desc">Full-stack shopping platform with carts, wishlists, secure checkout and role-based customer and admin access.</p>
                  <div className="tag-row"><span className="tag">React</span><span className="tag">Node.js</span><span className="tag">MongoDB</span></div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=hekto-ecommerce">Case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
              <article className="proj" data-category="ai">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w60"></div>
                    <div className="mock__panel">
                      <div className="mock__cell mock__cell--ochre"></div><div className="mock__cell"></div>
                      <div className="mock__cell mock__cell--accent"></div><div className="mock__cell"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>AI integration</span><span>2024</span></div>
                  <h3 className="proj__title">Video Downloader</h3>
                  <p className="proj__desc">Web platform for downloading video content from YouTube, Instagram and other supported sources.</p>
                  <div className="tag-row"><span className="tag">Flask</span><span className="tag">Django</span><span className="tag">Next.js</span></div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=video-downloader">Case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
              <article className="proj" data-category="frontend">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w80"></div>
                    <div className="mock__panel" style={{gridTemplateColumns: "1fr"}}>
                      <div className="mock__cell"></div>
                      <div className="mock__cell mock__cell--accent" style={{height: "22px"}}></div>
                      <div className="mock__cell"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>Frontend</span><span>2023</span></div>
                  <h3 className="proj__title">Admin Product Interfaces</h3>
                  <p className="proj__desc">Clear production admin screens for scanning, annotation, applications and operational workflows.</p>
                  <div className="tag-row"><span className="tag">Next.js</span><span className="tag">TypeScript</span><span className="tag">Django</span></div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=admin-tools">Case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
            </div>
      
            <p id="filter-empty" className="muted small mt-4" hidden>No projects in this category yet.</p>
      
            <div className="callout callout--ochre mt-4">
              <strong>Featured projects:</strong> these highlights represent selected production work.
              Additional project work has been delivered across AI products, web platforms and internal tools.
            </div>
      
          </div>
        </section>
    </main>
  );
}
