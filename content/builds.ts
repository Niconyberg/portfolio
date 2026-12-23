/**
 * The "Selected builds" slide. Listed oldest first by when each was built (verify years); the page shows them newest first. the yellow bar under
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
    label: "Boat",
    title: "Sailboat rebuild",
    text: "Bought it before I had ever sailed. The engine broke the next spring. Swapped in an outboard, redid the whole electrical system, then rebuilt half the interior. Taught myself 12-volt systems along the way.",
  },
  {
    label: "Home",
    title: "Duplex renovation",
    text: "Walls down, new kitchen and sauna, floors, ceilings, paint and the yard.",
  },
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
    label: "Client",
    title: "Parturi-Kampaamo Sibe",
    text: 'A hair salon\'s website, built with AI: online booking built in, and the owner handles small changes through AI-assisted support. <a href="https://www.parturikampaamosibe.fi">parturikampaamosibe.fi</a>',
  },
  {
    label: "Sicsty",
    title: "News summarizer",
    text: "After a writers' platform with 70 journalists: my first AI product, a Chrome extension coded with AI.",
  },
  {
    label: "KotiChef",
    title: "KotiChef Hub",
    text: 'Cooking school built with AI. Learning paths go easy to hard: finish fish and you can cook fish for life. <a href="https://www.kotichefhub.com">kotichefhub.com</a>',
  },
  {
    label: "Rightware",
    title: "Kanzi portal",
    text: "Incubated it and lead its development: the whole customer journey, with separate global and mainland-China environments, built with AI coding agents.",
  },
  {
    label: "Open source",
    title: "Company map",
    text: "TODO: one line on the project.",
  },
  {
    label: "Art",
    title: "Most Expensive Product",
    text: 'A conceptual art project about consumer culture: essays on what the things we buy really cost. <a href="https://mostexpensiveproduct.com">mostexpensiveproduct.com</a>',
  },
  {
    label: "Now",
    title: "MONS Athletics",
    text: 'Triathlon coach for iPhone and Apple Watch where the experience is the product. AI runs underneath as a hidden layer, not a chat window. Apps and much of the coaching research built through agentic workflows. <a href="https://monsathletics.com">monsathletics.com</a>',
  },
  {
    label: "Open source",
    title: "Selkobudjetti",
    text: 'Finland\'s public finances in plain language, 2026. <a href="https://niconyberg.github.io/selkobudjetti">Live site</a>',
  },
];
