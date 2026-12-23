/**
 * CONTENT LIVES HERE. To add an entry, paste one object into ENTRIES below.
 *
 * Fields:
 *   year     number            drives the tape-measure ruler
 *   date     string            display label, e.g. "Summer 2008"
 *   stream   Stream            one of the keys in STREAMS below
 *   note     true              (optional) renders as a compact one-line entry
 *   title    string
 *   body     string            (optional) inline <a href> and <strong> allowed —
 *                               rendered as raw HTML, so only paste your own copy
 *   media    Media[]           (optional) any mix of:
 *     { img: 'url', cap?: 'caption' }     image via next/image; empty img is hidden
 *     { video: 'youtube-or-vimeo-url' }   auto-converted to an embed; empty video is hidden
 *     { video: '/media/clip.mp4', poster?: '/media/clip.jpg', cap?: '…' }
 *                                         self-hosted silent clip, plays while on screen
 *     { link: 'url', label?: 'text' }     plain link button
 *   metrics  { num: string; lbl: string }[]   (optional) e.g. { num: '42.2', lbl: 'km' }
 *
 * Order top-to-bottom = newest to oldest. Entries sharing a `year` are grouped
 * under one year heading in the order given.
 */

export const STREAMS = {
  side: "Side projects",
  education: "Education",
  work: "Work history",
  other: "Other",
} as const;

export type Stream = keyof typeof STREAMS;

export type Media =
  | { img: string; cap?: string }
  | { video: string; poster?: string; cap?: string }
  | { link: string; label?: string };

export type Entry = {
  year: number;
  date: string;
  stream: Stream;
  note?: boolean;
  title: string;
  body?: string;
  media?: Media[];
  metrics?: { num: string; lbl: string }[];
};

