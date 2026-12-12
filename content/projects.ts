/**
 * FEATURED WORK. The cards at the top of the page, in this order.
 *
 * Fields:
 *   title    string
 *   kind     string    short label above the title, e.g. "Day job" or "Side project"
 *   role     string    (optional) what you did on it
 *   body     string    one or two sentences; <strong> and <a href> allowed
 *   tags     string[]  (optional) short keywords shown as chips
 *   links    { href: string; label: string }[]   (optional) leave out empty links
 *   media    { src: string; alt: string }   (optional) screenshot shown big on the
 *            card; put the file in public/projects/ and use "/projects/<file>"
 *
 * Only paste your own copy into body: it is rendered as raw HTML.
 */

export type Project = {
  title: string;
  kind: string;
  role?: string;
  body: string;
  tags?: string[];
  links?: { href: string; label: string }[];
  media?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    title: "Kanzi Portal",
    kind: "Day job · Rightware",
    role: "Customer Journey Lead",
    body: "Rightware's main customer interface: sign-up, Kanzi download, 30-day trial, licence and team management, and service requests in one place. Runs as <strong>two separate environments</strong>: a global one hosted in the EU, and a mainland-China one with its own ICP filings and a separate, <strong>PIPL-compliant</strong> user base.",
    tags: ["Customer journey", "EU + China", "ICP", "PIPL", "Licensing"],
    links: [{ href: "https://portal.kanzi.com", label: "portal.kanzi.com" }],
  },
  {
    title: "MONS Athletics",
    kind: "Side project",
    role: "Built solo",
    body: "An endurance coach for iPhone and Apple Watch. Each morning it reads sleep, heart rate and recent training and plans the day, taking you from challenge to challenge until you're ready for your race. Five sports: running, cycling, swimming, kettlebells and yoga. Started as the app that coached me from sedentary to my first marathon.",
    tags: ["iOS", "watchOS", "Next.js", "Supabase", "Claude Code"],
    links: [
      { href: "https://monsathletics.com", label: "monsathletics.com" },
      {
        href: "https://apps.apple.com/app/mons-athletics/id6756827980",
        label: "App Store",
      },
    ],
  },
  {
    title: "Selkobudjetti",
    kind: "Open source",
    role: "Maintainer",
    body: "An open engine that makes Finland's public finances easy to read: where public money comes from, where it goes, and what a given amount of tax pays for. Every figure comes from official open data (Statistics Finland, the Finnish Tax Administration) and can be traced back to its source. Others can build their own stories on top of the engine.",
    tags: ["Open data", "JavaScript", "MIT licence"],
    links: [
      {
        href: "https://niconyberg.github.io/selkobudjetti",
        label: "Live site",
      },
      { href: "https://github.com/Niconyberg/selkobudjetti", label: "GitHub" },
    ],
    media: {
      src: "/projects/selkobudjetti.jpg",
      alt: "Selkobudjetti chart of income and corporate taxes by payer group",
    },
  },
  {
    // TODO(Nico): add a one-line description, the year and the repo/site link.
    title: "Company map",
    kind: "Open source",
    body: "An open-source project I'm building right now. More soon.",
  },
];
