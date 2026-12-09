export default function HomeContent() {
  return (
    <main id="main">
      <section className="hero">
          <div className="wrap">
            <div className="hero__grid">
              <div>
                <p className="hero__status"><i aria-hidden="true"></i> Available for new work</p>
                <h1>I build web products that hold up <em>in production</em>.</h1>
                <p className="hero__lede">
                  Full-stack web engineer shipping production applications across MERN,
                  Next.js and Django — with real-time systems, computer vision and AI
                  integrations built end to end.
                </p>
                <div className="hero__cta">
                  {/* From Uiverse.io by Navarog21 - https://uiverse.io/Navarog21/ordinary-rat-19 MIT License, Copyright (c) Navarog21 (Arkiweez) */}
                  <span className="uiverse-hero-button-slot">
                    <a className="uiverse-hero-button" href="/projects">
                      <span className="uiverse-hero-button__label">View work</span>
                      <span className="uiverse-hero-button__clip" aria-hidden="true">
                        <span className="uiverse-hero-button__corner uiverse-hero-button__corner--left-top"></span>
                        <span className="uiverse-hero-button__corner uiverse-hero-button__corner--right-bottom"></span>
                        <span className="uiverse-hero-button__corner uiverse-hero-button__corner--right-top"></span>
                        <span className="uiverse-hero-button__corner uiverse-hero-button__corner--left-bottom"></span>
                      </span>
                      <span className="uiverse-hero-button__arrow uiverse-hero-button__arrow--right" aria-hidden="true"></span>
                      <span className="uiverse-hero-button__arrow uiverse-hero-button__arrow--left" aria-hidden="true"></span>
                    </a>
                  </span>
                  <a className="btn btn--ghost" href="/contact">Get in touch</a>
                </div>
              </div>
      
              <div className="hero__profile">
                <figure className="hero__portrait">
                  <img src="/images/profile%20picture.png" alt="Portrait of Umar Fazal" width="674" height="674" fetchPriority="high" />
                </figure>
                <aside className="hero__aside" aria-label="At a glance">
                  <dl>
                    <div>
                      <dt>Focus</dt>
                      <dd>Full-stack product engineering — frontend, APIs, data, auth.</dd>
                    </div>
                    <div>
                      <dt>Core stack</dt>
                      <dd>React · Next.js · TypeScript · Django · PostgreSQL</dd>
                    </div>
                    <div>
                      <dt>Also working with</dt>
                      <dd>MongoDB · Django Channels · Docker · AWS EC2 · LLM APIs</dd>
                    </div>
                    <div>
                      <dt>Based in</dt>
                      <dd>Pakistan — working remotely with distributed teams.</dd>
                    </div>
                  </dl>
                </aside>
              </div>
            </div>
          </div>
          <div className="hero-marquee">
            <p className="visually-hidden">Full-stack development, responsive design, API integration, product engineering, React, Next.js, TypeScript, Node.js, and AI integration.</p>
            <div className="hero-marquee__row" aria-hidden="true">
              <div className="hero-marquee__track">
                <div className="hero-marquee__group">
                  <span>Full-stack development</span><i>•</i><span>Responsive design</span><i>•</i><span>API integration</span><i>•</i><span>Product engineering</span><i>•</i>
                </div>
                <div className="hero-marquee__group">
                  <span>Full-stack development</span><i>•</i><span>Responsive design</span><i>•</i><span>API integration</span><i>•</i><span>Product engineering</span><i>•</i>
                </div>
              </div>
            </div>
            <div className="hero-marquee__row hero-marquee__row--reverse" aria-hidden="true">
              <div className="hero-marquee__track">
                <div className="hero-marquee__group">
                  <span>React &amp; Next.js</span><i>•</i><span>TypeScript</span><i>•</i><span>Node.js</span><i>•</i><span>AI integration</span><i>•</i>
                </div>
                <div className="hero-marquee__group">
                  <span>React &amp; Next.js</span><i>•</i><span>TypeScript</span><i>•</i><span>Node.js</span><i>•</i><span>AI integration</span><i>•</i>
                </div>
              </div>
            </div>
          </div>
        </section>
      
        
        <section className="section section--rule">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="sec-index">01 — What I do</p>
              <h2 className="sec-title">Three things I do well, and do end to end.</h2>
              <p className="sec-lede">
                I work across the whole slice of a feature — the interface someone uses,
                the API behind it, and the data it depends on. That means fewer handoffs
                and fewer places for a product to break.
              </p>
            </div>
      
            <ul className="rule-list reveal">
              <li>
                <span className="idx">A</span>
                <div className="body">
                  <h3>Frontend experiences</h3>
                  <p>Responsive interfaces in React and Next.js with TypeScript and Tailwind — built as component systems, not one-off pages, so they stay consistent as a product grows.</p>
                </div>
                <span className="side">React · Next.js</span>
              </li>
              <li>
                <span className="idx">B</span>
                <div className="body">
                  <h3>Backend APIs &amp; data</h3>
                  <p>REST APIs in Django, Node.js and Express, modelled around PostgreSQL or MongoDB, with validation, real-time endpoints and the reliability work that production needs.</p>
                </div>
                <span className="side">Django · Node · SQL</span>
              </li>
              <li>
                <span className="idx">C</span>
                <div className="body">
                  <h3>Auth &amp; AI integration</h3>
                  <p>JWT-based authentication and role-aware dashboards, plus AI and computer-vision features delivered through WebSockets, REST APIs and deployed cloud services.</p>
                </div>
                <span className="side">JWT · WebSockets · AI</span>
              </li>
            </ul>
          </div>
        </section>
      
        
        <section className="section section--sunk">
          <div className="wrap">
            <div className="flex-between reveal" style={{marginBottom: "clamp(2rem,4vw,3rem)", alignItems: "flex-end"}}>
              <div className="sec-head" style={{marginBottom: "0"}}>
                <p className="sec-index">02 — Selected work</p>
                <h2 className="sec-title">A few things I've built.</h2>
              </div>
              <a className="btn btn--ghost btn--sm" href="/projects">All projects</a>
            </div>
      
            <div className="proj-grid reveal">
      
              <article className="proj">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w40"></div>
                    <div className="mock__panel">
                      <div className="mock__cell mock__cell--accent"></div>
                      <div className="mock__cell"></div>
                      <div className="mock__cell"></div>
                      <div className="mock__cell mock__cell--ochre"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>Full-stack</span><span>2025</span></div>
                  <h3 className="proj__title">Job Portal Application</h3>
                  <p className="proj__desc">A live candidate and admin platform with application workflows and real-time WebSocket updates.</p>
                  <div className="tag-row">
                    <span className="tag">Next.js</span><span className="tag">PostgreSQL</span><span className="tag">JWT</span>
                  </div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=job-portal">Read case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
              <article className="proj">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w60"></div>
                    <div className="mock__panel" style={{gridTemplateColumns: "1fr"}}>
                      <div className="mock__cell mock__cell--accent" style={{height: "26px"}}></div>
                      <div className="mock__cell"></div>
                      <div className="mock__cell"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>AI integration</span><span>2025</span></div>
                  <h3 className="proj__title">Frosch Bottle Scanning</h3>
                  <p className="proj__desc">A real-time conveyor inspection system identifying damage, dents and scratches through calibrated camera streams.</p>
                  <div className="tag-row">
                    <span className="tag">Node.js</span><span className="tag">OpenAI API</span><span className="tag">Supabase</span>
                  </div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=bottle-scanning">Read case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
              <article className="proj">
                <div className="proj__thumb" aria-hidden="true">
                  <div className="mock">
                    <div className="mock__bar"><span className="mock__dot"></span><span className="mock__dot"></span><span className="mock__dot"></span></div>
                    <div className="mock__row mock__row--w80"></div>
                    <div className="mock__panel">
                      <div className="mock__cell"></div>
                      <div className="mock__cell mock__cell--ochre"></div>
                      <div className="mock__cell mock__cell--accent"></div>
                      <div className="mock__cell"></div>
                    </div>
                  </div>
                </div>
                <div className="proj__body">
                  <div className="proj__meta"><span>Full-stack</span><span>2024</span></div>
                  <h3 className="proj__title">CVAT Data Annotation</h3>
                  <p className="proj__desc">A private image and video annotation platform that keeps datasets and labels together for an internal AI team.</p>
                  <div className="tag-row">
                    <span className="tag">React</span><span className="tag">Express</span><span className="tag">MongoDB</span>
                  </div>
                  <div className="proj__foot">
                    <a className="proj__link" href="/project?id=data-annotation">Read case study
                      <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  </div>
                </div>
              </article>
      
            </div>
          </div>
        </section>
      
        
        <section className="section section--rule service-section">
          <div className="wrap">
            <div className="split service-split">
              <div className="sticky-col service-intro">
                <p className="sec-index">03 — Services</p>
                <h2 className="sec-title" style={{marginTop: "0.75rem"}}>What I can help you build.</h2>
                <p className="sec-lede" style={{marginTop: "1rem"}}>
                  From web and game experiences to AI, real-time products, and production-ready systems,
                  I can help take an idea from its first interface through to launch.
                </p>
              </div>
      
              <ol className="rule-list service-list" aria-label="Services I can help with">
                <li className="reveal">
                  <span className="idx" aria-hidden="true">01</span>
                  <div className="body">
                    <h3>Web application development</h3>
                    <p>Build full-stack React and Next.js applications with responsive interfaces, clear workflows, and reliable data.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">02</span>
                  <div className="body">
                    <h3>Game development</h3>
                    <p>Create interactive browser game experiences with intuitive controls, engaging mechanics, and polished interfaces.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">03</span>
                  <div className="body">
                    <h3>Backend APIs</h3>
                    <p>Develop Node.js or Django APIs with authentication, validation, and maintainable database models.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">04</span>
                  <div className="body">
                    <h3>AI integration</h3>
                    <p>Connect AI services to useful product workflows, from LLM-powered features to image and video processing.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">05</span>
                  <div className="body">
                    <h3>Real-time applications</h3>
                    <p>Add live status, collaboration, and notifications with WebSockets or Django Channels.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">06</span>
                  <div className="body">
                    <h3>Computer vision workflows</h3>
                    <p>Build image and video tools, including camera-based inspection and data annotation experiences.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">07</span>
                  <div className="body">
                    <h3>Interface implementation</h3>
                    <p>Turn product designs into reusable, accessible React interfaces that work across screen sizes.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">08</span>
                  <div className="body">
                    <h3>E-commerce and content systems</h3>
                    <p>Create product browsing, checkout journeys, and content tools with a smooth responsive experience.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">09</span>
                  <div className="body">
                    <h3>Dashboards and data workflows</h3>
                    <p>Make operational data easier to use with role-aware dashboards and well-structured models.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">10</span>
                  <div className="body">
                    <h3>Deployment and ongoing support</h3>
                    <p>Prepare applications for cloud deployment and keep improving them as products grow.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
      
        
        <section className="section">
          <div className="wrap">
            <div className="split">
              <div className="reveal">
                <p className="sec-index">04 — Technical expertise</p>
                <h2 className="sec-title" style={{marginTop: "0.75rem"}}>The stack I reach for, and why.</h2>
                <p className="sec-lede" style={{marginTop: "1rem"}}>
                  I pick tools for the problem in front of me, but these are the ones I know
                  deeply enough to debug at 2am.
                </p>
                <a className="btn btn--ghost btn--sm mt-3" href="/skills">Full skills breakdown</a>
              </div>
      
              <div className="reveal">
                <div className="skill-groups" style={{gridTemplateColumns: "1fr 1fr"}}>
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>Frontend</h3><span className="skill-group__count">05</span></div>
                    <ul className="skill-list">
                      <li>React.js</li><li>Next.js</li><li>TypeScript</li><li>JavaScript (ES2022+)</li><li>Tailwind CSS</li>
                    </ul>
                  </div>
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>Backend</h3><span className="skill-group__count">04</span></div>
                    <ul className="skill-list">
                      <li>Node.js</li><li>Express.js</li><li>REST API design</li><li>Auth &amp; authorisation</li>
                    </ul>
                  </div>
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>Data</h3><span className="skill-group__count">03</span></div>
                    <ul className="skill-list">
                      <li>PostgreSQL</li><li>MongoDB</li><li>Supabase</li>
                    </ul>
                  </div>
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>AI &amp; tooling</h3><span className="skill-group__count">04</span></div>
                    <ul className="skill-list">
                      <li>OpenAI API</li><li>Git &amp; GitHub</li><li>Railway</li><li>JWT</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      
        
        <section className="section section--rule">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="sec-index">05 — Experience</p>
              <h2 className="sec-title">Where I've done the work.</h2>
            </div>
      
            <div className="timeline reveal">
              <div className="tl-item">
                <div className="tl-when"><strong>Jun 2025 — Sep 2026</strong>Full-time</div>
                <div className="tl-body">
                  <h3 className="tl-role">Full-Stack Developer</h3>
                  <p className="tl-org">XIS.ai</p>
                  <ul>
                    <li>Build and maintain customer-facing features across a Next.js frontend and a Node.js API.</li>
                    <li>Design database schemas and migrations for PostgreSQL-backed services.</li>
                    <li>Implement JWT authentication and role-based access across internal tools.</li>
                  </ul>
                  <div className="tag-row"><span className="tag">Next.js</span><span className="tag">Node.js</span><span className="tag">PostgreSQL</span></div>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-when"><strong>May 2024 — May 2025</strong>Full-time</div>
                <div className="tl-body">
                  <h3 className="tl-role">Full-Stack Engineer</h3>
                  <p className="tl-org">X-Ray Lab</p>
                  <ul>
                    <li>Delivered responsive React interfaces from design files, with a shared component library.</li>
                    <li>Integrated REST APIs and handled loading, error and empty states properly.</li>
                  </ul>
                  <div className="tag-row"><span className="tag">React</span><span className="tag">TypeScript</span><span className="tag">Tailwind</span></div>
                </div>
              </div>
            </div>
      
            <a className="btn btn--ghost btn--sm mt-4" href="/experience">Full experience</a>
          </div>
        </section>
      
        
        <section className="section section--sunk">
          <div className="wrap wrap--narrow center reveal">
            <p className="sec-index" style={{justifyContent: "center"}}>06 — Contact</p>
            <h2 className="sec-title" style={{margin: "0.75rem auto 1rem", maxWidth: "18ch"}}>Have something worth building?</h2>
            <p className="sec-lede" style={{margin: "0 auto 2rem", textAlign: "center"}}>
              I'm open to full-stack roles and focused project work. Tell me what you're
              building and I'll tell you honestly whether I'm the right fit.
            </p>
            <div className="hero__cta" style={{justifyContent: "center"}}>
              <a className="btn btn--primary" href="/contact">Send a message</a>
              <a className="btn btn--ghost" href="/resume">View résumé</a>
            </div>
          </div>
        </section>
    </main>
  );
}
