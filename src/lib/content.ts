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
  role: "Social Media Strategist & Digital Marketing Lead",
  location: "Islamabad, Pakistan",
  availability: "Open to US remote — flexible across time zones",
  email: "kmzaheer12@gmail.com",
  phone: "+92 355 5904955",
  links: {
    fiverr: "https://www.fiverr.com/k_m_zaheer?public_mode=true",
    linkedin: "https://www.linkedin.com/in/karim-muhammad-zaheer",
    instagram: "https://www.instagram.com/gypsytours.pk/",
  },
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  eyebrow: "Digital Marketing Lead · Social Media Strategist",
  headline: ["5+ Years.", "300+ Brands.", "Growth you can", "actually measure."],
  sub: "I help brands across the US, UK, Europe, and the Middle East turn content into community — and community into revenue.",
  primaryCta: { label: "See the work", href: "/work" },
  secondaryCta: { label: "Let's talk strategy", href: "/contact" },
};

export const stats = [
  { value: "5+", unit: "yrs", label: "in social & digital marketing" },
  { value: "300+", unit: "", label: "clients served across five regions" },
  { value: "400+", unit: "", label: "enrollments from one education campaign" },
  { value: "90+", unit: "", label: "bookings driven for travel brands" },
] as const;

export const whoIAm = {
  eyebrow: "Who I am",
  body: "I'm Karim, a social media strategist and digital marketing lead based in Islamabad, working with clients across three continents. Over the past 5+ years I've built digital departments from scratch, led cross-functional creative teams, and helped travel, education, and hospitality brands turn scattered content into systems that book tours, fill classrooms, and win corporate clients. I lead with strategy, back it up with data, and use AI tools to move faster — without losing the human voice that makes content actually connect.",
  cta: { label: "Read the full story", href: "/about" },
};

export type Service = {
  title: string;
  blurb: string;
};

export const services: Service[] = [
  {
    title: "Social Media Strategy & Management",
    blurb:
      "Content calendars, platform strategy, and day-to-day community management across Meta, LinkedIn, and beyond.",
  },
  {
    title: "Content Strategy & Creative Direction",
    blurb:
      "Campaign concepts, short-form video strategy, and creative briefs that keep design, video, and messaging aligned.",
  },
  {
    title: "Performance & Growth Marketing",
    blurb:
      "Paid ad campaigns, lead-generation funnels, and conversion-focused promotions built around specific targets.",
  },
  {
    title: "Community Building & Influencer Partnerships",
    blurb:
      "Organic audience growth, influencer collaboration, and social selling that builds trust before the sales conversation starts.",
  },
  {
    title: "Analytics & Market Research",
    blurb:
      "Competitor analysis, consumer insights, and Google Analytics reporting that turns performance data into your next move.",
  },
  {
    title: "AI-Powered Marketing Workflows",
    blurb:
      "ChatGPT, Gemini, Claude, and Perplexity built into research, ideation, and content production — faster output, same human voice.",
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
  lede: "Every strategist has an origin story. Mine starts in 2019, on Fiverr, building social media campaigns one client at a time.",
  paragraphs: [
    "Back then, it was just me — researching, writing, designing, and managing communities for small businesses I'd never meet in person, spread across the US, UK, Europe, Australia, and the Middle East. What I learned in those early years wasn't just how to grow an audience. It was how to listen to a brand's goals and translate them into content that actually moves people, without a big team or a big budget behind me.",
    "That foundation became a launchpad. At Franski Enterprise, I built a digital marketing department from zero — no playbook, no legacy systems, just a mandate to establish a brand from the ground up. I mentored a small creative team, and together we brought in 20+ corporate clients through targeted outreach and consistent positioning.",
    "From there, the challenges got bigger. At Gypsy Traces and Tours, I took over social strategy for a travel brand competing for attention in one of the most visually crowded industries online. We built a content system synced to seasonal travel trends, coordinated real-time footage from active tours, and turned that content into 30+ group tours and 60+ individual bookings. Around the same time, I partnered remotely with Venture Nexus in Canada, helping B2B founders build LinkedIn presence and pipeline — proof that good strategy translates across industries, formats, and time zones.",
    "Most recently, at Beyond Future Group, I led a 5-person digital creative team across three very different brands at once: a restaurant chain, an education program, and a bike touring startup. That team helped enroll 400+ students in a single campaign and launch a bike touring company that filled 5+ full tour groups before its first season.",
    "What hasn't changed since 2019 is the client list: 300+ businesses across five continents, and counting. What has changed is how I work — performance data, market research, and AI tools like ChatGPT, Gemini, and Claude are part of every stage now, so strategy moves faster without losing the human judgment behind it.",
    "I hold a degree in Public Policy, which shapes how I think about audiences more than you'd expect: as communities with real needs, not just numbers on a dashboard. Fluent in English, Urdu, and Wakhi, with working German, I bring genuine cross-cultural range to global brands.",
  ],
  closer:
    "If you're a US or international brand looking for a strategist who can build a content engine from scratch — and lead a team to execute it — that's the work I love most.",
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
      "Led a 5-member digital creative team across a restaurant chain, an education program, and a bike touring startup.",
      "Directed campaigns that enrolled 400+ students for collaborative educational courses.",
      "Engineered the online launch of a bike touring company, generating 5+ full tour groups.",
    ],
  },
  {
    role: "Social Media Strategist & LinkedIn Growth Specialist",
    org: "Venture Nexus",
    place: "Canada · Remote",
    period: "2024",
    points: [
      "Built organic community and sales pipeline for B2B founders via LinkedIn and social selling.",
      "Ran personalized outbound outreach focused on niche validation and high-ticket offers.",
    ],
  },
  {
    role: "Social Media Manager",
    org: "Gypsy Traces & Tours",
    place: "Islamabad, Pakistan",
    period: "May 2023 – Dec 2023",
    points: [
      "Headed content calendar planning, organic outreach, and influencer partnerships for a travel brand.",
      "Built a seasonal short-form video strategy that converted into 30+ group tours and 60+ individual bookings.",
      "Managed international inquiries across the US, UK, Europe, and Asia.",
    ],
  },
  {
    role: "Digital Marketing & Social Media Lead",
    org: "Franski Enterprise SMC Pvt.",
    place: "Gilgit, Pakistan",
    period: "Feb 2022 – Mar 2023",
    points: [
      "Built the digital marketing department from the ground up for an emerging startup.",
      "Mentored a cross-functional team and acquired 20+ corporate clients through targeted outreach.",
    ],
  },
  {
    role: "Freelance Digital Marketer & Social Media Specialist",
    org: "Fiverr",
    place: "Remote",
    period: "2019 – Present",
    points: [
      "Delivered social media marketing and content strategy for 300+ international clients across five continents.",
      "Ran market research and social listening to sharpen audience targeting and competitor positioning.",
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
    "Independent Travel Manager — Dreamport",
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
    "Led content and campaigns across the group's restaurant, adventure-travel, and retail brands.",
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
    sub: "Let's build your next campaign.",
    button: { label: "Start a conversation", href: "/contact" },
  },
  about: {
    heading: "Ready to bring this kind of strategy to your brand?",
    button: { label: "Get in touch", href: "/contact" },
  },
  footer: "Let's grow something worth measuring.",
};
