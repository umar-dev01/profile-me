(function () {
  'use strict';

  var PROJECTS = {
    'operations-dashboard': {
      title: 'Operations dashboard',
      category: 'Full-stack',
      year: '2025',
      lede: 'A role-based internal tool that replaced a set of spreadsheets for tracking inventory, orders and staff activity — with server-side filtering and an audit trail on every change.',
      role: 'Full-stack developer',
      timeline: 'Placeholder — 8 weeks',
      team: 'Placeholder — solo with a designer',
      stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'JWT', 'Tailwind CSS'],
      links: { demo: null, repo: null },
      problem: 'The team tracked stock and orders across several spreadsheets that different people edited at different times. Nobody could say with confidence what was in stock, and there was no record of who changed what. Reordering decisions were made on guesswork.',
      solution: 'A single web application with one source of truth: a normalised PostgreSQL schema for items, orders and stock movements, a Node.js API that enforces the rules, and a Next.js frontend that adapts to the signed-in user\u2019s role. Every mutation writes an audit row.',
      responsibilities: [
        'Designed the database schema and wrote the migrations.',
        'Built the REST API in Node.js and Express, including validation and error handling.',
        'Implemented JWT authentication with role-based access control.',
        'Built the Next.js frontend, including server-side filtering and pagination.',
        'Set up deployment on Railway with environment-based configuration.'
      ],
      features: [
        'Role-aware navigation — staff only see what their role permits.',
        'Server-side search, filtering and pagination on large tables.',
        'Stock movements recorded as immutable ledger rows rather than overwritten totals.',
        'Audit trail showing who changed what, and when.',
        'CSV export for month-end reconciliation.'
      ],
      challenges: [
        {
          h: 'Stock totals drifting out of sync',
          p: 'The first version stored a running total on each item row. Concurrent updates caused lost writes. I replaced it with an append-only movement ledger and derived the current total with a query, which made the number correct by construction rather than by careful updating.'
        },
        {
          h: 'Filtering that got slower as data grew',
          p: 'Client-side filtering worked with test data and fell over with real volume. Moving filtering and pagination into SQL, with indexes on the columns actually filtered on, kept response times flat as the table grew.'
        },
        {
          h: 'Permissions leaking through the UI',
          p: 'Hiding buttons was not enough — the API still accepted the requests. I moved authorisation into middleware so every route checks the role server-side, and the UI hiding became a convenience rather than the control.'
        }
      ],
      implementation: 'The API is a thin Express layer over PostgreSQL with a repository module per entity, so query logic lives in one place. Authentication issues short-lived JWTs; refresh tokens are stored httpOnly. The frontend uses Next.js server components for the initial data load and client components only where interactivity is needed, which keeps the bundle small and the first paint fast.',
      shots: [
        { cap: 'Dashboard overview — placeholder for a real screenshot' },
        { cap: 'Stock movement ledger — placeholder for a real screenshot' }
      ],
      outcome: 'Placeholder — add a measured outcome here once you have real numbers (e.g. time saved per week, error rate before and after). Do not state a result that was not measured.'
    },

    'document-assistant': {
      title: 'Document assistant',
      category: 'AI integration',
      year: '2025',
      lede: 'Upload a document, ask questions about it, get answers grounded in the text — with streamed responses and strict per-user isolation.',
      role: 'Full-stack developer',
      timeline: 'Placeholder — 5 weeks',
      team: 'Placeholder — solo',
      stack: ['Node.js', 'Express', 'OpenAI API', 'Supabase', 'PostgreSQL', 'React'],
      links: { demo: null, repo: null },
      problem: 'Long documents are slow to search by hand. A plain keyword search misses paraphrased answers, and pasting a whole document into a chat window is expensive, slow and leaks context between users.',
      solution: 'A retrieval pipeline: documents are split into overlapping chunks, each chunk is embedded, and a question retrieves only the most relevant chunks before the model answers. Answers stream back token by token, and every document is scoped to its owner at the database level.',
      responsibilities: [
        'Built the upload and chunking pipeline.',
        'Implemented embedding generation and vector storage in Supabase.',
        'Wrote the retrieval and prompt-assembly logic.',
        'Built the streaming response endpoint and the React chat interface.',
        'Enforced row-level security so users can only query their own documents.'
      ],
      features: [
        'Chunked ingestion with overlap so answers are not cut in half at a boundary.',
        'Similarity search returning only the top-k relevant chunks.',
        'Streamed answers so the interface responds immediately.',
        'Source citations pointing back to the chunk an answer came from.',
        'Per-user document isolation enforced in the database, not just the API.'
      ],
      challenges: [
        {
          h: 'Answers that were confidently wrong',
          p: 'Early prompts let the model answer from general knowledge when the document did not contain the answer. I changed the prompt to require the model to say when the retrieved context was insufficient, and added citations so a wrong answer is visible rather than plausible.'
        },
        {
          h: 'Chunking that broke meaning',
          p: 'Fixed-length chunks split sentences and tables mid-row. Splitting on structural boundaries first, then falling back to length, improved retrieval quality noticeably without changing the model.'
        },
        {
          h: 'Cost and latency',
          p: 'Sending the whole document on every question was slow and expensive. Retrieval reduced the prompt to a few relevant chunks, cutting both cost and time to first token.'
        }
      ],
      implementation: 'Ingestion runs as a background job so uploads return immediately. Embeddings are stored in a Postgres table with the pgvector extension, queried with a cosine-distance index. The answer endpoint streams via server-sent events, and the client renders tokens as they arrive with a cancel control.',
      shots: [
        { cap: 'Chat interface with citations — placeholder for a real screenshot' },
        { cap: 'Document library — placeholder for a real screenshot' }
      ],
      outcome: 'Placeholder — add a measured outcome here once you have real numbers. Do not state a result that was not measured.'
    },

    'booking-platform': {
      title: 'Booking platform',
      category: 'Full-stack',
      year: '2024',
      lede: 'Scheduling with real availability rules, conflict detection and confirmation email — built on a normalised schema rather than a calendar table.',
      role: 'Full-stack developer',
      timeline: 'Placeholder — 6 weeks',
      team: 'Placeholder — two developers',
      stack: ['React', 'Express', 'MongoDB', 'Node.js', 'JWT'],
      links: { demo: null, repo: null },
      problem: 'Bookings were taken by phone and written into a shared calendar. Double bookings happened, availability rules lived in one person\u2019s head, and customers had no confirmation of what they had booked.',
      solution: 'A booking system where availability is computed from rules rather than stored as free slots, conflicts are rejected at the database level, and every confirmed booking sends a confirmation with the details.',
      responsibilities: [
        'Modelled the booking and availability schema.',
        'Built the availability calculation and conflict-detection logic.',
        'Implemented the booking API with transactional writes.',
        'Built the customer-facing booking flow in React.',
        'Integrated confirmation email delivery.'
      ],
      features: [
        'Availability derived from opening hours, duration and existing bookings.',
        'Conflict detection that rejects overlapping bookings atomically.',
        'Customer booking flow with clear time selection.',
        'Confirmation email with booking reference.',
        'Admin view for cancellations and rescheduling.'
      ],
      challenges: [
        {
          h: 'Double bookings under load',
          p: 'Checking availability and then inserting is a race: two requests can both see a slot as free. I moved the check into a transaction with a unique constraint on the slot, so the database rejects the second write instead of the application hoping it does not happen.'
        },
        {
          h: 'Time zones',
          p: 'Storing local times caused bookings to shift when the server or the user was in a different zone. Everything is stored in UTC and converted at the edges, which removed a whole class of bugs.'
        }
      ],
      implementation: 'The API exposes availability as a computed resource rather than a stored one, so changing opening hours immediately changes what is bookable. Bookings are written inside a transaction that re-checks the slot, and confirmation email is queued after the commit so a mail failure never rolls back a valid booking.',
      shots: [
        { cap: 'Booking flow — placeholder for a real screenshot' },
        { cap: 'Admin schedule — placeholder for a real screenshot' }
      ],
      outcome: 'Placeholder — add a measured outcome here once you have real numbers. Do not state a result that was not measured.'
    },

    'component-library': {
      title: 'Component library',
      category: 'Frontend',
      year: '2024',
      lede: 'A documented React and TypeScript component set with accessible primitives, design tokens and keyboard support built in from the start.',
      role: 'Frontend developer',
      timeline: 'Placeholder — ongoing',
      team: 'Placeholder — solo',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook'],
      links: { demo: null, repo: null },
      problem: 'Every screen in the product had its own button, its own input and its own idea of spacing. Accessibility was inconsistent, and a design change meant editing dozens of files.',
      solution: 'A small set of primitives — button, input, select, dialog, tabs, toast — built on design tokens, with accessibility handled inside the component so it cannot be forgotten at the call site.',
      responsibilities: [
        'Defined the design token set (colour, spacing, type scale).',
        'Built the accessible primitives with keyboard and screen-reader support.',
        'Documented each component with usage guidance and examples.',
        'Migrated existing screens onto the library incrementally.'
      ],
      features: [
        'Design tokens as the single source of truth for colour, spacing and type.',
        'Focus management and keyboard navigation built into interactive components.',
        'Consistent API across components — the same prop names mean the same thing.',
        'Documented examples for every component and state.',
        'Incremental adoption, so existing screens could migrate one at a time.'
      ],
      challenges: [
        {
          h: 'Accessibility as an afterthought',
          p: 'The first dialog trapped focus incorrectly and could not be closed with Escape. Rebuilding it around a focus-trap primitive and testing with a keyboard only — no mouse — caught problems that visual review never would.'
        },
        {
          h: 'Adoption resistance',
          p: 'A big-bang rewrite would have stalled. Shipping the library alongside the old components and migrating one screen per sprint kept the product shipping while the library matured.'
        }
      ],
      implementation: 'Components are written in TypeScript with explicit prop types and no internal state where it can be avoided. Styling uses Tailwind with tokens mapped into the config, so a token change propagates everywhere. Each component has a documented example page covering default, hover, focus, disabled and error states.',
      shots: [
        { cap: 'Component documentation — placeholder for a real screenshot' },
        { cap: 'Token reference — placeholder for a real screenshot' }
      ],
      outcome: 'Placeholder — add a measured outcome here once you have real numbers. Do not state a result that was not measured.'
    },

    'content-workflow': {
      title: 'Content workflow tool',
      category: 'AI integration',
      year: '2024',
      lede: 'A draft, review and publish pipeline where AI produces a first draft and a human approves everything before it goes live.',
      role: 'Full-stack developer',
      timeline: 'Placeholder — 7 weeks',
      team: 'Placeholder — solo with a content lead',
      stack: ['Next.js', 'TypeScript', 'OpenAI API', 'PostgreSQL', 'JWT'],
      links: { demo: null, repo: null },
      problem: 'Content moved through email threads and shared documents. Nobody knew which version was current, and publishing depended on one person remembering to do it.',
      solution: 'A stateful workflow: every piece of content has an explicit status, moves through review with a recorded approver, and can only be published from an approved state. AI generates a first draft to speed up the blank page, never to bypass review.',
      responsibilities: [
        'Designed the content and review state model.',
        'Built the API with explicit state transitions and permission checks.',
        'Integrated the OpenAI draft generation endpoint.',
        'Built the editor and review interface in Next.js.',
        'Added an audit log of every status change.'
      ],
      features: [
        'Explicit content states: draft, in review, approved, published.',
        'State transitions validated server-side — no skipping review.',
        'AI first draft with a clear label that it is machine-generated.',
        'Reviewer assignment and recorded approval.',
        'Audit log of who changed status and when.'
      ],
      challenges: [
        {
          h: 'AI output treated as finished work',
          p: 'Early on, generated drafts were published with little editing. Making the machine-generated label prominent and requiring an explicit approval step restored the human check without slowing the workflow down.'
        },
        {
          h: 'State transitions getting out of sync',
          p: 'The UI and the API disagreed about what was allowed. Moving the transition rules into a single server-side state machine, and having the UI read its available actions from the API, removed the mismatch.'
        }
      ],
      implementation: 'Content is stored with an explicit status column and a separate transitions table, so history is queryable rather than inferred. The API exposes allowed actions per item, and the frontend renders only those. Draft generation is a separate endpoint that writes a draft and never publishes.',
      shots: [
        { cap: 'Editor with review panel — placeholder for a real screenshot' },
        { cap: 'Workflow board — placeholder for a real screenshot' }
      ],
      outcome: 'Placeholder — add a measured outcome here once you have real numbers. Do not state a result that was not measured.'
    },

    'marketing-rebuild': {
      title: 'Marketing site rebuild',
      category: 'Frontend',
      year: '2023',
      lede: 'A slow, template-based marketing site rebuilt as a static Next.js build — better Core Web Vitals, real content structure and no layout shift.',
      role: 'Frontend developer',
      timeline: 'Placeholder — 3 weeks',
      team: 'Placeholder — solo',
      stack: ['Next.js', 'Tailwind CSS', 'Railway'],
      links: { demo: null, repo: null },
      problem: 'The existing site loaded slowly, shifted layout as images arrived, and was hard to update because content was buried in page templates.',
      solution: 'A static build with content separated from presentation, properly sized images, and a component structure that made adding a section a small, safe change.',
      responsibilities: [
        'Rebuilt the page structure as reusable components.',
        'Separated content from presentation so copy changes need no layout work.',
        'Optimised images and fonts to remove layout shift.',
        'Set up the static build and deployment pipeline.'
      ],
      features: [
        'Static generation — no server round trip for content pages.',
        'Reserved space for images so nothing shifts as they load.',
        'Self-hosted fonts with preloading to avoid a flash of unstyled text.',
        'Reusable section components for consistent new pages.',
        'Simple deployment pipeline on Railway.'
      ],
      challenges: [
        {
          h: 'Layout shift from images',
          p: 'Images without dimensions caused the page to jump as they loaded. Setting explicit width and height, and using modern formats, removed the shift entirely.'
        },
        {
          h: 'Content trapped in templates',
          p: 'Copy was hard-coded into page markup, so a text change meant a code change. Moving content into structured data files let non-developers update copy safely.'
        }
      ],
      implementation: 'Pages are statically generated at build time from structured content, so the deployed output is plain HTML and CSS with minimal JavaScript. Images are served in modern formats at the sizes actually used, and fonts are self-hosted and preloaded.',
      shots: [
        { cap: 'Homepage — placeholder for a real screenshot' },
        { cap: 'Mobile view — placeholder for a real screenshot' }
      ],
      outcome: 'Placeholder — add a measured outcome here once you have real numbers. Do not state a result that was not measured.'
    }
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function mockThumb(variant) {
    var cells = variant === 0
      ? '<div class="mock__cell mock__cell--accent"></div><div class="mock__cell"></div><div class="mock__cell"></div><div class="mock__cell mock__cell--ochre"></div>'
      : '<div class="mock__cell"></div><div class="mock__cell mock__cell--ochre"></div><div class="mock__cell mock__cell--accent"></div><div class="mock__cell"></div>';
    return '<div class="mock"><div class="mock__bar"><span class="mock__dot"></span><span class="mock__dot"></span><span class="mock__dot"></span></div>' +
      '<div class="mock__row mock__row--w40"></div><div class="mock__panel">' + cells + '</div></div>';
  }

  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var p = PROJECTS[id];
  var root = document.getElementById('project-root');

  if (!p) {
    document.title = 'Project not found — Full-Stack Developer';
    root.innerHTML =
      '<section class="page-head"><div class="wrap">' +
      '<p class="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/projects">Projects</a></p>' +
      '<h1>That project doesn\u2019t exist.</h1>' +
      '<p>The link may be out of date. Browse all projects instead.</p>' +
      '<div class="hero__cta mt-3"><a class="btn btn--primary" href="/projects">All projects</a></div>' +
      '</div></section>';
    return;
  }

  document.title = p.title + ' — Full-Stack Developer';
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', p.lede);

  var stackTags = p.stack.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('');

  var respItems = p.responsibilities.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('');
  var featItems = p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');

  var challengeBlocks = p.challenges.map(function (c) {
    return '<h3>' + esc(c.h) + '</h3><p>' + esc(c.p) + '</p>';
  }).join('');

  var shots = p.shots.map(function (s, i) {
    return '<figure class="shot" style="margin:0;">' +
      '<div class="shot__frame" aria-hidden="true">' + mockThumb(i % 2) + '</div>' +
      '<figcaption class="shot__cap">' + esc(s.cap) + '</figcaption></figure>';
  }).join('');

  var demoLink = p.links.demo
    ? '<a class="btn btn--primary" href="' + esc(p.links.demo) + '" rel="noopener">Live demo</a>'
    : '<span class="btn btn--ghost" aria-disabled="true" style="opacity:.55;cursor:not-allowed;">Live demo — placeholder</span>';
  var repoLink = p.links.repo
    ? '<a class="btn btn--ghost" href="' + esc(p.links.repo) + '" rel="noopener">GitHub</a>'
    : '<span class="btn btn--ghost" aria-disabled="true" style="opacity:.55;cursor:not-allowed;">GitHub — placeholder</span>';

  root.innerHTML =
    '<section class="pd-hero"><div class="wrap">' +
      '<p class="crumbs"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/projects">Projects</a> <span aria-hidden="true">/</span> ' + esc(p.title) + '</p>' +
      '<h1>' + esc(p.title) + '</h1>' +
      '<p class="lede">' + esc(p.lede) + '</p>' +
      '<dl class="pd-meta">' +
        '<div><dt>Category</dt><dd>' + esc(p.category) + '</dd></div>' +
        '<div><dt>Year</dt><dd>' + esc(p.year) + '</dd></div>' +
        '<div><dt>My role</dt><dd>' + esc(p.role) + '</dd></div>' +
        '<div><dt>Timeline</dt><dd>' + esc(p.timeline) + '</dd></div>' +
        '<div><dt>Team</dt><dd>' + esc(p.team) + '</dd></div>' +
      '</dl>' +
      '<div class="hero__cta mt-4">' + demoLink + repoLink + '</div>' +
    '</div></section>' +

    '<div class="wrap">' +
      '<section class="pd-block"><h2><span class="n">01</span> Overview</h2>' +
        '<div class="prose"><p>' + esc(p.lede) + '</p></div>' +
        '<div class="tag-row mt-3">' + stackTags + '</div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">02</span> The problem</h2>' +
        '<div class="prose"><p>' + esc(p.problem) + '</p></div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">03</span> The solution</h2>' +
        '<div class="prose"><p>' + esc(p.solution) + '</p></div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">04</span> My responsibilities</h2>' +
        '<div class="prose"><ul>' + respItems + '</ul></div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">05</span> Key features</h2>' +
        '<div class="prose"><ul>' + featItems + '</ul></div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">06</span> Development challenges</h2>' +
        '<div class="prose">' + challengeBlocks + '</div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">07</span> Technical implementation</h2>' +
        '<div class="prose"><p>' + esc(p.implementation) + '</p></div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">08</span> Screenshots</h2>' +
        '<p class="small muted" style="margin-bottom:1.25rem;">Visual placeholders — replace with real screenshots of the project.</p>' +
        '<div class="shot-grid">' + shots + '</div>' +
      '</section>' +

      '<section class="pd-block"><h2><span class="n">09</span> Outcome</h2>' +
        '<div class="callout callout--ochre">' + esc(p.outcome) + '</div>' +
      '</section>' +

      '<section class="pd-block"><div class="flex-between">' +
        '<a class="btn btn--ghost" href="/projects">' +
          '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          'All projects</a>' +
        '<a class="btn btn--primary" href="/contact">Discuss a project like this</a>' +
      '</div></section>' +
    '</div>';
})();