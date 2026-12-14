// All user-facing text, numbers and links of the portfolio, typed by ./types.ts.
// Edit values here; components only render what this object contains. Case order
// in `work.cases` is the display order. Screenshot `alt` strings are limited to 160
// characters and describe what the image shows.

import type { Site } from "./types";

export const site: Site = {
  url: "https://www.julianpetric.dev",
  name: "Julián Petric",
  title: "Julián Petric — Full-Stack Engineer",
  description:
    "Full-stack engineer, 7+ years in React, TypeScript and Node.js. I build products end to end and AI agents that work in production. Remote, from Argentina.",

  hero: {
    valueLine:
      "I build full-stack products end to end and, lately, AI agents that do real work in production.",
    location: "Argentina · UTC-3 · Remote",
    actions: {
      work: { label: "View work", href: "#work" },
      cv: { label: "Download CV", href: "/cv.pdf" },
      contact: { label: "Contact", href: "#contact" },
    },
  },

  work: {
    heading: "Selected work",
    intro: "Four projects, each with what I built and the decisions behind it.",
    cases: [
      {
        slug: "casabor",
        kind: "Co-founder · Live product",
        title: "Casabor",
        summary:
          "A marketplace of chef-hosted, ticketed dining experiences. I co-founded it and lead the engineering, from the diner app to payments and infrastructure.",
        role: "Co-founder and lead engineer",
        period: "October 2025 – present",
        stack: [
          "React",
          "Vite",
          "Ant Design",
          "PWA",
          "Firebase",
          "Fastify",
          "TypeScript",
          "TypeORM",
          "MySQL",
          "Mercado Pago",
          "Docker Compose",
          "Nginx",
          "Cloudflare",
          "GitHub Actions",
          "Bun + Turborepo",
          "Refine",
          "Jest",
          "Vitest",
          "Playwright",
        ],
        metrics: [
          { value: "40", label: "paid events" },
          { value: "350+", label: "diners" },
          { value: "25", label: "chefs" },
        ],
        metricsAsOf: "As of November 2026",
        primaryLink: { label: "Visit casaborapp.com", href: "https://casaborapp.com" },
        shots: [
          {
            file: "casabor-mobile-1",
            alt: "Casabor home on a phone: the headline “Experiencias gastronómicas, cara a cara con el chef”, three buttons and a collage of food photos.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "Home",
          },
          {
            file: "casabor-mobile-2",
            alt: "Page of a past experience on a phone: photo carousel, chef name and a fixed price bar of $63.000 per person. The button reads “Sin fechas”.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "A past experience",
          },
          {
            file: "casabor-mobile-3",
            alt: "The same page scrolled: menu card, “Sobre esta experiencia” text, “Ubicación” and “Categorías” sections, and the price bar fixed at the bottom.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "Same page, further down",
          },
          {
            file: "casabor-desktop-1",
            alt: "Casabor home on desktop: top menu from “Inicio” to “Info”, the hero, a “Temporada de verano” banner and the start of “Próximas experiencias”.",
            width: 1440,
            height: 900,
            device: "desktop",
            caption: "Home on desktop",
          },
        ],
        sections: [
          {
            heading: "What Casabor is",
            paragraphs: [
              "Casabor is a marketplace for dining experiences hosted by chefs. Diners find an event, book a seat and pay in the app. Chefs run the evening.",
              "I co-founded it in October 2025 as a side project. With my co-founder and the chefs, I define the product and the service: what the diner experience is and how chefs host events. I lead the engineering end to end.",
              "Events have run in Paraná and Buenos Aires. The app’s UI is in Spanish, so the screenshots are too.",
            ],
          },
          {
            heading: "What I built",
            bullets: [
              "Customer app: a PWA in React, Vite and Ant Design, with a Workbox service worker, hosted on Firebase.",
              "Backend: Fastify, TypeScript, TypeORM and MySQL.",
              "Payments: Mercado Pago. Diners book and pay in the app.",
              "Admin back-office: a Bun and Turborepo monorepo with Refine, Tailwind and Orval. I built it with spec-driven development using GitHub Spec-Kit, with specs for coupons, login, places and catalog management.",
              "Infrastructure: the backend and the admin run on a VPS I set up by hand, with Docker Compose, Nginx, Let’s Encrypt SSL through certbot, and Cloudflare for DNS.",
              "Tests: Jest, Vitest and Playwright.",
            ],
          },
          {
            heading: "Payments that fail safely",
            paragraphs: [
              "Money is where mistakes cost the most, so the payment code follows a few strict rules.",
            ],
            bullets: [
              "Mercado Pago webhooks are verified with an HMAC signature, compared in constant time. Verification fails closed: a request that can’t be verified is rejected.",
              "Refunds and cancellations use deterministic idempotency keys, so a retried request doesn’t repeat the operation.",
              "A payment that lands after its reservation expired is refunded automatically.",
              "A payment stuck “in review” holds a seat for at most 48 hours.",
            ],
          },
          {
            heading: "Shipping",
            paragraphs: ["I built the CI/CD in GitHub Actions."],
            bullets: [
              "Pull requests run checks on branch naming, ESLint, the build and the tests.",
              "Merging deploys. Backend: SSH to the VPS, rebuild the containers and run migrations. Frontend: build and deploy to Firebase. Admin: Bun build, then rsync to the VPS.",
              "Releases are tagged, with backport PRs.",
            ],
          },
        ],
        seo: {
          title: "Casabor: chef-hosted dining experiences",
          description:
            "Case study of Casabor, a marketplace of chef-hosted, ticketed dining experiences: product, payments, infrastructure and CI/CD, by its co-founder.",
        },
      },

      {
        slug: "triage-agent",
        kind: "Case study",
        title: "AI agent for on-call alert triage",
        summary:
          "An agent that cut the response time per on-call alert from about 30 minutes to about 5. I built it at Mercado Libre; later, together with the team, we let it apply the fix itself.",
        role: "Software Engineer, Mercado Libre. I built the agent.",
        stack: [
          "AI agent with tool calling",
          "Internal n8n-style automation tool",
          "Slack",
          "New Relic",
          "Grafana",
        ],
        metrics: [
          { value: "~30 → ~5 min", label: "response time per alert" },
          { value: "10–20", label: "alerts a week" },
        ],
        diagram: true,
        shots: [],
        sections: [
          {
            heading: "The problem",
            paragraphs: [
              "On-call alerts came from a known set of errors with an external provider. They arrived at 10–20 a week, usually in bursts of 3 or 4.",
              "Each one was investigated by hand. An engineer found the function where it fired, identified the user, queried their data and, when possible, fixed their situation.",
            ],
          },
          {
            heading: "What I built",
            paragraphs: [
              "I set up an AI agent in an internal n8n-style automation tool. The Slack integration, where the alerts landed, triggered it.",
              "The agent started from the data of the request that raised the alert. I connected it to:",
            ],
            bullets: [
              "New Relic and Grafana",
              "the code repository",
              "internal user-information endpoints",
            ],
          },
          {
            heading: "Knowing why an alert fired",
            paragraphs: [
              "I gave the agent a knowledge base of the provider’s known errors. With it, the agent could diagnose why each alert happened, not just collect data about it.",
            ],
          },
          {
            heading: "Letting it apply the fix",
            paragraphs: [
              "Over time, together with the team, we decided to let the agent apply the fix itself: void the user’s available invoice-numbering range and generate a new one.",
              "Running that fix more than needed has no effect, so the agent could not over-act. Engineers moved to only validating its work.",
            ],
          },
          {
            heading: "Where the model decides, and where it doesn’t",
            paragraphs: [
              "A language model is probabilistic, so I kept its judgment to the part that needed it. Investigating an alert varied a lot, even when the cause was one of a few known errors. Gathering that evidence is where the agent earned its place.",
              "The diagnosis was tied to explicit business rules: for each known error, the data and evidence that identify it, and how it is fixed. The agent had to match what it found against those rules instead of reasoning freely.",
              "The action left no room to improvise: one fixed, repeat-safe fix, validated by an engineer.",
              "What I’d do next: move that rule matching out of the agent’s instructions and into code, so the same evidence always gives the same diagnosis. The model would still gather the evidence; the rules would make the call.",
            ],
          },
          {
            heading: "Result",
            paragraphs: [
              "Response time per alert went from about 30 minutes to about 5. The response time was logged for each alert.",
            ],
          },
        ],
        lesson:
          "The hard part wasn’t the model. It was connecting it to real systems and getting it to the point where the team trusted it to act.",
        seo: {
          title: "AI agent for on-call alert triage",
          description:
            "Case study: an AI agent that diagnosed on-call alerts and later applied the fix, cutting response time per alert from about 30 minutes to about 5.",
        },
      },

      {
        slug: "blue-ledger",
        kind: "Live demo · Open source",
        title: "Blue Ledger",
        summary:
          "A multi-currency investment tracker you talk to. An AI assistant drafts each accounting entry, an engine checks it, and nothing is saved until you press Record.",
        role: "Designed and built it end to end",
        period: "December 2026",
        stack: [
          "SvelteKit 2 + Svelte 5",
          "ECharts",
          "FastAPI",
          "Python 3.12",
          "beancount",
          "Claude API",
          "Server-Sent Events",
          "Supabase (Postgres, Auth)",
          "Row-level security",
          "AES-256-GCM",
          "Upstash Redis",
          "Vercel",
          "GitHub Actions",
          "pytest",
        ],
        primaryLink: { label: "Open the demo", href: "https://blue-ledger-rose.vercel.app" },
        secondaryLinks: [
          {
            label: "Code on GitHub",
            href: "https://github.com/julipetric/blue-ledger",
          },
          {
            label: "Article: an LLM and a ledger",
            href: "https://github.com/julipetric/blue-ledger/blob/main/docs/articles/llm-and-the-ledger.md",
          },
        ],
        linkNote:
          "No account needed. To talk to the assistant, choose “Try it without an account” on the sign-in page: it opens a temporary portfolio with fictional data.",
        shots: [
          {
            file: "blue-desktop-1",
            alt: "Dashboard on desktop: one portfolio worth $49,398.62, €48,687.78 or $43,740.80 in dollars of January 2023, above a chart against US inflation.",
            width: 1440,
            height: 900,
            device: "desktop",
            caption: "One portfolio, valued in three currencies at once",
          },
          {
            file: "blue-desktop-2",
            alt: "The assistant on desktop: the message “I bought 10 WRLD on Alpha today” and a card with date, price and total, and the buttons Record and Discard.",
            width: 1440,
            height: 900,
            device: "desktop",
            caption: "The assistant proposes, the person records",
          },
          {
            file: "blue-mobile-1",
            alt: "The confirm card on a phone: Buy 10 WRLD on Alpha, date, price, total, the accounting entry under “Technical detail”, and Record and Discard.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "The confirm card, with the entry behind it",
          },
          {
            file: "blue-mobile-2",
            alt: "Dashboard on a phone: three stacked cards with the value of the portfolio in US dollars, in euros and in dollars of January 2023.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "Dashboard",
          },
          {
            file: "blue-mobile-3",
            alt: "Goals on a phone: an emergency fund already reached and a home deposit at $6,842 of $25,000, estimated at about 23 months.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "Savings goals",
          },
        ],
        sections: [
          {
            heading: "The problem",
            paragraphs: [
              "A portfolio held in several currencies has no single answer to “am I up?”. A gain in pesos can be a loss in dollars, or a loss after inflation.",
              "Blue Ledger values the same holdings in every currency you choose, at once, inflation-adjusted ones included. It also tracks savings goals and warns when the portfolio drifts from its plan. The repository ships a preset for Argentina, with its two market dollar rates and inflation-adjusted pesos.",
            ],
          },
          {
            heading: "An assistant that can’t write",
            paragraphs: [
              "You tell the assistant what you bought or sold. In a ledger, a wrong entry that looks right does more damage than an error, because every later number is computed from it. So the model has no way to write.",
            ],
            bullets: [
              "The model drafts an entry. The accounting engine loads the whole book with the draft in it and rejects anything that doesn’t load, balance and price.",
              "The card you confirm is built by the engine from the entry itself, never from the model’s words. Anything unusual in the entry is listed line by line.",
              "Record is a separate route. It writes at most once, and refuses if the book changed since the card was shown.",
            ],
          },
          {
            heading: "The plan I reversed",
            paragraphs: [
              "An early version of the service was zero-knowledge: books were encrypted in the browser, the Python engine ran there on WebAssembly, and the server stored only ciphertext. It worked, and I merged it.",
              "Then the assistant became the center of the product. Without a server that could read the book, people would have had to paste their own API key, and the record of what was sent to the model would have depended on what the browser reported.",
              "I dropped zero-knowledge and moved the assistant to the server. The commit that took the engine and the encryption out of the browser deleted 5,290 lines. The trade-off is explicit in the docs: the service holds the keys, so encryption protects database copies, not data from the operator.",
            ],
          },
          {
            heading: "Trust as part of the product",
            bullets: [
              "Each person’s data is encrypted with their own key and isolated by row-level security in Postgres.",
              "The assistant is off until the person agrees to a list of what is sent to the model. An activity page shows what each request carried.",
              "A smaller model screens every message for scope and manipulation before the assistant sees it.",
              "Daily quotas and a global spend cap fail closed: if a check can’t run, the request is refused.",
              "Chat retention, export and account deletion are in the person’s hands.",
            ],
          },
          {
            heading: "Measuring the assistant",
            paragraphs: [
              "An eval set runs the assistant and its guard against the demo book with the real API. The run of December 10, 2026 covered 29 cases and passed 24, with all 12 guard verdicts as expected, for $0.78.",
              "Two of the five failures were mistakes in my grader, which looked for text no correct entry could contain. I fixed those cases and haven’t re-run the set since. Each case ran once, so this is a small sample, not a failure rate.",
            ],
          },
          {
            heading: "How I built it",
            paragraphs: [
              "I worked with coding agents and spec-driven development. Each large change started as a design document with its goals, its limits and the alternatives considered, then a plan, then code. The repository keeps the designs I dropped, marked as superseded.",
            ],
          },
        ],
        lesson:
          "The useful question wasn’t how to make the model always right. It was what happens to the ledger when it’s wrong.",
        seo: {
          title: "Blue Ledger: an AI assistant for a multi-currency ledger",
          description:
            "Case study of Blue Ledger, an investment tracker where an AI assistant drafts accounting entries, an engine validates them and the person confirms.",
        },
      },

      {
        slug: "pitch-shifter",
        kind: "Demo",
        title: "Pitch Shifter",
        summary:
          "A pitch and tempo shifter that runs in the browser, with a color-coded live spectrum and Pitch Match, a small ear-training game built on it.",
        role: "Built it end to end",
        stack: [
          "Angular 22",
          "TypeScript",
          "Web Audio API",
          "AudioWorklet",
          "Canvas 2D",
          "Angular Material",
          "RxJS",
          "ASP.NET Core (.NET 8)",
          "SoundTouch",
          "LAME",
          "Azure Static Web Apps",
          "Azure App Service",
          "GitHub Actions",
          "Docker Compose",
          "xUnit",
          "Karma/Jasmine",
        ],
        primaryLink: {
          label: "Open the demo",
          href: "https://red-bay-079c0471e.4.azurestaticapps.net/",
        },
        secondaryLinks: [
          {
            label: "Play Pitch Match",
            href: "https://red-bay-079c0471e.4.azurestaticapps.net/play",
          },
          {
            label: "Code on GitHub",
            href: "https://github.com/julipetric/pitch-shifter-demo",
          },
        ],
        linkNote:
          "Playback and the game run in the browser. Only “Download HQ” calls the API, which runs on a free Azure plan and can take about 20 seconds to wake up.",
        shots: [
          {
            file: "pitch-desktop-1",
            alt: "The player on desktop with the Giant preset, an octave down: live spectrum, original and processed waveforms colored by frequency, knobs and presets.",
            width: 1440,
            height: 900,
            device: "desktop",
            caption: "The player, an octave down",
          },
          {
            file: "pitch-desktop-2",
            alt: "Pitch Match on desktop after a Perfect round on Easy: confetti around the knob, 150 points and a meter comparing the target note with the chosen one.",
            width: 1440,
            height: 900,
            device: "desktop",
            caption: "Pitch Match, a perfect round",
          },
          {
            file: "pitch-mobile-1",
            alt: "The player on a phone, playing an octave down: live spectrum, original and processed waveforms, transport controls and the top of the two knobs.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "The player",
          },
          {
            file: "pitch-mobile-2",
            alt: "Pitch Match title screen on a phone: a short explanation, a selector with Easy, Medium and Hard, and a Start button.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "Picking a difficulty",
          },
          {
            file: "pitch-mobile-3",
            alt: "Pitch Match result on a phone: Perfect, 150 points, the knob locked on C4 and a meter showing the note matches the target.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "A round result",
          },
        ],
        sections: [
          {
            heading: "What the demo does",
            paragraphs: [
              "Two knobs change the tempo, from 50% to 125%, and the pitch, from −12 to +12 semitones. The sound follows the knob while it moves, and presets such as “Practice” or “Giant” set both in one click.",
              "The page draws the original and processed waveforms, colored by frequency on a five-octave scale, so a pitch shift visibly recolors the processed one. A live spectrum runs while the audio plays. The sample track is “Commercial” by Sub_Clair, used under the Pixabay Content License.",
            ],
          },
          {
            heading: "Pitch Match",
            paragraphs: [
              "A five-round game: hear a note, then turn the knob until yours matches it.",
            ],
            bullets: [
              "Easy and Medium use the notes of the scale. Easy lets you replay the target; Medium plays it once.",
              "Hard targets any frequency, plays it once and briefly, and scores to the cent.",
              "It has synthesized voices, a best score per difficulty and full keyboard play.",
            ],
          },
          {
            heading: "How it works",
            bullets: [
              "Pitch shifting runs in an AudioWorklet with a granular shifter written for this project: two overlapping grains read a circular buffer. The core is plain TypeScript, unit-tested on synthetic signals.",
              "Tempo uses the media element’s playback rate with pitch preservation, so it changes without a request.",
              "The spectrum, waveforms and confetti are drawn on Canvas. The app is Angular 22 with signals and zoneless change detection, and the game loads as a separate lazy chunk.",
              "The knob is a custom accessible slider, with drag, wheel and keyboard control.",
              "“Download HQ” is the one server feature: an ASP.NET Core minimal API on .NET 8 processes the track with SoundTouch and streams it as MP3, encoded with LAME, while it’s still encoding.",
            ],
          },
          {
            heading: "Deployment and checks",
            bullets: [
              "Azure Static Web Apps hosts the frontend. The API runs on an App Service free plan.",
              "CI in GitHub Actions builds and tests the .NET and Angular code and runs a Docker Compose smoke test.",
              "A scheduled check of the live demo runs every 6 hours.",
              "Tests: xUnit on the API, Karma and Jasmine on the frontend. The code is MIT licensed.",
            ],
          },
          {
            heading: "Where music comes in",
            paragraphs: [
              "I’ve been a musician since childhood and I have a grounding in audio theory. I’ve explored modular synthesis in VCV Rack and tried writing my own modules in C++.",
              "I’m not a DSP engineer. The live shifter is a compact granular design, and the high-quality download relies on SoundTouch.",
            ],
          },
        ],
        seo: {
          title: "Pitch Shifter: real-time pitch and tempo in the browser",
          description:
            "A real-time pitch and tempo shifter in the browser, with a live spectrum and an ear-training game: Angular, Web Audio and an optional .NET render.",
        },
      },
    ],
  },

  experience: {
    heading: "Experience",
    items: [
      {
        company: "Mercado Libre",
        role: "Software Engineer",
        start: "Jul 2024",
        end: "Nov 2026",
        summary: [
          "Worked on core frontend platforms: shared libraries and standards for the in-house Next.js-based framework, and a core library of Mercado Pago’s web platform.",
          "Delivered seller-facing features for Brazil, Mexico, Argentina and Chile, and maintained SSR architectures under strict performance and data-privacy requirements. Wrote Node.js/TypeScript services, covered on-call and built an AI agent for alert triage.",
        ],
      },
      {
        company: "Overproof",
        companyNote: "via Folder IT",
        role: "Full Stack Developer",
        start: "Aug 2020",
        end: "Jun 2024",
        summary: [
          "Worked on a software platform for beverage-alcohol brands, with an international team. Daily work in English in an Agile team.",
          "Built React and React Native apps and owned production releases of the mobile apps. Wrote Node.js REST services on PostgreSQL and the scripts that onboarded clients’ end users.",
        ],
      },
      {
        company: "Mutual Jerárquicos Salud",
        companyNote: "Argentine health insurer",
        role: "Software Developer",
        start: "Aug 2019",
        end: "Aug 2020",
        summary: [
          "In Projects and R&D, built C# backend services and REST APIs with domain-driven design on .NET for internal clients across the company’s business units.",
          "Built native iOS apps in Swift and SwiftUI and owned their release lifecycle.",
        ],
      },
    ],
    education: [
      "Information Systems Engineering, UTN Santa Fe (2015–2023)",
      "Google Gen AI Intensive Course, Kaggle (Apr 2025)",
      "CS50’s Introduction to AI with Python, HarvardX (Jun 2024)",
      "English C1 (Cambridge CAE)",
    ],
  },

  skills: {
    heading: "Skills",
    groups: [
      {
        name: "Core",
        items: [
          "React",
          "TypeScript",
          "Node.js",
          "Next.js",
          "Angular",
          "SvelteKit",
          "Fastify",
          "FastAPI",
          ".NET (C#)",
          "Python",
        ],
      },
      {
        name: "Mobile",
        items: ["React Native (incl. Expo)", "Swift/SwiftUI"],
      },
      {
        name: "Data",
        items: ["MySQL", "PostgreSQL", "SQL Server", "Firestore"],
      },
      {
        name: "Cloud & infra",
        items: [
          "Azure (Functions, App Service, Static Web Apps)",
          "Google Cloud (Cloud Functions, BigQuery)",
          "AWS (S3, RDS)",
          "Firebase",
          "Supabase",
          "Vercel",
          "Docker",
          "Nginx",
          "Cloudflare",
          "GitHub Actions",
        ],
      },
      {
        name: "Testing",
        items: ["Jest", "Playwright", "Detox", "pytest"],
      },
      {
        name: "AI",
        items: [
          "Agents with tool calling connected to real systems",
          "Guardrails and evals for LLM features",
          "Daily work with coding agents",
          "Spec-driven development",
        ],
      },
    ],
  },

  about: {
    heading: "About",
    paragraphs: [
      "I’m a full-stack engineer and I work best owning a product end to end: shaping it with the people who use it, building it and keeping it running in production.",
      "I’m looking for a fully remote role close to users and customers: full-stack product work, or a forward-deployed role where I connect software, and lately AI agents, to a team’s real systems.",
      "I’ve been a musician since childhood, with a grounding in audio theory, so music and audio products are a natural fit for me.",
    ],
  },

  contact: {
    heading: "Contact",
    intro:
      "I’m looking for fully remote roles, working from Argentina (UTC-3). Occasional work trips are fine.",
    email: "julipetric@gmail.com",
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/julianpetric/",
    },
    github: { label: "GitHub", href: "https://github.com/julipetric" },
    cv: { label: "Download CV", href: "/cv.pdf" },
  },
};
