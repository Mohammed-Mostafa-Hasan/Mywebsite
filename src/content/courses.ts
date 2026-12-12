import type { Course } from '@/types/content';

/** Typed content source. Add a new entry here (or load it from a CMS) and every list, card, route and sitemap entry updates. */
export const coursesData: readonly Course[] = [
  {
    "id": "course-digital-marketing",
    "slug": "digital-marketing",
    "order": 1,
    "title": "Digital marketing",
    "eyebrow": "COURSES / LIVE, INSTRUCTOR-LED",
    "summary": "Turn attention into measurable growth. Build campaigns with a clear strategy, compelling content and meaningful data.",
    "cardSummary": "Plan campaigns that connect brands with the right people.",
    "cardMeta": "6 weeks · 14 Sep 2026 · Live online",
    "badge": [
      "LEARN BY DOING",
      "Live sessions + real projects"
    ],
    "image": "/images/courses/digital-marketing.webp",
    "overview": {
      "headline": "Practical skills. Real confidence.",
      "intro": "Learn to plan, launch and improve a complete digital campaign. Leave with a portfolio-ready strategy grounded in audience insight.",
      "learn": [
        "Audience research & positioning",
        "Paid campaigns & reporting"
      ]
    },
    "moduleCount": "4 focused modules · 6 weeks",
    "modules": [
      {
        "range": "01–02",
        "title": "Strategy & audience",
        "description": "Research, positioning, funnels and campaign goals."
      },
      {
        "range": "03–04",
        "title": "Content & acquisition",
        "description": "SEO, social content, email and paid media."
      },
      {
        "range": "05",
        "title": "Measurement & optimization",
        "description": "GA4, attribution, experiments and reporting."
      },
      {
        "range": "06",
        "title": "Campaign studio",
        "description": "Present a complete launch strategy and dashboard."
      }
    ],
    "cohort": {
      "date": "14 September 2026",
      "time": "18:00–20:00 UTC",
      "schedule": "Live online · Mon & Wed",
      "duration": "6 weeks",
      "level": "Beginner",
      "format": "Live + recordings",
      "tools": "GA4 · Google Ads · Meta Ads",
      "perk": "Project feedback + certificate"
    },
    "finalProject": "A multi-channel launch campaign with a budget, creative plan and performance dashboard.",
    "relatedSolutionSlug": "digital-marketing"
  },
  {
    "id": "course-mobile-development",
    "slug": "mobile-development",
    "order": 2,
    "title": "Mobile development",
    "eyebrow": "COURSES / LIVE, INSTRUCTOR-LED",
    "summary": "Build thoughtful mobile experiences. Take a product from its first screen to a tested, release-ready application.",
    "cardSummary": "Build cross-platform apps from first screen to launch.",
    "cardMeta": "10 weeks · 21 Sep 2026 · Live online",
    "badge": [
      "LEARN BY DOING",
      "Live sessions + real projects"
    ],
    "image": "/images/courses/mobile.webp",
    "overview": {
      "headline": "Practical skills. Real confidence.",
      "intro": "Create a cross-platform mobile app from concept to release. Build responsive screens, connect live data and test real user journeys.",
      "learn": [
        "Cross-platform development",
        "APIs, testing & app release"
      ]
    },
    "moduleCount": "4 focused modules · 10 weeks",
    "modules": [
      {
        "range": "01–02",
        "title": "Mobile foundations",
        "description": "Dart, Flutter widgets and responsive layouts."
      },
      {
        "range": "03–05",
        "title": "Application architecture",
        "description": "Navigation, state management and reusable UI."
      },
      {
        "range": "06–08",
        "title": "Connected experiences",
        "description": "APIs, authentication, storage and notifications."
      },
      {
        "range": "09–10",
        "title": "Test & ship",
        "description": "Automated tests, performance and store release."
      }
    ],
    "cohort": {
      "date": "21 September 2026",
      "time": "17:00–19:00 UTC",
      "schedule": "Live online · Mon & Wed",
      "duration": "10 weeks",
      "level": "Intermediate",
      "format": "Live + recordings",
      "tools": "Flutter · React native · Firebase",
      "perk": "Project feedback + certificate"
    },
    "finalProject": "A working habit-tracking app with authentication, cloud data and a polished mobile interface.",
    "relatedSolutionSlug": "mobile-application"
  },
  {
    "id": "course-web-design",
    "slug": "web-design",
    "order": 3,
    "title": "Web design",
    "eyebrow": "COURSES / LIVE, INSTRUCTOR-LED",
    "summary": "Design websites that feel clear, look distinctive and work beautifully on every screen.",
    "cardSummary": "Create responsive, accessible websites with confidence.",
    "cardMeta": "8 weeks · 28 Sep 2026 · Live online",
    "badge": [
      "LEARN BY DOING",
      "Live sessions + real projects"
    ],
    "image": "/images/courses/web-design.webp",
    "overview": {
      "headline": "Practical skills. Real confidence.",
      "intro": "Turn a brief into a responsive, accessible website. Combine strong visual fundamentals with practical front-end skills.",
      "learn": [
        "Responsive layouts & systems",
        "Accessible web experiences"
      ]
    },
    "moduleCount": "4 focused modules · 8 weeks",
    "modules": [
      {
        "range": "01–02",
        "title": "Design foundations",
        "description": "Typography, color, layout and content hierarchy."
      },
      {
        "range": "03–04",
        "title": "Responsive systems",
        "description": "Wireframes, grids, components and breakpoints."
      },
      {
        "range": "05–06",
        "title": "Build for the web",
        "description": "Semantic HTML, CSS and accessible interactions."
      },
      {
        "range": "07–08",
        "title": "Polish & publish",
        "description": "Usability testing, optimization and final website."
      }
    ],
    "cohort": {
      "date": "28 September 2026",
      "time": "18:00–20:00 UTC",
      "schedule": "Live online · Mon & Wed",
      "duration": "8 weeks",
      "level": "Beginner",
      "format": "Live + recordings",
      "tools": "Figma · HTML · CSS",
      "perk": "Project feedback + certificate"
    },
    "finalProject": "A responsive brand website with a design system, clickable prototype and coded landing page.",
    "relatedSolutionSlug": "web-design"
  },
  {
    "id": "course-desktop-application",
    "slug": "desktop-application",
    "order": 4,
    "title": "Desktop application",
    "eyebrow": "COURSES / LIVE, INSTRUCTOR-LED",
    "summary": "Create dependable desktop software that makes complex work feel simple.",
    "cardSummary": "Develop reliable tools for real business workflows.",
    "cardMeta": "10 weeks · 5 Oct 2026 · Live online",
    "badge": [
      "LEARN BY DOING",
      "Live sessions + real projects"
    ],
    "image": "/images/courses/desktop.webp",
    "overview": {
      "headline": "Practical skills. Real confidence.",
      "intro": "Build robust desktop software for real workflows. Learn interface architecture, local data and reliable deployment.",
      "learn": [
        "Desktop UI & data architecture",
        "Testing, packaging & delivery"
      ]
    },
    "moduleCount": "4 focused modules · 10 weeks",
    "modules": [
      {
        "range": "01–02",
        "title": "Desktop foundations",
        "description": "C#, .NET, application structure and UI layouts."
      },
      {
        "range": "03–05",
        "title": "Data & workflows",
        "description": "SQLite, validation, search and file operations."
      },
      {
        "range": "06–08",
        "title": "Reliable applications",
        "description": "Async tasks, error handling and automated tests."
      },
      {
        "range": "09–10",
        "title": "Package & deliver",
        "description": "Installers, updates, performance and capstone."
      }
    ],
    "cohort": {
      "date": "5 October 2026",
      "time": "16:00–18:00 UTC",
      "schedule": "Live online · Mon & Wed",
      "duration": "10 weeks",
      "level": "Intermediate",
      "format": "Live + recordings",
      "tools": "C# · .NET · SQLite",
      "perk": "Project feedback + certificate"
    },
    "finalProject": "An inventory management tool with a local database, searchable records and exportable reports.",
    "relatedSolutionSlug": "desktop-application"
  },
  {
    "id": "course-ux-ui-design",
    "slug": "ux-ui-design",
    "order": 5,
    "title": "UX/UI design",
    "eyebrow": "COURSES / LIVE, INSTRUCTOR-LED",
    "summary": "Design useful, intuitive digital products through research, prototyping and thoughtful visual systems.",
    "cardSummary": "Turn user insights into clear, intuitive digital products.",
    "cardMeta": "8 weeks · 12 Oct 2026 · Live online",
    "badge": [
      "LEARN BY DOING",
      "Live sessions + real projects"
    ],
    "image": "/images/courses/ux-ui-design.webp",
    "overview": {
      "headline": "Practical skills. Real confidence.",
      "intro": "Translate user needs into clear digital experiences. Move from discovery to a tested, high-fidelity product prototype.",
      "learn": [
        "Research, flows & wireframes",
        "UI systems & usability testing"
      ]
    },
    "moduleCount": "4 focused modules · 8 weeks",
    "modules": [
      {
        "range": "01–02",
        "title": "Discover & define",
        "description": "Interviews, synthesis, personas and problem framing."
      },
      {
        "range": "03–04",
        "title": "Structure the experience",
        "description": "User journeys, information architecture and flows."
      },
      {
        "range": "05–06",
        "title": "Interface craft",
        "description": "Visual hierarchy, components and design systems."
      },
      {
        "range": "07–08",
        "title": "Prototype & validate",
        "description": "Interactive prototyping, testing and iteration."
      }
    ],
    "cohort": {
      "date": "12 October 2026",
      "time": "18:00–20:00 UTC",
      "schedule": "Live online · Mon & Wed",
      "duration": "8 weeks",
      "level": "Beginner",
      "format": "Live + recordings",
      "tools": "Figma · FigJam · Research",
      "perk": "Project feedback + certificate"
    },
    "finalProject": "A complete booking experience with research insights, reusable UI components and a tested prototype.",
    "relatedSolutionSlug": "web-design"
  },
  {
    "id": "course-artificial-intelligence",
    "slug": "artificial-intelligence",
    "order": 6,
    "title": "Artificial intelligence",
    "eyebrow": "COURSES / LIVE, INSTRUCTOR-LED",
    "summary": "Build a practical understanding of AI. Explore machine learning, generative tools and responsible ways to turn ideas into working prototypes.",
    "cardSummary": "Build practical machine learning and generative AI projects.",
    "cardMeta": "8 weeks · 19 Oct 2026 · Live online",
    "badge": [
      "LEARN BY DOING",
      "Live sessions + real projects"
    ],
    "image": "/images/courses/artificial-intelligence.webp",
    "overview": {
      "headline": "Build intelligent tools responsibly.",
      "intro": "Learn how AI systems work, prepare data and evaluate models. Apply machine learning and generative AI to useful problems while considering limitations, privacy and responsible use.",
      "learn": [
        "Machine learning foundations",
        "Generative AI & responsible practice"
      ]
    },
    "moduleCount": "4 focused modules · 8 weeks",
    "modules": [
      {
        "range": "01–02",
        "title": "AI foundations",
        "description": "Python, data preparation, AI concepts and practical use cases."
      },
      {
        "range": "03–04",
        "title": "Machine learning",
        "description": "Train, compare and evaluate supervised learning models."
      },
      {
        "range": "05–06",
        "title": "Generative AI",
        "description": "Prompting, retrieval, model APIs and grounded responses."
      },
      {
        "range": "07–08",
        "title": "Responsible AI project",
        "description": "Test a prototype for quality, bias, privacy and limitations."
      }
    ],
    "cohort": {
      "date": "19 October 2026",
      "time": "18:00–20:00 UTC",
      "schedule": "Live online · Mon & Wed",
      "duration": "8 weeks",
      "level": "Beginner",
      "format": "Live + recordings",
      "tools": "Python · scikit-learn · Generative AI",
      "perk": "Project feedback + certificate"
    },
    "finalProject": "A documented AI prototype that solves a focused problem, with an evaluation report and a responsible-use checklist.",
    "relatedSolutionSlug": "artificial-intelligence"
  },
  {
    "id": "course-data-analysis",
    "slug": "data-analysis",
    "order": 7,
    "title": "Data analysis",
    "eyebrow": "COURSES / LIVE, INSTRUCTOR-LED",
    "summary": "Turn raw data into useful decisions. Learn to clean, explore and explain information through clear analysis and meaningful dashboards.",
    "cardSummary": "Turn raw data into useful insights and clear dashboards.",
    "cardMeta": "8 weeks · 26 Oct 2026 · Live online",
    "badge": [
      "LEARN BY DOING",
      "Live sessions + real projects"
    ],
    "image": "/images/courses/data-analysis.webp",
    "overview": {
      "headline": "Make better decisions with data.",
      "intro": "Build a practical analysis workflow from messy files to clear recommendations. Use spreadsheets, SQL, Python and Power BI to explore data and communicate findings with confidence.",
      "learn": [
        "Data cleaning, SQL & Python",
        "Statistics & decision-ready dashboards"
      ]
    },
    "moduleCount": "4 focused modules · 8 weeks",
    "modules": [
      {
        "range": "01–02",
        "title": "Data preparation",
        "description": "Clean, validate and organize data with Excel and Power Query."
      },
      {
        "range": "03–04",
        "title": "SQL analysis",
        "description": "Query, join and summarize data to answer business questions."
      },
      {
        "range": "05–06",
        "title": "Statistics & Python",
        "description": "Explore patterns, test assumptions and analyze with pandas."
      },
      {
        "range": "07–08",
        "title": "Dashboard capstone",
        "description": "Build a Power BI report and present evidence-led insights."
      }
    ],
    "cohort": {
      "date": "26 October 2026",
      "time": "18:00–20:00 UTC",
      "schedule": "Live online · Mon & Wed",
      "duration": "8 weeks",
      "level": "Beginner",
      "format": "Live + recordings",
      "tools": "Excel · SQL · Python · Power BI",
      "perk": "Project feedback + certificate"
    },
    "finalProject": "An end-to-end analysis of a business dataset with cleaned data, SQL queries, a Power BI dashboard and actionable recommendations.",
    "relatedSolutionSlug": "data-analysis"
  }
];
