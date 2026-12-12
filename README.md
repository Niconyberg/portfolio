# niconyberg.com

Nico's personal portfolio: a "Selected work" section with project cards, then
a reverse-chronological "site diary" timeline,
built with Next.js (App Router) as a static site and hosted on Nico's Hetzner
server. No database, no CMS —
content lives in typed data files in this repo.

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing the featured projects

The cards at the top come from [`content/projects.ts`](content/projects.ts).
Order in the array is the order on the page; the first card is shown full
width. Leave out links you don't have yet rather than adding empty ones.

## Adding a timeline entry

Open [`content/entries.ts`](content/entries.ts) and paste a new object into
the `entries` array (newest entries go first — order in the array is the
order on the page). The file's top comment documents every field; the short
version:

```ts
{
  year: 2026,
  date: "2026",                 // display label, e.g. "Summer 2008"
  stream: "work",               // construction | venture | work | marathon | tools
  title: "What happened",
  body: "Optional longer description. <strong>Bold</strong> and <a href=\"...\">links</a> allowed.",
  media: [
    { img: "/photo.jpg", cap: "caption" },  // items with an empty url are hidden
    { video: "https://youtu.be/..." },   // auto-converted to an embed
    { link: "https://...", label: "App Store" },
  ],
  metrics: [{ num: "42.2", lbl: "km" }],
}
```

Set `note: true` instead of `body`/`media`/`metrics` for a one-line entry.

Images can be a remote `https://` URL or a local path under `/public`.

## Deploying

`npm run build` writes the whole site as plain files to `out/`. The server
just serves those files; there is no Node.js process running in production.

One-time server setup and the deploy command are in
[`deploy/README.md`](deploy/README.md). After that, deploying is:

```bash
DEPLOY_HOST=<server> ./deploy/deploy.sh
```
