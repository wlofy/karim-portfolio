/*
 * Single source of truth for all site copy.
 * Karim: edit text here and it updates everywhere. Numbers marked
 * `TODO` are placeholders — replace with real figures before launch.
 *
 * Case-study CONTENT (challenge, approach, results, reels…) is editable via the
 * /admin panel and stored as per-slug overrides in src/data/posts.json (committed
 * to GitHub in production). The definitions below are the seed/fallback.
 * See src/lib/store.ts.
 */
import caseStudyOverrides from "@/data/posts.json";

export const site = {
  name: "Karim Muhammad Zaheer",
  shortName: "Karim Zaheer",
  role: "Content Operations & Creative Project Leader",
  location: "Islamabad, Pakistan",
  availability: "Open to full-time remote roles — US (EST/PST) & Europe",
  resume: "/Karim-Muhammad-Zaheer-Resume.pdf",
  email: "kmzaheer12@gmail.com",
  phone: "+92 355 5904955",
  links: {
    fiverr: "https://www.fiverr.com/k_m_zaheer?public_mode=true",
    linkedin: "https://www.linkedin.com/in/karim-muhammad-zaheer",
    instagram: "https://www.instagram.com/gypsytours.pk/",
  },
  // The Instagram handle is a former client's account, not a personal profile.
  instagramLabel: "Instagram — client work",
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "How I Work", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  availability: "Open to full-time remote roles — US (EST/PST) & Europe",
  eyebrow: "Content Operations & Creative Project Leader",
  headline: ["5+ Years.", "300+ Clients.", "The systems behind", "teams that deliver."],
  sub: "I lead the cross-functional teams and content operations behind brands across the US, UK, and Europe — building the SOPs, pipelines, and resourcing systems that turn creative strategy into consistent, metrics-driven execution.",
  primaryCta: { label: "Download my resume", href: site.resume, external: true },
  secondaryCta: { label: "See the work", href: "/work" },
};

export const stats = [
  { value: "5+", unit: "yrs", label: "in social & digital marketing" },
  { value: "300+", unit: "", label: "clients served across five regions" },
  { value: "400+", unit: "", label: "enrollments from one education campaign" },
  { value: "90+", unit: "", label: "bookings driven for travel brands" },
  { value: "5", unit: "", label: "member cross-functional team led" },
] as const;

export const whoIAm = {
  eyebrow: "Who I am",
  body: "I'm Karim, a content operations and creative project leader based in Islamabad, working across three continents. Over the past 5+ years I've built digital departments from scratch and directed cross-functional creative teams — writing the SOPs, resource schedules, and CRM-based pipeline tracking that keep concurrent projects on time. The output is what people see; the system behind it is what I actually build. I lead with strategy, back it up with data, and use AI tools to move faster — without losing the human judgment that makes the work land.",
  cta: { label: "Read the full story", href: "/about" },
};

export type Service = {
  title: string;
  blurb: string;
};

export const services: Service[] = [
  {
    title: "Content Operations & Workflow Management",
    blurb:
      "SOPs, intake-to-delivery pipelines, and production calendars that keep multi-brand output moving on schedule.",
  },
  {
    title: "Cross-Functional Team Leadership",
    blurb:
      "Directing marketing, design, video, and web functions day to day — including the standardized handoffs that cut asset turnaround.",
  },
  {
    title: "Resource Scheduling & Project Roadmaps",
    blurb:
      "Roadmaps, milestone tracking, and resource allocation across concurrent client and internal projects.",
  },
  {
    title: "Content Strategy & Creative Direction",
    blurb:
      "Campaign concepts, short-form video strategy, and creative briefs that keep design, video, and messaging aligned.",
  },
  {
    title: "CRM & Client Pipeline Management",
    blurb:
      "Intake forms, qualification frameworks, and CRM-based pipeline tracking that keep async teams and stakeholders in sync.",
  },
  {
    title: "Analytics & Performance Reporting",
    blurb:
      "Market research, competitive analysis, and reporting frameworks that turn performance data into the next decision.",
  },
  {
    title: "AI-Augmented Workflow Design",
    blurb:
      "ChatGPT, Gemini, Claude, and Perplexity built into research, ideation, and production — faster output, same human judgment.",
  },
];

