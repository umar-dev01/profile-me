const PROJECTS = {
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

  PROJECTS['job-portal'] = Object.assign({}, PROJECTS['operations-dashboard'], {
    title: 'Job Portal Application',
    category: 'Full-stack',
    year: '2025',
    lede: 'A live job platform for candidate applications and admin operations, with real-time updates.',
    role: 'Full-stack developer',
    team: 'XIS.ai',
    stack: ['Next.js', 'TypeScript', 'Django', 'WebSockets', 'PostgreSQL', 'AWS EC2'],
    problem: 'Candidate applications and administrative workflows needed to stay in sync across a large job portal.',
    solution: 'Built candidate-facing flows and clear admin dashboards on Next.js and Django, with live updates delivered through WebSockets.',
    responsibilities: ['Built the Next.js and TypeScript interface.', 'Developed Django APIs and PostgreSQL models.', 'Implemented live updates with WebSockets.', 'Deployed and operated services on AWS EC2.'],
    features: ['Candidate application flows', 'Admin dashboards', 'Real-time status updates', 'Production deployment'],
    implementation: 'The application combines a typed Next.js frontend with Django REST endpoints and WebSocket delivery for live workflow updates.',
    shots: [
      { cap: 'Candidate application workflow' },
      {
        src: '/images/projects/job-portal-dashboard.jpeg',
        alt: 'Career Portal admin dashboard showing job listings, application counts and filters',
        cap: 'Career Portal admin job listings dashboard'
      }
    ],
    outcome: 'The platform is live at career.xis.ai.'
  });

  PROJECTS['bottle-scanning'] = Object.assign({}, PROJECTS['document-assistant'], {
    title: 'Frosch Bottle Scanning System',
    category: 'AI integration',
    year: '2025',
    lede: 'Real-time bottle inspection over calibrated camera streams, identifying damage, dents and scratches.',
    role: 'Full-stack engineer',
    team: 'XIS.ai',
    stack: ['Next.js', 'Django Channels', 'Docker', 'AWS EC2', 'WebSockets', 'Computer Vision'],
    problem: 'A conveyor system needed reliable visual inspection while producing fast, actionable results.',
    solution: 'Connected real-time cameras to a Django/Next.js system that runs model inference and streams each bottle condition to operators.',
    responsibilities: ['Built the Next.js monitoring interface.', 'Implemented Django Channels and WebSocket delivery.', 'Containerized services with Docker.', 'Integrated real-time camera and inference workflows.'],
    features: ['Live camera feed', 'Damage, dent and scratch detection', 'Real-time operator status', 'Containerized deployment'],
    implementation: 'A calibrated camera stream feeds the inspection pipeline, with inference results published through WebSocket endpoints and REST APIs.',
    shots: [
      {
        src: '/images/projects/frosch-bottle-scanning.png',
        alt: 'Frosch inspection app product selection screen showing Baguette and Donut camera workflows',
        cap: 'Frosch product selection screen for inspection workflows'
      },
      { cap: 'Bottle condition status' }
    ],
    outcome: 'Delivered as a production-ready real-time scanning workflow.'
  });

  PROJECTS['data-annotation'] = Object.assign({}, PROJECTS['operations-dashboard'], {
    title: 'CVAT Data Annotation Tool',
    category: 'AI integration',
    year: '2025',
    lede: 'A private platform for annotating image and video datasets used to train AI models.',
    role: 'Full-stack developer',
    team: 'XIS.ai',
    stack: ['Next.js', 'Django', 'PostgreSQL'],
    problem: 'The company needed to keep datasets and labels private while giving its team a consistent annotation workflow.',
    solution: 'Built an internal Next.js and Django platform for dataset access, image and video labeling and centrally managed labels.',
    responsibilities: ['Built the Next.js frontend.', 'Developed Django APIs and PostgreSQL storage.', 'Organized datasets and labels for team workflows.', 'Kept company data private on internal infrastructure.'],
    features: ['Image and video annotation', 'Centralized datasets', 'Centralized labels', 'Private company hosting'],
    implementation: 'A Next.js interface communicates with a Django backend and PostgreSQL data model for private annotation workflows.',
    shots: [
      {
        src: '/images/projects/cvat-data-annotation.png',
        alt: 'CVAT image-annotation editor displaying ring-shaped cookies with dataset and annotation tools',
        cap: 'CVAT annotation editor showing cookie images'
      },
      { cap: 'Dataset and label overview' }
    ],
    outcome: 'Used as an internal alternative to public annotation services.'
  });

  PROJECTS['hekto-ecommerce'] = Object.assign({}, PROJECTS['operations-dashboard'], {
    title: 'Hekto E-Commerce Platform',
    category: 'Full-stack',
    year: '2024',
    lede: 'A complete shopping platform with listings, carts, wishlists, checkout and role-based access.',
    role: 'Full-stack developer',
    team: 'Sapphire Solutions',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS', 'Vercel', 'Render'],
    problem: 'Customers and administrators needed a single secure platform for browsing, ordering and operational management.',
    solution: 'Built a React storefront, Express REST API and MongoDB data model, with JWT-protected role-aware capabilities deployed across Vercel and Render.',
    responsibilities: ['Built responsive React interfaces.', 'Implemented Express APIs and MongoDB models.', 'Added JWT authentication and role-based access.', 'Configured cross-platform CORS and deployment environments.'],
    features: ['Product browsing', 'Cart and wishlist', 'Secure checkout', 'Customer and admin roles'],
    implementation: 'The React frontend is deployed on Vercel and communicates with the Express API on Render through a configured CORS and environment setup.',
    shots: [
      {
        src: '/images/projects/hekto-storefront.png',
        alt: 'Hekto furniture storefront featuring a new collection and a pink accent chair',
        cap: 'Hekto furniture storefront'
      },
      { cap: 'Admin interface' }
    ],
    outcome: 'Delivered as a complete end-to-end e-commerce platform.'
  });

  PROJECTS['video-downloader'] = Object.assign({}, PROJECTS['operations-dashboard'], {
    title: 'Video Downloader Platform',
    category: 'Full-stack',
    year: '2024',
    lede: 'A web platform for downloading video content from YouTube, Instagram and other supported sources.',
    role: 'Full-stack developer',
    team: 'XIS.ai',
    stack: ['Flask', 'Django', 'Next.js', 'PostgreSQL'],
    problem: 'Users needed a consistent interface for discovering and downloading supported video content.',
    solution: 'Combined a Next.js frontend with Flask and Django services for content handling and download workflows.',
    responsibilities: ['Built the Next.js interface.', 'Implemented Flask and Django backend services.', 'Integrated supported video sources.', 'Stored application data in PostgreSQL.'],
    features: ['Supported source handling', 'Download workflow', 'Modern web interface', 'PostgreSQL-backed data'],
    implementation: 'The Next.js frontend submits requests to backend services that handle source processing and downloadable content.',
    shots: [
      {
        src: '/images/projects/video-downloader.jpeg',
        alt: 'Video Downloader interface with supported platforms, connection status and download options',
        cap: 'Video Downloader interface'
      },
      { cap: 'Supported source workflow' }
    ],
    outcome: 'Delivered a functional multi-source video download platform.'
  });

  PROJECTS['admin-tools'] = Object.assign({}, PROJECTS['operations-dashboard'], {
    title: 'Production Admin Interfaces',
    category: 'Frontend',
    year: '2025',
    lede: 'Clear admin screens for job applications, bottle inspection, annotation and operational workflows.',
    role: 'Frontend and full-stack developer',
    team: 'XIS.ai',
    stack: ['Next.js', 'React', 'TypeScript', 'Django'],
    problem: 'Complex operational workflows needed interfaces that stayed readable under real use.',
    solution: 'Designed consistent admin screens with clear tables, status information and actionable workflows.',
    responsibilities: ['Built Next.js and React interfaces.', 'Integrated Django and REST data.', 'Designed clear status and action states.', 'Collaborated with operational users on usability.'],
    features: ['Application management', 'Inspection status', 'Annotation workflows', 'Operational dashboards'],
    implementation: 'Reusable Next.js components expose Django-backed data with clear loading, empty and error states.',
    shots: [{ cap: 'Operations dashboard' }, { cap: 'Workflow management screen' }],
    outcome: 'Improved day-to-day usability across several production tools.'
  });


export default PROJECTS;
