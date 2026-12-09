"use client";

import { useState } from "react";

export default function ContactContent() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus({ type: "error", message: result.error || "Your message could not be sent." });
        return;
      }

      form.reset();
      setStatus({ type: "success", message: result.message });
    } catch {
      setStatus({
        type: "error",
        message: "Your message could not be sent right now. Please try again or use the direct email address."
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main id="main">
      <section className="page-head">
          <div className="wrap">
            <p className="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> Contact</p>
            <h1>Let's talk about what you're building.</h1>
            <p>
              I'm open to full-stack roles and focused project work. The more specific you
              are about the problem, the more useful my reply will be.
            </p>
          </div>
        </section>
      
        <section className="section">
          <div className="wrap">
            <div className="split">
      
              <div className="reveal">
                <p className="sec-index">01 — Direct</p>
                <h2 className="sec-title" style={{marginTop: "0.75rem", fontSize: "var(--t-xl)"}}>Reach me directly.</h2>
      
                <ul className="rule-list mt-3" style={{marginTop: "1.5rem"}}>
                  <li>
                    <span className="idx">@</span>
                    <div className="body">
                      <h3 style={{fontSize: "var(--t-base)"}}>Email</h3>
                      <p><a href="mailto:urj7905@gmail.com" style={{color: "var(--accent)", fontWeight: "600"}}>urj7905@gmail.com</a></p>
                    </div>
                  </li>
                  <li>
                    <span className="idx">in</span>
                    <div className="body">
                      <h3 style={{fontSize: "var(--t-base)"}}>LinkedIn</h3>
                      <p><a href="https://www.linkedin.com/in/umar-tech-dev" target="_blank" rel="noopener" style={{color: "var(--accent)", fontWeight: "600"}}>linkedin.com/in/umar-tech-dev</a></p>
                    </div>
                  </li>
                  <li>
                    <span className="idx">gh</span>
                    <div className="body">
                      <h3 style={{fontSize: "var(--t-base)"}}>GitHub</h3>
                      <p><a href="https://github.com/umar-dev01" target="_blank" rel="noopener" style={{color: "var(--accent)", fontWeight: "600"}}>github.com/umar-dev01</a></p>
                    </div>
                  </li>
                  <li>
                    <span className="idx">loc</span>
                    <div className="body">
                      <h3 style={{fontSize: "var(--t-base)"}}>Location</h3>
                      <p>Pakistan — available for remote work across time zones.</p>
                    </div>
                  </li>
                </ul>
      
                <div className="callout mt-4">
                  <strong>Response time:</strong> I usually reply within one working day.
                  If it's urgent, say so in the subject line.
                </div>
              </div>
      
              <div className="reveal">
                <p className="sec-index">02 — Message</p>
                <h2 className="sec-title" style={{marginTop: "0.75rem", fontSize: "var(--t-xl)"}}>Send a message.</h2>
      
                <form className="form mt-3" id="contact-form" onSubmit={handleSubmit}>
                  <div className="form__row">
                    <div className="field">
                      <label htmlFor="name">Your name <span className="req" aria-hidden="true">*</span></label>
                      <input type="text" id="name" name="name" autoComplete="name" maxLength={120} required aria-describedby="name-error" />
                      <span className="field__error" id="name-error" role="alert"></span>
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email address <span className="req" aria-hidden="true">*</span></label>
                      <input type="email" id="email" name="email" autoComplete="email" maxLength={254} required aria-describedby="email-error" />
                      <span className="field__error" id="email-error" role="alert"></span>
                    </div>
                  </div>
      
                  <div className="field">
                    <label htmlFor="subject">Subject</label>
                    <input type="text" id="subject" name="subject" autoComplete="off" maxLength={160} />
                  </div>
      
                  <div className="field">
                    <label htmlFor="message">Message <span className="req" aria-hidden="true">*</span></label>
                    <textarea id="message" name="message" minLength={10} maxLength={5000} required aria-describedby="message-error" placeholder="What are you building, and what do you need help with?"></textarea>
                    <span className="field__error" id="message-error" role="alert"></span>
                  </div>
      
                  <button className="btn btn--primary btn--block" type="submit" disabled={isSending}>
                    {isSending ? "Sending…" : "Send message"}
                    <svg className="arrow" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
      
                  <div
                    className={`form__status${status ? " is-shown" : ""}${status?.type === "error" ? " form__status--error" : ""}`}
                    id="form-status"
                    role={status?.type === "error" ? "alert" : "status"}
                    aria-live={status?.type === "error" ? "assertive" : "polite"}
                    tabIndex="-1"
                  >
                    {status?.message}
                  </div>
      
                  <p className="form__note">
                    Your message will be sent directly to my inbox. Your email address is used only so I can reply.
                  </p>
                </form>
              </div>
      
            </div>
          </div>
        </section>
      
        <section className="section section--sunk">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="sec-index">03 — Good to know</p>
              <h2 className="sec-title">What helps me reply well.</h2>
            </div>
            <ul className="rule-list reveal">
              <li>
                <span className="idx">01</span>
                <div className="body">
                  <h3>What the product does</h3>
                  <p>One or two sentences on the problem and who it's for. Technical detail can come later.</p>
                </div>
              </li>
              <li>
                <span className="idx">02</span>
                <div className="body">
                  <h3>What stage it's at</h3>
                  <p>Idea, prototype, live product with users — each needs a different kind of help.</p>
                </div>
              </li>
              <li>
                <span className="idx">03</span>
                <div className="body">
                  <h3>What you need from me</h3>
                  <p>Build a feature, take over a codebase, review an architecture, or join a team. Being specific saves a round trip.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
    </main>
  );
}