/* ---------- Case studies ---------- */

export type PostBucket = "Reel" | "Community" | "Conversion";

export type Post = {
  url: string;
  bucket: PostBucket;
  takeaway: string; // 4–6 word bold headline
  context: string; // one supporting sentence
  stat?: string; // OPTIONAL — add the real metric when known
  image?: string; // OPTIONAL — /work/<slug>/posts/<file> uploaded via /admin
};

export type CaseStudy = {
  slug: string;
  handle: string;
  name: string;
  industry: string;
  roleTitle: string;
  duration: string;
  liveUrl?: string;
  liveLabel?: string; // button text for liveUrl (defaults to "View live account")
  logo?: string; // /logos/<brand>.png — real brand logo
  group?: { name: string; url: string }; // parent company / employer, e.g. Beyond Future Group
  draft?: boolean; // true = awaiting Karim's confirmed details
  summary: string; // one-line for cards
  challenge: string;
  strategy: string[];
  results: { value: string; label: string }[];
  posts?: Post[];
  accent?: string; // optional per-study accent override
};

/** The subset of case-study fields the /admin panel can edit. */
export type CaseStudyOverride = Partial<
  Pick<
    CaseStudy,
    | "summary"
    | "industry"
    | "roleTitle"
    | "duration"
    | "liveUrl"
    | "draft"
    | "challenge"
    | "strategy"
    | "results"
    | "posts"
  >
>;

/** Accept the legacy shape (`slug -> Post[]`) as well as the current object shape. */
export function normalizeOverride(raw: unknown): CaseStudyOverride {
  if (Array.isArray(raw)) return { posts: raw as Post[] };
  if (raw && typeof raw === "object") return raw as CaseStudyOverride;
  return {};
}

