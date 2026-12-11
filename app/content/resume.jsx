import PrintButton from "../print-button";
import { profileLinks } from "../profile-links";

export default function ResumeContent() {
  return (
    <main id="main">
      <section className="page-head no-print">
          <div className="wrap">
            <p className="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> Résumé</p>
            <div className="flex-between" style={{alignItems: "flex-end"}}>
              <div>
                <h1>Résumé.</h1>
                <p>A one-page summary based on my current professional resume.</p>
              </div>
              <div className="hero__cta" style={{marginTop: "0"}}>
                <PrintButton className="btn btn--primary" type="button" >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6V2h8v4M4 12H2V7h12v5h-2M4 10h8v4H4z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Print / Save as PDF
                </PrintButton>
                <a className="btn btn--ghost" href="/Umar_Fazal_Resume_main_xyz.pdf" target="_blank">Download PDF</a>
              </div>
            </div>
          </div>
        </section>
      
        <section className="section section--tight">
          <div className="wrap">
            <div className="resume-sheet">
      
              <div className="resume-head">
                <div>
                  <h1>Umar Fazal</h1>
                  <p className="role">Full-Stack Web Developer / Software Engineer</p>
                </div>
                <div className="resume-contact">
                  <span>urj7905@gmail.com</span>
                  <a href={profileLinks.linkedin.href}>{profileLinks.linkedin.label}</a>
                  <a href={profileLinks.github.href}>{profileLinks.github.label}</a>
                  <span>Pakistan · Remote</span>
                </div>
              </div>
      
              <h2>Professional summary</h2>
              <p style={{fontSize: "var(--t-sm)", color: "var(--ink-2)"}}>
                Full-Stack Web Engineer with 3+ years of experience shipping
                production-grade applications across the MERN stack and Next.js/Django
                ecosystems. Experienced in AI-integrated platforms, real-time systems,
                computer vision, REST APIs and Docker/AWS deployments. Comfortable owning
                features from architecture and implementation through deployment.
              </p>
      
              <h2>Technical skills</h2>
              <div className="stack" style={{gap: "0.5rem", fontSize: "var(--t-sm)", color: "var(--ink-2)"}}>
                <p style={{margin: "0"}}><strong style={{color: "var(--ink)"}}>Frontend:</strong> React.js, Next.js, TypeScript, JavaScript, Tailwind CSS</p>
                <p style={{margin: "0"}}><strong style={{color: "var(--ink)"}}>Backend:</strong> Node.js, Express.js, Python, Django, Django Channels, REST APIs</p>
                <p style={{margin: "0"}}><strong style={{color: "var(--ink)"}}>Databases:</strong> PostgreSQL, MongoDB, Prisma ORM</p>
                <p style={{margin: "0"}}><strong style={{color: "var(--ink)"}}>Security:</strong> JWT, role-based access control, input validation</p>
                <p style={{margin: "0"}}><strong style={{color: "var(--ink)"}}>AI:</strong> Claude AI API, Groq API, LLM integration, computer vision</p>
                <p style={{margin: "0"}}><strong style={{color: "var(--ink)"}}>Tools:</strong> Docker, AWS EC2, Git, GitHub, Vercel, Render</p>
              </div>
      
              <h2>Experience</h2>
      
              <div className="resume-item">
                <div className="resume-item__top">
                  <strong>Full-Stack Developer — XIS.ai</strong>
                  <span>Jun 2025 — Sep 2026</span>
                </div>
                <ul>
                  <li>Built AI-based products with Next.js, TypeScript, React and Django.</li>
                  <li>Implemented live features with WebSockets and Django Channels.</li>
                  <li>Delivered a job portal, Walmart bakery product-scanning system and private data-annotation tool.</li>
                  <li>Built clear, usable admin dashboards and product workflows.</li>
                </ul>
              </div>
      
              <div className="resume-item">
                <div className="resume-item__top">
                  <strong>Full-Stack Engineer — X-Ray Lab</strong>
                  <span>May 2024 — May 2025</span>
                </div>
                <ul>
                  <li>Delivered a dual-camera computer-vision inspection system for a German bottling factory.</li>
                  <li>Built a Next.js/React frontend and Django backend with REST and WebSocket inference endpoints.</li>
                  <li>Containerized services with Docker and deployed to AWS EC2.</li>
                </ul>
              </div>
      
              <div className="resume-item">
                <div className="resume-item__top">
                  <strong>Full-Stack Web Developer — Sapphire Solutions</strong>
                  <span>Jan 2023 — Jan 2024</span>
                </div>
                <ul>
                  <li>Built full-stack React, Node.js, Express and MongoDB applications.</li>
                  <li>Implemented JWT authentication and optimised APIs by 40%.</li>
                  <li>Translated Figma mockups into responsive Tailwind interfaces.</li>
                </ul>
              </div>
      
              <h2>Education</h2>
              <div className="resume-item">
                <div className="resume-item__top">
                  <strong>Bachelor of Science in Computer Science</strong>
                  <span></span>
                </div>
                <p>Virtual University of Pakistan.</p>
              </div>
      
              <h2>Selected projects</h2>
              <div className="resume-item">
                <div className="resume-item__top">
                  <strong>Job Portal Application</strong>
                  <span>Next.js · Django · WebSockets · AWS EC2</span>
                </div>
                <p>Live career platform for applications and admin dashboards with real-time updates.</p>
              </div>
              <div className="resume-item">
                <div className="resume-item__top">
                  <strong>Walmart Bakery Product Scanning System</strong>
                  <span>Django Channels · Docker · Computer Vision</span>
                </div>
                <p>Product-specific camera calibration, capture and model workflows for bakery items.</p>
              </div>
      
              <p className="small muted mt-4" style={{borderTop: "1px solid var(--line)", paddingTop: "1rem"}}>
                Available for remote, hybrid or onsite roles across full-stack and AI-focused products.
              </p>
      
            </div>
          </div>
        </section>
    </main>
  );
}
