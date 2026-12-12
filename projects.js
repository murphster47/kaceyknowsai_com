// The portfolio, one entry per build. Add a new object to the array and it
// shows up on the home page — no build step. The first `featured: true` entry
// gets the full-width hero card; everything else flows into the grid.
//
// Fields:
//   slug, name, kind, year, status ("Live" | "In progress" | "Prototype"...)
//   blurb     — one or two sentences for the card
//   tags      — short stack / capability labels
//   stats     — up to 3 { n, l } pairs shown on the featured card
//   href      — case study page (e.g. "/work/<slug>") or an external URL
//   logo      — image path for the card art
//   accent    — hex used for the glow behind the logo

window.PROJECTS = [
  {
    slug: "mawobe",
    name: "mawobe",
    kind: "SaaS platform · Agency OS",
    year: "2026",
    status: "Live",
    featured: true,
    blurb:
      "A full agency operating system. It covers clients, SOWs with built-in e-signature, projects, time, resourcing, profit and HR. There's an AI layer that briefs you on your day without ever inventing a number. I designed, built and shipped it with Claude as my pair programmer.",
    tags: ["Claude API", "Tool use", "React 19", "Hono", "Prisma · Postgres", "Tauri desktop", "OAuth / OIDC"],
    stats: [
      { n: "220k", l: "lines shipped" },
      { n: "627", l: "commits in 6 months" },
      { n: "93%", l: "co-written with Claude" },
    ],
    href: "/work/mawobe",
    logo: "/assets/mawobe-symbol.png",
    accent: "#3E6B8F",
  },
];