const caseStudiesSeed: CaseStudy[] = [
  {
    slug: "gypsy-tours",
    handle: "gypsytours.pk",
    name: "Gypsy Traces & Tours",
    industry: "Travel & Tourism",
    roleTitle: "Social Media Manager",
    duration: "May 2023 – Dec 2023",
    liveUrl: "https://gypsytours.pk/",
    liveLabel: "Visit website",
    logo: "/logos/gypsy.png",
    summary:
      "Turned seasonal travel attention into booked tours across four international markets.",
    challenge:
      "Seasonal travel interest is unpredictable. The job was turning short bursts of attention into booked tours — not just impressions — while managing inquiries from four different regions at once.",
    strategy: [
      "Built a multi-platform short-form video and visual content calendar timed to seasonal travel trends.",
      "Managed cross-platform community engagement and inquiries across the US, UK, Europe, and Asia.",
      "Partnered with operations and logistics to capture real-time, on-the-ground footage from live tours.",
      "Layered in influencer partnerships to extend reach into new travel communities.",
    ],
    results: [
      { value: "30+", label: "group tours booked" },
      { value: "60+", label: "individual bookings generated" },
      { value: "4", label: "international markets with steady inbound leads" },
    ],
    posts: [
      {
        url: "https://www.instagram.com/p/DGqRSv-tnr1/",
        bucket: "Reel",
        takeaway: "Scroll-stopping destination reel",
        context:
          "Short-form video built to travel-trend timing and designed for shares and saves.",
      },
      {
        url: "https://www.instagram.com/p/DHqTr9giepY/",
        bucket: "Reel",
        takeaway: "On-the-ground tour footage",
        context:
          "Real-time footage from an active tour, turned around into a high-reach reel.",
      },
      {
        url: "https://www.instagram.com/p/DHs7iPciv56/",
        bucket: "Reel",
        takeaway: "Seasonal trend, native format",
        context:
          "Rode a seasonal travel moment with a format built for the platform's algorithm.",
      },
      {
        url: "https://www.instagram.com/p/DH8gFFpsvYE/",
        bucket: "Reel",
        takeaway: "Destination hook, high retention",
        context:
          "Opened on the payoff shot to hold viewers through the full clip.",
      },
      {
        url: "https://www.instagram.com/p/DH6Q7KRzsOp/",
        bucket: "Community",
        takeaway: "Audience-first storytelling",
        context:
          "Built for comments and saves — the community-building side of the calendar.",
      },
      {
        url: "https://www.instagram.com/p/DBwQTP2pFAN/",
        bucket: "Community",
        takeaway: "Behind-the-scenes trust",
        context:
          "Behind-the-scenes content that made the brand feel human and reachable.",
      },
      {
        url: "https://www.instagram.com/p/DBYylPwPCM5/",
        bucket: "Community",
        takeaway: "Inquiry-driving engagement",
        context:
          "Engagement post that turned passive followers into active inquiries.",
      },
      {
        url: "https://www.instagram.com/p/DDMauYUo5DG/",
        bucket: "Conversion",
        takeaway: "Booking-push campaign",
        context:
          "Tied directly to a tour offer during a live booking window.",
      },
      {
        url: "https://www.instagram.com/p/CxqUCgpstcZ/",
        bucket: "Conversion",
        takeaway: "Group-tour conversion",
        context:
          "Positioned a group tour with a clear call-to-book for a specific departure.",
      },
      {
        url: "https://www.instagram.com/p/CuUoDnNgijW/",
        bucket: "Conversion",
        takeaway: "Offer-led carousel",
        context:
          "Carousel that walked prospects from interest to inquiry to booking.",
      },
    ],
  },
  {
    slug: "bikers-corners",
    handle: "bikerscorners.com",
    name: "Bikers Corners",
    industry: "Adventure Travel",
    roleTitle: "Digital & Social Media Lead",
    duration: "2024 – 2025",
    liveUrl: "https://bikerscorners.com/",
    liveLabel: "Visit website",
    logo: "/logos/bikers.png",
    group: { name: "Beyond Future Group", url: "https://bfgrp.org/" },
    summary:
      "Launched a bike-touring company's entire online presence from zero — and filled its first tour groups before season one.",
    challenge:
      "A brand-new bike touring company was starting from nothing online — no audience, no content, no bookings. The job was to build a digital presence from scratch and turn it into real, paying tour groups fast.",
    strategy: [
      "Engineered the complete online launch and organic social presence for the brand.",
      "Built a content system around the touring experience — routes, riders, and destinations.",
      "Ran targeted digital campaigns aimed at filling specific tour departures.",
      "Kept design and marketing in lockstep for a consistent brand identity from day one.",
    ],
    results: [
      { value: "5+", label: "full tour groups filled in the first season" },
      { value: "Launch", label: "complete online presence, built from zero" },
      { value: "TODO", label: "reach / follower growth — add real figure" },
    ],
  },
  {
    slug: "jahaan-restaurants",
    handle: "gulejahaan.com",
    name: "Gule Jahaan Restaurants",
    industry: "Restaurant & Hospitality",
    roleTitle: "Digital & Social Media Lead",
    duration: "2024 – 2025",
    liveUrl: "https://gulejahaan.com/",
    liveLabel: "Visit website",
    logo: "/logos/jahaan.png",
    group: { name: "Beyond Future Group", url: "https://bfgrp.org/" },
    draft: true,
    summary:
      "Spearheaded the social strategy for a startup restaurant chain — building regional brand visibility through influencer marketing and community collaborations.",
    challenge:
      "A startup restaurant chain needed to build regional brand visibility fast, standing out in a crowded, highly visual food-and-hospitality market.",
    strategy: [
      "Spearheaded the end-to-end social media strategy for the restaurant chain.",
      "Leveraged targeted influencer marketing to build credibility with local audiences.",
      "Ran community collaborations to aggressively grow regional brand awareness.",
      "Coordinated design and marketing for consistent branding across every channel.",
    ],
    results: [
      { value: "TODO", label: "follower / engagement growth — add real figure" },
      { value: "TODO", label: "reservations / footfall or reach driven" },
    ],
  },
  {
    slug: "viola-tours",
    handle: "violatourspk.com",
    name: "Viola Tours",
    industry: "Travel & Tourism",
    roleTitle: "Social Media Manager",
    duration: "2024 – 2025",
    liveUrl: "https://www.violatourspk.com/",
    liveLabel: "Visit website",
    logo: "/logos/viola.png",
    summary:
      "Built reach for a Pakistan travel brand through short-form reels — pulling in new viewers, not just existing followers.",
    challenge:
      "Viola Tours needed to build reach in a feed crowded with destination content — turning scroll-past viewers into an engaged audience through short-form video, without an established following to lean on.",
    strategy: [
      "Produced a short-form reel series built around Pakistan's most shareable destinations.",
      "Engineered hooks and formats for the Explore feed to reach beyond existing followers.",
      "Balanced aspirational destination footage with community-building content.",
      "Read reel-level insights after each post to double down on what drove reach and saves.",
    ],
    results: [
      { value: "1.6K+", label: "views on a featured reel" },
      { value: "896", label: "accounts reached — 59% of them non-followers" },
    ],
    posts: [
      {
        url: "https://www.instagram.com/reel/DUni4NBDWf5/",
        bucket: "Reel",
        takeaway: "Destination reel",
        context: "Short-form video built for the Explore feed and shares.",
      },
      {
        url: "https://www.instagram.com/reel/DSVEVUVDMH7/",
        bucket: "Reel",
        takeaway: "Aspirational travel hook",
        context: "Opened on the payoff shot to hold viewers through the clip.",
      },
      {
        url: "https://www.instagram.com/reel/DQMitoODMJf/",
        bucket: "Community",
        takeaway: "Community-building reel",
        context: "Balanced destination footage with an audience-first angle.",
      },
    ],
  },
  {
    slug: "advelogue",
    handle: "advelogue.com",
    name: "Advelogue",
    industry: "Travel & Tourism",
    roleTitle: "Social Media Manager",
    duration: "2024 – 2025",
    liveUrl: "https://advelogue.com/",
    liveLabel: "Visit website",
    logo: "/logos/advelogue.png",
    summary:
      "Grew a travel brand from the ground up with reels engineered for discovery — one hit 19K+ views, most reach from non-followers.",
    challenge:
      "Advelogue set out to grow a travel brand's audience from scratch — and needed reels that didn't just reach existing followers, but broke into the Explore feed to pull in entirely new viewers.",
    strategy: [
      "Built a reel-led content engine designed for reach, not just posting cadence.",
      "Engineered hooks and pacing to maximise watch-through and shares.",
      "Leaned into discovery — formats built to surface to non-followers on Explore.",
      "Read insights after every post to compound what worked.",
    ],
    results: [
      { value: "19.3K", label: "views on a top-performing reel" },
      { value: "7.2K", label: "accounts reached from one post — 77% non-followers" },
      { value: "33K+", label: "combined views across two standout reels" },
    ],
    posts: [
      {
        url: "https://www.instagram.com/reel/DYSDfbyNTTg/",
        bucket: "Reel",
        takeaway: "High-reach destination reel",
        context: "Built for discovery — surfaced heavily to non-followers.",
      },
      {
        url: "https://www.instagram.com/reel/DWqkwMfErg5/",
        bucket: "Reel",
        takeaway: "Explore-feed hook",
        context: "Hook and pacing engineered for watch-through.",
      },
      {
        url: "https://www.instagram.com/reel/DHbYopQigxD/",
        bucket: "Reel",
        takeaway: "Share-driven reel",
        context: "Format designed to earn shares and extend reach.",
      },
      {
        url: "https://www.instagram.com/reel/DGQUE9oi-Pe/",
        bucket: "Community",
        takeaway: "Travel storytelling",
        context: "Narrative edit that kept viewers watching to the end.",
      },
      {
        url: "https://www.instagram.com/reel/DFaNhEsMdE9/",
        bucket: "Community",
        takeaway: "Destination showcase",
        context: "Aspirational footage tuned for saves.",
      },
      {
        url: "https://www.instagram.com/reel/DB_k9PCvyX-/",
        bucket: "Reel",
        takeaway: "Discovery-first content",
        context: "Made to reach beyond the existing audience.",
      },
      {
        url: "https://www.instagram.com/reel/DBYylPwPCM5/",
        bucket: "Conversion",
        takeaway: "Growth-focused reel",
        context: "Part of the reel engine that drove new follows.",
      },
    ],
  },
  {
    slug: "tekna-store",
    handle: "teknastore.com",
    name: "Tekna Store",
    industry: "E-commerce & Retail",
    roleTitle: "Digital & Social Media Lead",
    duration: "2024 – 2025",
    liveUrl: "https://teknastore.com/",
    liveLabel: "Visit website",
    logo: "/logos/tekna.png",
    group: { name: "Beyond Future Group", url: "https://bfgrp.org/" },
    draft: true,
    summary:
      "A Beyond Future Group brand — case study details coming soon.",
    challenge:
      "TODO — what does Tekna Store sell, and what was the digital challenge you were brought in to solve? (2–3 sentences.)",
    strategy: [
      "TODO — content pillars / channels",
      "TODO — campaign approach (organic vs paid)",
      "TODO — community management approach",
    ],
    results: [
      { value: "TODO", label: "primary growth metric" },
      { value: "TODO", label: "sales / conversion outcome" },
    ],
  },
];

