import type { UserData } from "@/types";

const userData: UserData = {
  experience: [
    {
      id: 1,
      role: "Full Stack Developer",
      company: "WebbHeads",
      startDate: "Oct 2025",
      endDate: "Present",
      link: "webbheads.com",
      description:
        "- Built and owned Veridica Publications' journal publishing platform on Open Journal Systems (OJS) end to end: architecture, custom plugins/theming, and editorial workflows (6 modules, 4 workflows, 5 integrations), serving 8 journals / 450+ submissions.\n- Architected ~80% of Webbheads' 14 client projects, turning business requirements into production systems and owning stack, schema, and infra decisions across Next.js, PostgreSQL, Supabase, Neon, AWS, and Cloudflare.\n- Engineered a 360° virtual property walkthrough pipeline using Gaussian Splatting (capture → training → web viewer), embedded in live real-estate listings for 25+ properties at 60 fps / 2.1 s load time.\n- Shipped 4 CRM and property-management platforms: property lifecycle, lead pipelines, interaction tracking, verified lead delivery, channel-partner management, and attribution dashboards linking ad spend to leads and conversions (3,200+ leads/month, 22% lower CPL).\n- Deployed LLM-powered systems for 5 companies (WhatsApp conversational agents, RAG assistants, property chatbots, automated lead scoring), cutting response time from 45 min to under 10 sec and automating 70% of lead qualification.\n- Built property lead-acquisition workflows integrating Google Maps, CRM capture and WhatsApp automation; delivered 12 Next.js landing pages with 96+ Lighthouse Performance scores and an 18% increase in lead conversion.",
    },
    {
      id: 2,
      role: "Co-Founder",
      company: "Flashin-Studio",
      startDate: "Apr 2026",
      endDate: "Present",
      link: "",
      description:
        "- Founded and operated a client-focused web agency, generating **₹1.5 lakh in revenue** through the delivery of 6 client web applications.\n- Built and shipped **6 production web applications** using Next.js, TypeScript and Tailwind CSS, translating Figma designs into responsive, production-ready interfaces.\n- Optimized legacy client applications through image optimization, lazy loading and server-side rendering, improving mobile Lighthouse scores from the 50s to 90+ and reducing LCP from 3.9s to 1.7s.\n- Designed PostgreSQL schemas and REST APIs using Supabase and Node.js for role-based access, lead pipelines and admin dashboards; reduced median query latency from 420ms to under 120ms through indexing and caching.\n- Integrated lead acquisition workflows across inquiry forms, Google Maps, CRM webhooks and WhatsApp automation for 4 client businesses handling 500+ monthly inquiries.\n- Built a reusable Next.js starter and CI/CD pipeline using GitHub Actions, Vercel and Cloudflare, reducing project setup time from approximately 5 days to 2; introduced staging-first releases and Playwright smoke tests to catch regressions before production.",
    },
    {
      id: 3,
      role: "Tech and Development Head",
      company: "Xentro",
      startDate: "Aug 2025",
      endDate: "Apr 2026",
      link: "xentro.in",
      description:
        "- Architected a service-oriented platform (Next.js, Flutter, Go, Django, PostgreSQL, Redis) around a strict trust boundary: Go as the sole public API, Django as the single business-logic authority, ensuring identical rules across web and mobile clients serving **1,200+ users at 99.8% uptime**.\n- Centralized validation and authorization in Django behind the Go gateway, removing **~40% of duplicated client-side logic** (~1,800 lines across Next.js and Flutter) and preventing cross-service drift across **35+ shared endpoints** as the codebase and team grew.\n- Designed RBAC (**4 role tiers**: student, mentor, investor, admin) and a single audited write path (Client → Go → Django → PostgreSQL) covering **25+ state mutations** with **100% audit logging**, eliminating unauthorized writes by construction.\n- Engineered Razorpay payment workflows (idempotent webhook handling, HMAC-SHA256 signature verification, and automated reconciliation) across **600+ transactions (₹3.6L+ volume)**, cutting payment inconsistencies by **~90%** (from **~5% to <0.5%** of attempts).\n- Optimized read-heavy dashboard endpoints with Redis caching and query aggregation, improving response times **30–45%** (**p95: 580 ms → 340 ms** on the flagship feed).\n- Led **5 engineers** across web (2), mobile (1), and backend (2)—owning sprint scoping, API contracts, and PR reviews to ship the production v1 launch in **14 weeks** across 3 repositories.",
    },
  ],
};

export default userData;
