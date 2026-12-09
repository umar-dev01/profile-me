export default function SkillsContent() {
  return (
    <main id="main">
      <section className="page-head">
          <div className="wrap">
            <p className="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> Skills</p>
            <h1>What I work with.</h1>
            <p>
              Grouped by where each tool sits in a stack. No percentage bars — a number
              out of a hundred tells you nothing about whether I can debug it under pressure.
            </p>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap">
            <div className="skill-groups reveal">
      
              <div className="skill-group">
                <div className="skill-group__head"><h3>Frontend development</h3><span className="skill-group__count">05</span></div>
                <ul className="skill-list">
                  <li>React.js — component architecture, hooks, state management</li>
                  <li>Next.js — routing, server components, data fetching</li>
                  <li>TypeScript — typed APIs, generics, strict mode</li>
                  <li>JavaScript — ES2022+, async patterns, browser APIs</li>
                  <li>Tailwind CSS — design tokens, responsive systems</li>
                </ul>
              </div>
      
              <div className="skill-group">
                <div className="skill-group__head"><h3>Backend development</h3><span className="skill-group__count">04</span></div>
                <ul className="skill-list">
                  <li>Node.js — runtime, streams, async I/O</li>
                  <li>Django — REST APIs, ORM, Channels</li>
                  <li>Express.js — routing, middleware, error handling</li>
                  <li>REST API design — resources, status codes, versioning</li>
                  <li>Authentication &amp; authorisation — sessions, roles, guards</li>
                </ul>
              </div>
      
              <div className="skill-group">
                <div className="skill-group__head"><h3>Database management</h3><span className="skill-group__count">03</span></div>
                <ul className="skill-list">
                  <li>PostgreSQL — schema design, joins, indexes, migrations</li>
                  <li>MongoDB — document modelling, aggregation</li>
                  <li>Prisma ORM — typed database access</li>
                </ul>
              </div>
      
              <div className="skill-group">
                <div className="skill-group__head"><h3>Authentication &amp; security</h3><span className="skill-group__count">04</span></div>
                <ul className="skill-list">
                  <li>JWT — signing, expiry, refresh strategy</li>
                  <li>Role-based access control — server-side enforcement</li>
                  <li>Input validation — schema validation at the boundary</li>
                  <li>Secure defaults — httpOnly cookies, hashed secrets, env config</li>
                </ul>
              </div>
      
              <div className="skill-group">
                <div className="skill-group__head"><h3>AI integrations</h3><span className="skill-group__count">03</span></div>
                <ul className="skill-list">
                  <li>Claude AI API — LLM integration</li>
                  <li>Groq API — fast model inference</li>
                  <li>Computer Vision — inference and real-time inspection</li>
                </ul>
              </div>
      
              <div className="skill-group">
                <div className="skill-group__head"><h3>Tools &amp; deployment</h3><span className="skill-group__count">04</span></div>
                <ul className="skill-list">
                  <li>Git &amp; GitHub — branching, pull requests, review</li>
                  <li>Docker — containerized services</li>
                  <li>AWS EC2 — production deployment</li>
                  <li>Vercel &amp; Render — application deployment</li>
                </ul>
              </div>
      
            </div>
          </div>
        </section>
      
        <section className="section section--sunk">
          <div className="wrap">
            <div className="split">
              <div className="reveal">
                <p className="sec-index">01 — How I use these</p>
                <h2 className="sec-title" style={{marginTop: "0.75rem"}}>A stack is a set of trade-offs.</h2>
              </div>
              <div className="prose reveal">
                <p>
                  <strong>Next.js over plain React</strong> when a project needs routing, server-side
                  data fetching or static generation — it removes a lot of glue code. Plain React
                  when the app is a single interactive surface and the extra framework would be
                  overhead.
                </p>
                <p>
                  <strong>PostgreSQL by default.</strong> Relational data with real constraints is
                  the common case, and a database that enforces those constraints is worth more
                  than one that lets the application forget them. MongoDB when the data genuinely
                  is document-shaped and the schema is expected to move.
                </p>
                <p>
                  <strong>JWT for stateless APIs</strong>, with short expiry and refresh handled
                  carefully. For a server-rendered app where sessions are simpler and safer,
                  I'll use server-side sessions instead — the right answer depends on the shape
                  of the app, not on what's fashionable.
                </p>
                <p>
                  <strong>AI where it removes real work.</strong> A model that drafts, summarises
                  or retrieves is useful. A model bolted onto a form to look modern is a
                  liability — it adds cost, latency and a new failure mode for no gain.
                </p>
              </div>
            </div>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap wrap--narrow center reveal">
            <h2 className="sec-title" style={{margin: "0 auto 1rem", maxWidth: "22ch"}}>See the stack in context.</h2>
            <p className="sec-lede" style={{margin: "0 auto 2rem", textAlign: "center"}}>The projects page shows how these tools fit together on real work.</p>
            <div className="hero__cta" style={{justifyContent: "center"}}>
              <a className="btn btn--primary" href="/projects">View projects</a>
              <a className="btn btn--ghost" href="/experience">See experience</a>
            </div>
          </div>
        </section>
    </main>
  );
}
