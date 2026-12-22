/**
 * The "Selected builds" slide. Order = small to big; the yellow bar under
 * each label grows down the list. `text` may contain inline <a> links.
 */
export type Build = {
  label: string;
  title: string;
  text: string;
  /** Screenshot in public/projects, 16:10. */
  image?: string;
};

export const builds: Build[] = [
  {
    label: "First",
    title: "Hackathon AI assistant",
    text: "Built right after ChatGPT launched.",
  },
  {
    label: "Lotisko",
    title: "Beard oil formulas",
    text: "Recipes worked out with ChatGPT. A flat 100 ml bottle with a pour spout: fits a parcel locker, lasts for months, no fiddly pipette.",
  },
  {
    label: "Sicsty",
    title: "News summarizer",
    text: "After a writers' platform with 70 journalists: my first AI product, a Chrome extension coded with AI.",
  },
  {
    label: "KotiChef",
    title: "KotiChef Hub",
    image: "/projects/kotichef.jpg",
    text: 'Cooking school built with AI. Learning paths go easy to hard: finish fish and you can cook fish for life. <a href="https://www.kotichefhub.com">kotichefhub.com</a>',
  },
  {
    label: "Rightware",
    title: "Kanzi portal",
    text: "Designed the whole customer journey, then built it: global and mainland-China environments, over half written through AI coding agents.",
  },
  {
    label: "Open source",
    title: "Selkobudjetti",
    image: "/projects/selko.jpg",
    text: 'Finland\'s public finances in plain language, 2026. <a href="https://niconyberg.github.io/selkobudjetti">Live site</a>',
  },
  {
    label: "Client",
    title: "Parturi-Kampaamo Sibe",
    image: "/projects/sibe.jpg",
    text: 'A hair salon\'s website, built with AI: online booking built in, and the owner handles small changes through AI-assisted support. <a href="https://www.parturikampaamosibe.fi">parturikampaamosibe.fi</a>',
  },
  {
    label: "Open source",
    title: "Company map",
    text: "TODO: one line on the project.",
  },
  {
    label: "Art",
    title: "Most Expensive Product",
    image: "/projects/mep.jpg",
    text: 'A conceptual art project about consumer culture: essays on what the things we buy really cost. <a href="https://mostexpensiveproduct.com">mostexpensiveproduct.com</a>',
  },
  {
    label: "Now",
    title: "MONS Athletics",
    image: "/projects/mons.jpg",
    text: 'Triathlon coach for iPhone and Apple Watch where the experience is the product. AI runs underneath as a hidden layer, not a chat window. Apps and much of the coaching research built through agentic workflows. <a href="https://monsathletics.com">monsathletics.com</a>',
  },
];
