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
  side: "Personal project",
  education: "Education",
  work: "Work",
  other: "",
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
    stream: "side",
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
    stream: "side",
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
    body: "As Customer Journey Lead at Rightware I started a new customer journey team and grew it, and I incubated the portal and lead its development. I designed the customer journeys, laid the portal's foundation and set up the Claude Code workflows the team builds with. It replaces the old bare-bones tools with one customer journey on a new stack: sign-up, trials, downloads, licences, and organisations you can invite your team to. It runs as two separate environments, global and mainland China. I also wrote its terms, privacy policy and China–West data transfer policy, and shaped the product catalogue behind every Rightware product.",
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
    title: "Built Rightware's project management process",
    body: "As Agile Manager I led two squads, about 20 engineers in Finland, Germany, Poland and the USA. There was no R&amp;D project management process, so I created and owned one, plus a shared method for drawing and documenting processes, and I was responsible for our part of the <strong>ASPICE</strong> assessment, which the company passed. I also built a team culture around clear priorities: with MoSCoW, the rendering team shipped the first releasable version of Kanzi Graphics, and sprint reviews went from quiet to lively.",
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
    title: "Built the first Kanzi Hub, Kanzi Account and customer portal",
    body: "As Product Owner at Rightware: <strong>Kanzi Hub</strong>, the desktop app for managing local projects and downloading Kanzi; <strong>Kanzi Account</strong>, its sign-in; and the first Rightware customer portal, where customers could see their licences. Bare-bones versions, but they paved the way for today's Kanzi portal.",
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
    year: 2023,
    date: "2019–2023",
    stream: "side",
    title: "Learned to sail and rebuilt my boat at the same time",
    body: "Bought a sailboat in 2018, before I had ever sailed. The very next spring the inboard engine broke, so I replaced it with an outboard and redid basically the whole electrical system around it. Over the next few seasons, between sails, I rebuilt about half of the interior. I taught myself <strong>12-volt systems, wiring and battery management</strong> along the way.",
  },
  {
    year: 2022,
    date: "2022",
    stream: "side",
    title: "Renovated our duplex top to bottom",
    body: "Took down walls, redid the kitchen and the sauna, new floors and ceilings, repainted everything and redid the yard.",
  },
  {
    year: 2020,
    date: "2020",
    stream: "work",
    title: "Built Rightware's software delivery processes",
    body: "As Software Delivery Manager I turned that groundwork into official processes for how software is delivered to customers, including the naming convention for software packages. I was also product owner for the first internal tool for sharing one-off software packages through download links; our IT manager developed it.",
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
    title: "Wrote Rightware's handbook for customer licensing issues",
    body: "Joined as Software Delivery Coordinator, a new role as the company grew. I wrote the first internal handbook for solving customer licensing issues: the groundwork for the official delivery processes that came next. I also redesigned and rebuilt our Zendesk support: the help centre, all the ticket forms, and macros for the repetitive support work.",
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
    title: "Rebuilt cash services tracking at OP Corporate Bank",
    body: "As Cash Management Adviser I built a way to track which clients had the new cash-handling contracts and who actually needed the service, and rebuilt the sheets that collected their deposit accounts and foreign exchange needs. Clients included the Finnish state, with about 150 offices using the service.",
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
    stream: "education",
    title: "Built a vendor framework and an outsourcing handbook at Credit Suisse",
    body: "Sourcing internship in Switzerland. The framework rated IT vendors, to decide where to work more closely and where to pull back. The handbook was a matrix that scored an IT service on customer impact, strategic importance, internal capability and vendor maturity, to decide whether to keep it in-house, nearshore or outsource it.",
  },
  {
    year: 2001,
    date: "2001",
    stream: "other",
    title: "First time on a job site — age 11, shovel in hand",
    body: "Long before this page existed as a habit — digging ground on a construction site at eleven years old.",
  },
];