/**
 * The live case studies: seed definitions with any /admin edits applied on top.
 * The overrides are a build-time snapshot (updated on redeploy after a save).
 */
export const caseStudies: CaseStudy[] = caseStudiesSeed.map((seed) => {
  const ov = normalizeOverride(
    (caseStudyOverrides as Record<string, unknown>)[seed.slug],
  );
  return { ...seed, ...ov };
});

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

/* ---------- About ---------- */

export const about = {
  eyebrow: "About",
  lede: "Every operations lead has an origin story. Mine starts in 2019, on Fiverr, running client projects end to end — one intake form at a time.",
  paragraphs: [
    "Back then it was just me: researching, writing, designing, and managing communities for small businesses I'd never meet in person, spread across the US, UK, Europe, Australia, and the Middle East. Doing every role at once taught me the thing I've built on since — that consistent delivery is a system, not an effort. Standardized intake, milestone tracking, and client reporting were what let one person hold 300+ engagements together without dropping a deadline.",
    "That foundation became a launchpad. At Franski Enterprise, I built a digital operations function from zero — no playbook, no legacy systems — establishing the project frameworks, resource scheduling, and workflows a newly formed creative team needed to function. I mentored that team across video, animation, and design deliverables, and the process consistency we built is what made 20+ corporate client accounts possible.",
    "From there the coordination problems got bigger. At Gypsy Traces and Tours, I managed content delivery pipelines and production schedules for seasonal campaigns — coordinating field operations, logistics, and creative staff against strict asset deadlines, then handling the international client pipeline from first touchpoint through post-trip follow-up. That work converted into 30+ group tours and 60+ individual bookings. At Venture Nexus in Canada, I established SOPs for lead qualification and ran CRM-based pipeline tracking across a distributed async team — proof that a good operating system travels across industries, formats, and time zones.",
    "Most recently, at Beyond Future Group, I directed daily workflows and resource allocation for a 5-member cross-functional team — marketing, design, web development, and coordination — across three very different brands at once: a restaurant chain, an education program, and a bike touring startup. I standardized the handoff process between design and marketing, which cut asset turnaround and held brand consistency across all three. That team enrolled 400+ students in a single campaign and launched a bike touring company that filled 5+ full tour groups before its first season.",
    "What hasn't changed since 2019 is the client list: 300+ businesses across five regions, and counting. What has changed is how I work — performance data, market research, and AI tools like ChatGPT, Gemini, and Claude are built into every stage now, so the workflow moves faster without losing the human judgment behind it.",
    "I hold a degree in Public Policy, which shapes how I think about audiences more than you'd expect: as communities with real needs, not just numbers on a dashboard. Fluent in English, Urdu, and Wakhi, with working German, I bring genuine cross-cultural range to distributed teams.",
  ],
  closer:
    "I'm looking for a full-time remote role leading content operations or creative projects — the work I love most is building the system a creative team runs on, then leading the team that runs it.",
};

