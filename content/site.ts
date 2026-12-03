// All user-facing text, numbers and links of the portfolio, typed by ./types.ts.
// Edit values here; components only render what this object contains. Case order
// in `work.cases` is the display order. Screenshot `alt` strings are limited to 160
// characters and describe what the image shows.

import type { Site } from "./types";

export const site: Site = {
  url: "https://julian-petric.vercel.app",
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
    intro: "Three pieces of work, each with what I built and the decisions behind it.",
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
          { value: "34", label: "paid events" },
          { value: "325+", label: "diners" },
          { value: "15", label: "chefs" },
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
          {
            heading: "Decision: Uruguay",
            paragraphs: [
              "Casabor has no legal entity in Uruguay. For the 2026–27 summer season, those experiences are booked in the app without payment, and the diner pays the chef directly.",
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
        slug: "pitch-shifter",
        kind: "Demo",
        title: "Pitch-shifter demo",
        summary:
          "A demo that changes the tempo and pitch of a track in real time. A .NET service processes the audio and streams it back while it’s still encoding.",
        role: "Built it end to end",
        stack: [
          "ASP.NET Core (.NET 8)",
          "SoundTouch",
          "LAME",
          "Angular 19",
          "Angular Material",
          "RxJS",
          "WaveSurfer.js",
          "Web Audio API",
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
            label: "Code on GitHub",
            href: "https://github.com/julipetric/pitch-shifter-demo",
          },
        ],
        linkNote:
          "The first request after a quiet spell can take about 20 seconds: the API runs on a free Azure plan and has to wake up.",
        shots: [
          {
            file: "pitch-desktop-1",
            alt: "The demo on desktop in a dark theme, mid-playback: live spectrum, original and processed waveforms, Tempo 75%, Pitch 0 st and six presets.",
            width: 1440,
            height: 900,
            device: "desktop",
            caption: "Desktop, mid-playback",
          },
          {
            file: "pitch-mobile-1",
            alt: "The demo on a phone: spectrum, original waveform, an empty processed-waveform placeholder, a play button and the top of the Tempo and Pitch knobs.",
            width: 780,
            height: 1688,
            device: "mobile",
            caption: "Mobile layout",
          },
        ],
        sections: [
          {
            heading: "What the demo does",
            paragraphs: [
              "Two knobs change the tempo, from 50% to 125%, and the pitch, from −12 to +12 semitones. It also has presets, such as “Practice”.",
              "The page draws the original and the processed waveforms, colored by frequency, and a live spectrum while the audio plays. The sample track is “Maple Leaf Rag” by Scott Joplin, played by the U.S. Air Force Band Strolling Strings. It is in the public domain.",
            ],
          },
          {
            heading: "How it works",
            bullets: [
              "The API is an ASP.NET Core minimal API on .NET 8. It decodes the MP3 or WAV, time-stretches and pitch-shifts it with SoundTouch, and encodes the result to MP3 with LAME.",
              "The response streams while the file is still encoding. Encoding runs in a background task that writes into a pipe, and the HTTP response reads from that pipe.",
              "At neutral settings the original file is served as is, with range support.",
              "The frontend is Angular 19 with Angular Material and RxJS. WaveSurfer.js draws the waveforms, colored by FFT-derived frequency, and the Web Audio AnalyserNode drives the live spectrum.",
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
              "I’m not a DSP engineer. SoundTouch does the signal processing. What I built is the service, the streaming and the interface around it.",
            ],
          },
        ],
        seo: {
          title: "Pitch-shifter demo: tempo and pitch in real time",
          description:
            "A demo that changes the tempo and pitch of a track in real time: ASP.NET Core and SoundTouch on the server, Angular and WaveSurfer.js on the page.",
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
          "Fastify",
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
        items: ["Jest", "Playwright", "Detox"],
      },
      {
        name: "AI",
        items: [
          "Agents with tool calling connected to real systems",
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
