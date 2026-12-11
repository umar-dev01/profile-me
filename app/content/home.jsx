import projects from "../project-data";

const buildCycle = [
  { index: "01", name: "Build", description: "Turn a clear idea into focused, working software." },
  { index: "02", name: "Test", description: "Challenge assumptions, check real flows, and catch edge cases." },
  { index: "03", name: "Ship", description: "Put reliable work into the hands of real users." },
  { index: "04", name: "Repeat", description: "Learn from what happens and raise the bar next time." },
];

const customSkillGlyphs = {
  api: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
    </>
  ),
  security: (
    <>
      <path d="M12 3 19 6v5c0 4.5-2.9 7.6-7 10-4.1-2.4-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  ai: (
    <>
      <path d="m12 3 1.7 6.3L20 12l-6.3 2.7L12 21l-1.7-6.3L4 12l6.3-2.7L12 3Z" />
      <path d="M19 3v4m-2-2h4" />
    </>
  ),
  token: (
    <>
      <circle cx="8" cy="12" r="4" />
      <path d="M12 12h9m-3 0v3m-3-3v2" />
    </>
  )
};

function TechSkill({ label, icon, symbol }) {
  const iconNames = Array.isArray(icon) ? icon : icon ? [icon] : [];

  return (
    <li>
      <span className={`skill-list__icon${iconNames.length > 1 ? " skill-list__icon--pair" : ""}`} aria-hidden="true">
        {iconNames.length > 0 ? iconNames.map((name) => (
          name === "github" ? (
            <svg key={name} className="skill-list__github-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          ) : name === "git" ? (
            <svg key={name} className="skill-list__git-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z" />
            </svg>
          ) : (
            <img key={name} src={`/images/skills/${name}.svg`} alt="" width="24" height="24" loading="lazy" />
          )
        )) : (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
            {customSkillGlyphs[symbol]}
          </svg>
        )}
      </span>
      <span className="skill-list__label">{label}</span>
    </li>
  );
}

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
                  I don't compete with what already exists. I challenge what's possible.{" "}
                  <strong>My work begins where conventional thinking ends</strong> —
                  building technology that turns bold vision into undeniable reality.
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

        <section className="section section--rule capability-section">
          <div className="wrap">
            <div className="capability-intro">
              <div className="capability-intro__copy reveal">
                <p className="sec-index">01 — What I do</p>
                <h2 className="sec-title">I build across the whole stack.</h2>
                <p className="sec-lede">
                  From the interface someone uses to the APIs and data behind it,
                  I connect each layer into one product that holds up in production.
                </p>
              </div>
              <figure className="capability-flow reveal">
                <figcaption className="capability-flow__label">One connected build</figcaption>
                <div className="capability-flow__steps" aria-hidden="true">
                  <span className="capability-flow__step">Interface</span>
                  <span className="capability-flow__connector"><i></i></span>
                  <span className="capability-flow__step">API</span>
                  <span className="capability-flow__connector"><i></i></span>
                  <span className="capability-flow__step">Data</span>
                </div>
                <p className="capability-flow__caption">Designed, built, and shipped end to end.</p>
              </figure>
            </div>

            <div className="capability-grid">
              <article className="capability-card reveal">
                <div className="capability-card__head">
                  <span className="capability-card__index">01 / INTERFACE</span>
                  <svg className="capability-card__icon" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                    <rect x="5.5" y="7.5" width="29" height="25" rx="3"></rect>
                    <path d="M6 14h28M11 11h.01M15 11h.01M11 20h8M11 24h18M11 28h13"></path>
                  </svg>
                </div>
                <h3>Frontend experiences</h3>
                <p>Responsive React and Next.js interfaces, built as thoughtful component systems that stay consistent as a product grows.</p>
                <ul className="capability-card__stack" aria-label="Frontend technologies">
                  <li>React</li><li>Next.js</li><li>TypeScript</li><li>Tailwind CSS</li>
                </ul>
              </article>

              <article className="capability-card reveal">
                <div className="capability-card__head">
                  <span className="capability-card__index">02 / SYSTEMS</span>
                  <svg className="capability-card__icon" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                    <path d="m20 6 13 7-13 7-13-7 13-7Z"></path>
                    <path d="m7 20 13 7 13-7M7 27l13 7 13-7"></path>
                  </svg>
                </div>
                <h3>Backend APIs &amp; data</h3>
                <p>Reliable APIs, clear data models, and real-time endpoints built for the needs of a product in production.</p>
                <ul className="capability-card__stack" aria-label="Backend technologies">
                  <li>Django</li><li>Node.js</li><li>Express</li><li>PostgreSQL</li>
                </ul>
              </article>

              <article className="capability-card reveal">
                <div className="capability-card__head">
                  <span className="capability-card__index">03 / INTELLIGENCE</span>
                  <svg className="capability-card__icon" viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
                    <path d="M20 5.5 32 10v9c0 7.5-4.9 12.4-12 15.5C12.9 31.4 8 26.5 8 19v-9l12-4.5Z"></path>
                    <path d="m15 20 3.5 3.5L25 17"></path>
                  </svg>
                </div>
                <h3>Auth &amp; AI integration</h3>
                <p>Secure, role-aware workflows plus AI and computer-vision features connected to real product systems.</p>
                <ul className="capability-card__stack" aria-label="Integration technologies">
                  <li>JWT</li><li>WebSockets</li><li>AI</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
      
        <section className="section section--rule philosophy-section" aria-labelledby="philosophy-title">
          <div className="wrap">
            <div className="philosophy-intro">
              <div>
                <p className="sec-index">02 — How I work</p>
                <h2 className="sec-title" id="philosophy-title">My philosophy is simple:</h2>
              </div>
              <p className="philosophy-intro__note">
                Make the idea real. Prove it works. Put it to use. Then use what you learn to make the next cycle better.
              </p>
            </div>

            <div className="philosophy-cycle reveal">
              <ol className="philosophy-cycle__steps">
                {buildCycle.map((step) => (
                  <li className="philosophy-step" key={step.index}>
                    <span className="philosophy-step__index">{step.index} <span aria-hidden="true">/ 04</span></span>
                    <h3>{step.name}<span aria-hidden="true">.</span></h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
              <div className="philosophy-cycle__feedback">
                <svg viewBox="0 0 1000 60" preserveAspectRatio="none" fill="none" aria-hidden="true">
                  <path d="M990 5v8c0 18-15 32-34 32H44C25 45 10 31 10 13V5" />
                  <path d="m2 13 8-8 8 8" />
                </svg>
                <span>IMPROVE <i aria-hidden="true">/</i> BUILD AGAIN</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--sunk">
          <div className="wrap">
            <div className="flex-between reveal" style={{marginBottom: "clamp(2rem,4vw,3rem)", alignItems: "flex-end"}}>
              <div className="sec-head" style={{marginBottom: "0"}}>
                <p className="sec-index">03 — Selected work</p>
                <h2 className="sec-title">A few things I've built.</h2>
              </div>
              <a className="btn btn--ghost btn--sm" href="/projects">All projects</a>
            </div>
      
            <div className="proj-grid reveal">
              {["job-portal", "walmart-bakery-scanning", "data-annotation"].map((id) => {
                const project = projects[id];

                return (
                  <article className="proj" key={id}>
                    <div className="proj__thumb" aria-hidden="true">
                      <img className="proj__image" src={project.image} alt="" loading="lazy" />
                    </div>
                    <div className="proj__body">
                      <div className="proj__meta"><span>{project.category}</span></div>
                      <h3 className="proj__title">{project.title}</h3>
                      <p className="proj__desc">{project.description}</p>
                      <div className="tag-row">
                        {project.stack.slice(0, 3).map((technology) => (
                          <span className="tag" key={technology}>{technology}</span>
                        ))}
                      </div>
                      <div className="proj__foot">
                        <a className="proj__link" href={`/project?id=${id}`}>Project details
                          <svg className="arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      
        
        <section className="section section--rule service-section">
          <div className="wrap">
            <div className="split service-split">
              <div className="sticky-col service-intro">
                <p className="sec-index">04 — Services</p>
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
                    <h3>Backend APIs</h3>
                    <p>Develop Node.js or Django APIs with authentication, validation, and maintainable database models.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">03</span>
                  <div className="body">
                    <h3>AI integration</h3>
                    <p>Connect AI services to useful product workflows, from LLM-powered features to image and video processing.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">04</span>
                  <div className="body">
                    <h3>Real-time applications</h3>
                    <p>Add live status, collaboration, and notifications with WebSockets or Django Channels.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">05</span>
                  <div className="body">
                    <h3>Computer vision workflows</h3>
                    <p>Build image and video tools, including camera-based inspection and data annotation experiences.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">06</span>
                  <div className="body">
                    <h3>Interface implementation</h3>
                    <p>Turn product designs into reusable, accessible React interfaces that work across screen sizes.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">07</span>
                  <div className="body">
                    <h3>E-commerce and content systems</h3>
                    <p>Create product browsing, checkout journeys, and content tools with a smooth responsive experience.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">08</span>
                  <div className="body">
                    <h3>Dashboards and data workflows</h3>
                    <p>Make operational data easier to use with role-aware dashboards and well-structured models.</p>
                  </div>
                </li>
                <li className="reveal">
                  <span className="idx" aria-hidden="true">09</span>
                  <div className="body">
                    <h3>Deployment and ongoing support</h3>
                    <p>Prepare applications for cloud deployment and keep improving them as products grow.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
      
        
        <section className="section home-tech">
          <div className="wrap">
            <div className="split">
              <div className="reveal">
                <p className="sec-index">05 — Technical expertise</p>
                <h2 className="sec-title" style={{marginTop: "0.75rem"}}>The stack I reach for, and why.</h2>
                <p className="sec-lede" style={{marginTop: "1rem"}}>
                  I pick tools for the problem in front of me, but these are the ones I know
                  deeply enough to debug at 2am.
                </p>
                <a className="btn btn--ghost btn--sm mt-3" href="/skills">Full skills breakdown</a>
              </div>
      
              <div className="skill-groups home-tech__groups reveal">
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>Frontend</h3><span className="skill-group__count">05</span></div>
                    <ul className="skill-list">
                      <TechSkill label="React.js" icon="react" />
                      <TechSkill label="Next.js" icon="nextdotjs" />
                      <TechSkill label="TypeScript" icon="typescript" />
                      <TechSkill label="JavaScript (ES2022+)" icon="javascript" />
                      <TechSkill label="Tailwind CSS" icon="tailwindcss" />
                    </ul>
                  </div>
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>Backend</h3><span className="skill-group__count">05</span></div>
                    <ul className="skill-list">
                      <TechSkill label="Node.js" icon="nodedotjs" />
                      <TechSkill label="Express.js" icon="express" />
                      <TechSkill label="Python / Django" icon="python" />
                      <TechSkill label="REST API design" symbol="api" />
                      <TechSkill label="Auth &amp; authorisation" symbol="security" />
                    </ul>
                  </div>
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>Data</h3><span className="skill-group__count">03</span></div>
                    <ul className="skill-list">
                      <TechSkill label="PostgreSQL" icon="postgresql" />
                      <TechSkill label="MongoDB" icon="mongodb" />
                      <TechSkill label="Supabase" icon="supabase" />
                    </ul>
                  </div>
                  <div className="skill-group">
                    <div className="skill-group__head"><h3>AI &amp; tooling</h3><span className="skill-group__count">04</span></div>
                    <ul className="skill-list">
                      <TechSkill label="OpenAI API" symbol="ai" />
                      <TechSkill label="Git &amp; GitHub" icon={["git", "github"]} />
                      <TechSkill label="Railway" icon="railway" />
                      <TechSkill label="JWT" symbol="token" />
                    </ul>
                  </div>
              </div>
            </div>
          </div>
        </section>
      
        
        <section className="section section--rule">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="sec-index">06 — Experience</p>
              <h2 className="sec-title">Where I've done the work.</h2>
            </div>
      
            <div className="timeline reveal">
              <div className="tl-item">
                <div className="tl-when"><strong>Jun 2025 — Sep 2026</strong>Full-time</div>
                <div className="tl-body">
                  <h3 className="tl-role">Full-Stack Developer</h3>
                  <p className="tl-org">XIS.ai</p>
                  <ul>
                    <li>Built AI products with Next.js, TypeScript, React and Django.</li>
                    <li>Implemented live features with WebSockets and Django Channels.</li>
                    <li>Delivered a job portal, Walmart bakery product-scanning system and private data-annotation tool.</li>
                  </ul>
                  <div className="tag-row"><span className="tag">Next.js</span><span className="tag">Django</span><span className="tag">Django Channels</span></div>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-when"><strong>May 2024 — May 2025</strong>Full-time</div>
                <div className="tl-body">
                  <h3 className="tl-role">Full-Stack Engineer</h3>
                  <p className="tl-org">X-Ray Lab</p>
                  <ul>
                    <li>Delivered a dual-camera computer-vision inspection system for a German bottling factory.</li>
                    <li>Built a Next.js/React frontend and Django backend with REST and WebSocket inference endpoints.</li>
                    <li>Containerized services with Docker and deployed them to AWS EC2.</li>
                  </ul>
                  <div className="tag-row"><span className="tag">Django</span><span className="tag">Computer Vision</span><span className="tag">AWS EC2</span></div>
                </div>
              </div>
            </div>
      
            <a className="btn btn--ghost btn--sm mt-4" href="/experience">Full experience</a>
          </div>
        </section>
      
        
        <section className="section section--sunk">
          <div className="wrap wrap--narrow center reveal">
            <p className="sec-index" style={{justifyContent: "center"}}>07 — Contact</p>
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