export type Job = {
  role: string;
  org: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Digital & Social Media Lead",
    org: "Beyond Future Group",
    place: "Islamabad, Pakistan",
    period: "Jun 2024 – Aug 2025",
    points: [
      "Directed daily workflows and resource allocation for a 5-member cross-functional creative team (marketing, design, web, coordination), keeping concurrent client and internal projects on schedule.",
      "Standardized handoff processes between design and marketing, improving brand consistency and reducing asset delivery turnaround.",
      "Streamlined content and enrollment workflows for partner-led educational courses, driving 400+ student sign-ups.",
      "Built the complete digital operations pipeline for a bike touring startup — brand presence through campaign execution — generating 5+ fully booked tour groups.",
    ],
  },
  {
    role: "Social Media Strategist & LinkedIn Growth Specialist",
    org: "Venture Nexus",
    place: "Canada · Remote",
    period: "Apr 2025 – Jun 2025",
    points: [
      "Established SOPs for high-ticket lead qualification and pipeline management, standardizing outbound workflows across a distributed, async remote team.",
      "Maintained CRM-based pipeline tracking and reporting, enabling consistent async collaboration with stakeholders across time zones.",
      "Partnered with founders to translate early-stage ideas into structured go-to-market and outreach execution plans.",
    ],
  },
  {
    role: "Social Media Manager",
    org: "Gypsy Traces & Tours",
    place: "Islamabad, Pakistan",
    period: "May 2023 – Dec 2023",
    points: [
      "Managed content delivery pipelines and production schedules for seasonal campaigns, coordinating field operations and creative staff to hit strict asset deadlines.",
      "Directed multi-platform organic content strategy that converted into 30+ group tours and 60+ individual bookings.",
      "Oversaw international client pipeline management across US, UK, and European markets, from first touchpoint through post-trip follow-up.",
    ],
  },
  {
    role: "Digital Marketing & Social Media Lead",
    org: "Franski Enterprise SMC Pvt.",
    place: "Gilgit, Pakistan",
    period: "Feb 2022 – Mar 2023",
    points: [
      "Built the company's digital operations function from the ground up, establishing project frameworks and workflows for a newly formed creative team.",
      "Supervised project roadmaps and resource scheduling across video, animation, and design deliverables, supporting 20+ corporate client accounts.",
      "Mentored a cross-functional creative team, driving the process consistency that enabled scalable client acquisition.",
    ],
  },
  {
    role: "Independent Content Operations Consultant",
    org: "Fiverr / Upwork",
    place: "Remote",
    period: "2019 – Present",
    points: [
      "Delivered 300+ content and digital marketing engagements for SME and startup clients across the US, UK, Europe, Australia, and the Middle East.",
      "Implemented standardized intake forms, milestone tracking, and client reporting frameworks, streamlining handoffs and delivery consistency.",
      "Ran market research and social listening analysis to inform content strategy and competitive positioning.",
    ],
  },
];