export const entries: Entry[] = [
  {
    year: 2026,
    date: "November 2026",
    stream: "side",
    title: "Open-sourced Selkobudjetti",
    body: 'An open engine that makes Finland\'s public finances easy to read, built on official open data. MIT-licensed code, CC BY data. <a href="https://niconyberg.github.io/selkobudjetti">Live site</a> · <a href="https://github.com/Niconyberg/selkobudjetti">GitHub</a>.',
    media: [{ img: "/projects/selko.jpg" }],
  },
  {
    year: 2026,
    date: "May 29, 2026",
    stream: "other",
    title: "1st Marathon rebrands to MONS",
    body: "The realization: standard marathon training templates weren't the right fit. Rebranded the app to <strong>MONS</strong>.",
    media: [
      { img: "/projects/mons.jpg" },
      {
        link: "https://monsathletics.com/blog/i-have-been-lazy",
        label: "Read the story",
      },
    ],
  },
  {
    year: 2026,
    date: "May 16, 2026",
    stream: "other",
    title: "1st Marathon — Helsinki City Marathon",
    body: 'Coached by a self-built AI marathon coaching app (iPhone + Apple Watch), developed with <strong>Claude Code</strong>. <strong>Next.js · Supabase · iOS</strong>, built solo, shipped to the App Store. Sedentary to a 4:22 marathon in 8 months — the training method I tested on myself.',
    media: [
      {
        link: "https://apps.apple.com/app/mons-athletics/id6756827980",
        label: "MONS on the App Store",
      },
    ],
    metrics: [
      { num: "1", lbl: "person team" },
      { num: "4", lbl: "modalities" },
      { num: "42.2", lbl: "km, verified" },
    ],
  },
  {
    year: 2026,
    date: "February 2026",
    stream: "side",
    title: '"Most Expensive Product" — interactive essay',
    body: "A conceptual art project about consumer culture. Proof that not everything I build is meant to scale — some things are built to <strong>say something</strong>. <a href=\"https://mostexpensiveproduct.com\">mostexpensiveproduct.com</a>.",
    media: [{ img: "/projects/mep.jpg" }],
  },
  {
    year: 2025,
    date: "2025",
    stream: "work",
    title: "Built the Kanzi customer portal",
    body: "As Customer Journey Lead at Rightware I incubated the portal and lead its development: sign-up, trials, downloads, licences and team management, as one customer journey. It runs as two separate environments, global and mainland China. I also wrote its terms, privacy policy and China–West data transfer policy, shaped the product catalogue behind every Rightware product, and built the agent workflows that keep development fast and safe.",
  },
  {
    year: 2025,
    date: "February 2025",
    stream: "side",
    title: "Founded Kotichef",
    body: 'A learning platform to help people become the chefs of their own homes — and live healthier, more enjoyable lives through it. Built with <strong>Claude</strong>. <a href="https://www.kotichefhub.com">kotichefhub.com</a>.',
    media: [{ img: "/projects/kotichef.jpg" }],
  },
  {
    year: 2025,
    date: "January 2025",
    stream: "side",
    title: "Shipped my first AI product — the Sicsty news summarizer",
    body: 'A separate project under the Sicsty name, with the same aim as the publishing platform: a better-informed society. A Chrome extension: right-click a link on a news site, send the article to an AI, and get a summary in a modal — no need to open the page. Built with ChatGPT, the OpenAI API, and a Render.com backend; Google OAuth login, Stripe payments. Started building December 2024, published January 5, 2025.',
  },
  {
    year: 2024,
    date: "2024",
    stream: "work",
    title: "Got Kanzi Graphics to its first release",
    body: "As Agile Manager at Rightware I led two squads, about 20 engineers in Finland, Germany, Poland and the USA, including the world-class graphics experts behind the Kanzi rendering engine. I brought in MoSCoW prioritisation and the rendering team shipped the first releasable version of <strong>Kanzi Graphics</strong>, the low-level OpenGL and Vulkan layer. Sprint reviews went from quiet to lively. I also built the R&amp;D project management process the company took through its ASPICE assessment, which it passed.",
  },
  {
    year: 2024,
    date: "2024",
    stream: "work",
    title: "Elected employee representative in change negotiations",
    body: "My colleagues asked me to represent them in company-wide change negotiations, and two-thirds of them voted for me. Across the table from management, I helped reduce the planned redundancies by about a fifth.",
  },
  {
    year: 2023,
    date: "2023",
    stream: "work",
    note: true,
    title: "Promoted to Product Owner at Rightware.",
  },
  {
    year: 2023,
    date: "2023",
    stream: "side",
    title: "Co-founded a beard oil brand — Perusmiehen Partaöljy",
    body: 'Built the online store. A crash course in <strong>pricing, distribution, and margins</strong>.',
  },
  {
    year: 2023,
    date: "2023",
    stream: "side",
    note: true,
    title:
      "Designed and built a salon booking site (parturikampaamosibe.fi) as a side web-dev gig.",
    media: [{ img: "/projects/sibe.jpg" }],
  },
  {
    year: 2020,
    date: "2020",
    stream: "work",
    note: true,
    title: "Promoted to Software Delivery Manager at Rightware.",
  },
  {
    year: 2020,
    date: "2020",
    stream: "side",
    title: "Founded Sicsty — a platform for independent journalists",
    body: "A self-publishing platform built without code on <strong>Bubble.io</strong>, with a pay-per-read model and 90% payouts to writers. About 70 journalists signed up, but it never found the traction a user-generated-content business needs. Shut down in 2024.",
    media: [
      {
        video: "/media/sicsty-promo.mp4",
        poster: "/media/sicsty-promo.jpg",
        cap: "Sicsty promo film, 2023",
      },
    ],
  },
  {
    year: 2018,
    date: "2018",
    stream: "work",
    note: true,
    title:
      "Joined Rightware as Software Delivery Coordinator, coordinating delivery and licensing of software packages.",
  },
  {
    year: 2018,
    date: "2018",
    stream: "side",
    note: true,
    title:
      "First website ever built — an early, rough version of what became Kotichef. No code, just templates and stubbornness.",
  },
  {
    year: 2017,
    date: "2017",
    stream: "work",
    note: true,
    title:
      "Cash Management Adviser at OP Corporate Bank — point of contact for cash management services to the Finnish state and large enterprises.",
  },
  {
    year: 2016,
    date: "2011–2016",
    stream: "education",
    note: true,
    title:
      "Double degree in International Business — BBA at Helsinki Metropolia UAS, BA at IMC FH Krems, Austria. Thesis on solar panel leasing feasibility.",
  },
  {
    year: 2014,
    date: "2014",
    stream: "work",
    note: true,
    title:
      "Built a vendor management framework and sourcing handbook at Credit Suisse, Switzerland (sourcing internship).",
  },
  {
    year: 2001,
    date: "2001",
    stream: "other",
    title: "First time on a job site — age 11, shovel in hand",
    body: "Long before this page existed as a habit — digging ground on a construction site at eleven years old.",
  },
];
