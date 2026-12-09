export default function AboutContent() {
  return (
    <main id="main">
      <section className="page-head">
          <div className="wrap">
            <p className="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> About</p>
            <h1>I care about software that keeps working after launch.</h1>
            <p>
              I'm a full-stack developer. Most of what I enjoy sits at the seam between
              the interface and the data — the part where a feature either holds together
              or quietly falls apart six months later.
            </p>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap">
            <div className="split">
              <div className="sticky-col reveal">
                <p className="sec-index">01 — Background</p>
                <h2 className="sec-title" style={{marginTop: "0.75rem"}}>How I got here.</h2>
              </div>
              <div className="prose reveal">
                <p>
                  I started building responsive interfaces and moved down the stack as I
                  saw how tightly a good product depends on its APIs, data model,
                  authentication and deployment. That progression lets me own features
                  from the interface to the final database row.
                </p>
                <p>
                  Today I work across <strong>Next.js, React and TypeScript</strong> on the
                  frontend and <strong>Django or Node.js</strong> behind it, with
                  <strong>PostgreSQL or MongoDB</strong> underneath. My recent work includes
                  live job-portal systems, Django Channels features, a bottle-scanning
                  computer-vision pipeline and private data-annotation tooling.
                </p>
                <p>
                  I'm self-directed and I like small teams where the distance between a
                  decision and the person who implements it is short. I'd rather ask a
                  clarifying question early than rebuild something late.
                </p>
      
                <h2>Development philosophy</h2>
                <p>
                  Three principles shape how I write code, in roughly this order:
                </p>
                <ul>
                  <li><strong>Correctness before cleverness.</strong> A boring solution that handles the edge cases beats an elegant one that doesn't. I write the error path first more often than not.</li>
                  <li><strong>Make the next change easy.</strong> Code is read and modified far more than it's written. Clear names, small components and honest abstractions pay for themselves within weeks.</li>
                  <li><strong>Respect the user's time and attention.</strong> Loading states, empty states, validation messages and keyboard access aren't polish — they're the product.</li>
                </ul>
      
                <h2>How I approach a problem</h2>
                <p>
                  I start by writing down what the user is actually trying to do, in one
                  sentence, without any technical words. If I can't, I don't understand the
                  problem yet. From there I sketch the data model — what exists, what
                  relates to what, what has to be true — because most architectural
                  mistakes are data-model mistakes wearing a UI costume.
                </p>
                <p>
                  Only then do I build, in thin vertical slices: one screen, wired to one
                  endpoint, reading and writing real data. That way the risky parts surface
                  early, while they're still cheap to change.
                </p>
      
                <h2>Technical interests</h2>
                <p>
                  I'm currently most interested in <strong>AI-assisted interfaces</strong> —
                  not chatbots bolted onto products, but features where a model does
                  something a user genuinely couldn't do quickly by hand. I'm also spending
                  time on <strong>database design and query performance</strong>, because
                  it's the area where a small decision has the longest shadow.
                </p>
      
                <h2>Working style</h2>
                <p>
                  I communicate clearly, keep pull requests focused and document decisions
                  where the reasoning is not obvious from the code. I am comfortable
                  collaborating remotely across time zones and owning work from architecture
                  through deployment.
                </p>
      
                <h2>Where I'm heading</h2>
                <p>
                  I want to keep building full-stack products end to end, and grow into
                  work where I'm responsible for technical direction on a feature area —
                  deciding how something should be built, not just building it.
                </p>
              </div>
            </div>
          </div>
        </section>
      
        <section className="section section--sunk">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="sec-index">02 — At a glance</p>
              <h2 className="sec-title">The short version.</h2>
            </div>
            <div className="stats reveal">
              <div className="stat"><span className="stat__num">3+ years</span><span className="stat__label">Professional experience</span></div>
              <div className="stat"><span className="stat__num">MERN · Django</span><span className="stat__label">Core stack</span></div>
              <div className="stat"><span className="stat__num">Remote</span><span className="stat__label">Working style</span></div>
              <div className="stat"><span className="stat__num">Open</span><span className="stat__label">To new work</span></div>
            </div>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap wrap--narrow center reveal">
            <h2 className="sec-title" style={{margin: "0 auto 1rem", maxWidth: "20ch"}}>Want the longer conversation?</h2>
            <p className="sec-lede" style={{margin: "0 auto 2rem", textAlign: "center"}}>The best way to judge a developer is to talk to them about a real problem.</p>
            <div className="hero__cta" style={{justifyContent: "center"}}>
              <a className="btn btn--primary" href="/contact">Get in touch</a>
              <a className="btn btn--ghost" href="/projects">See the work</a>
            </div>
          </div>
        </section>
    </main>
  );
}