export const credentials = {
  education: [
    {
      degree: "Bachelor of Public Policy",
      org: "National Defence University, Islamabad",
      period: "2017 – 2021",
    },
  ],
  certifications: [
    "Google Digital Marketing & E-commerce Professional Certificate",
    "Google AI Essentials Specialization",
    "Google Prompting Essentials",
    "Market Researcher Certification (Udemy)",
  ],
  languages: [
    "English (Full professional)",
    "Urdu (Native)",
    "Wakhi (Native)",
    "German (Elementary, A1)",
  ],
  tools: [
    "Meta Business Suite",
    "Google Analytics",
    "Canva",
    "CapCut",
    "Adobe Photoshop & Premiere Pro",
    "ClickUp",
    "Slack",
    "Discord",
    "ChatGPT · Gemini · Claude · Perplexity",
  ],
};

/* ---------- The workflow (proof of the systems, not just the output) ---------- */

export const workflow = {
  eyebrow: "A system I built",
  heading: "Intake → resourcing → handoff → delivery.",
  intro:
    "The same four-stage pipeline I ran at Beyond Future Group across three concurrent brands, and the one I standardized for 300+ freelance engagements before that. It is the reason concurrent projects landed on schedule.",
  steps: [
    {
      label: "Intake",
      body: "A standardized brief captures goal, audience, deliverables, and deadline up front — so no project starts with an unanswered question.",
    },
    {
      label: "Resource assignment",
      body: "Work is scheduled against real team capacity across marketing, design, video, and web — one roadmap, visible to everyone.",
    },
    {
      label: "Handoff",
      body: "A documented design-to-marketing handoff with a fixed spec and checklist — the change that cut asset turnaround and held brand consistency.",
    },
    {
      label: "Delivery & report",
      body: "Publish, track against the original goal, and feed the result back into the SOP so the next cycle starts sharper.",
    },
  ],
};

/* ---------- Testimonials (real Fiverr reviews) ---------- */

export type Testimonial = {
  handle: string;
  country: string; // ISO-ish label
  flag: string; // emoji flag
  rating: number; // out of 5
  quote: string;
  when: string;
  repeat?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    handle: "rahatkarim125",
    country: "United States",
    flag: "🇺🇸",
    rating: 5,
    quote:
      "The seller has been my go-to for marketing and market research jobs. Always delivered on time, great communication, worked professionally, and above all has always provided quality work. Would highly recommend.",
    when: "1 year ago",
    repeat: true,
  },
  {
    handle: "jromero2396",
    country: "United States",
    flag: "🇺🇸",
    rating: 5,
    quote:
      "Large project, delivered on time and went the extra mile. I would definitely be back for the next phase of work.",
    when: "11 months ago",
  },
  {
    handle: "billytanny",
    country: "Canada",
    flag: "🇨🇦",
    rating: 5,
    quote:
      "Good marketing strategy from Karim, delivered top-quality work. He was receptive to changes even when last minute. Will definitely engage him in the near future.",
    when: "2 years ago",
  },
  {
    handle: "kristina_za",
    country: "Poland",
    flag: "🇵🇱",
    rating: 5,
    quote:
      "Professional work, with the ability to hear and take into account the client's request. The work was done quickly and efficiently.",
    when: "1 year ago",
  },
];

export const testimonialsMeta = {
  eyebrow: "Client reviews",
  heading: "Rated five stars, again and again.",
  summary:
    "Real reviews from clients on Fiverr — including repeat clients who came back for the next project.",
  ratingLabel: "5.0 average",
  ratingSub: "Verified Fiverr reviews",
  fiverrCta: { label: "See all reviews on Fiverr", href: site.links.fiverr },
  // Short pull-quote surfaced high on the homepage, links down to #reviews
  featured: {
    quote:
      "My go-to for marketing and market research — always delivered on time, great communication, and quality work every time.",
    handle: "rahatkarim125",
    tag: "Repeat client · United States",
  },
};

/* ---------- Beyond Future Group (brands led as Digital & Social Media Lead) ---------- */

export const beyondFutureGroup = {
  eyebrow: "Group leadership",
  role: "Digital & Social Media Lead",
  name: "Beyond Future Group",
  url: "https://bfgrp.org/",
  logo: "/logos/bfg.png",
  blurb:
    "Directed a 5-member cross-functional team (marketing, design, web, coordination) across the group's restaurant, adventure-travel, and retail brands — running resource allocation and a standardized design-to-marketing handoff that kept concurrent projects on schedule.",
};

export type Client = {
  name: string;
  note: string;
  slug: string; // internal case-study link
  logo: string;
};

export const clients: Client[] = [
  {
    name: "Gule Jahaan",
    note: "Restaurant chain",
    slug: "jahaan-restaurants",
    logo: "/logos/jahaan.png",
  },
  {
    name: "Bikers Corners",
    note: "Adventure travel",
    slug: "bikers-corners",
    logo: "/logos/bikers.png",
  },
  {
    name: "Tekna Store",
    note: "E-commerce",
    slug: "tekna-store",
    logo: "/logos/tekna.png",
  },
];

/* ---------- CTAs ---------- */

export const ctas = {
  work: {
    heading: "Like what you see?",
    sub: "Let's talk about your team's operations.",
    button: { label: "Start a conversation", href: "/contact" },
  },
  about: {
    heading: "Looking for someone to run content operations for your team?",
    button: { label: "Download my resume", href: site.resume, external: true },
  },
  footer: "Let's build the system behind your team's output.",
};
