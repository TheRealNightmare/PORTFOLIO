# Project conventions

This is a static SvelteKit portfolio + blog for Mirazul Islam Nahid, deployed to Cloudflare Pages.

## Design system: Gruvbox light, Chivo Mono, 3D tiles

There is no UI library. The whole design system is plain CSS in `src/routes/app.css`, plus each
component's own `<style>`. Don't add a UI framework or Tailwind.

- **Colours** are the custom properties in `app.css` (`--bg`, `--ink`, `--line`, `--c-orange`,
  `--c-aqua`, …). Content picks accents by name (`Accent` in `config.ts`). `src/lib/palette.ts`
  mirrors the accent hexes for WebGL; keep the two in sync. No new hex codes in components.
- **Font** is Chivo Mono (self-hosted with fontsource), weights 300/400/600/800 only.
- **Light only.** There is no dark theme.
- **Tiles**: every card is a `.tile` with a thick paper edge. `.tile` = subtle tilt,
  `.tile--strong` = project cards, `.tile--flat` = blog and long reading surfaces. Colour the
  edge with `edge-<accent>`. Add `use:tilt` (`$lib/actions/tilt`) for the hover lean.
- **Buttons** are keycaps: `.key`, `.key--dark`, `.key--small`. Real `<a>` or `<button>` only.
- Phones get no tilt (edge only); `prefers-reduced-motion` turns off tilt, lift and the WebGL
  orbit. Motion is an enhancement, never a gate.

## The orbit

`src/lib/components/orbit.svelte` prerenders a still SVG drawing with real links, then (when the
page is idle, WebGL exists, and neither reduced motion nor Save-Data is on) lazy-loads
`src/lib/orbit-scene.ts`, which imports only the three.js classes it uses. The moons are the
projects with `moon: true` in `config.ts`. Keep three.js out of every other module so it stays
in its own chunk.

## Content

All personal content lives in `src/lib/config.ts`. Blog posts are markdown in
`src/content/blog/`. Don't hardcode either into components. A repo listed in `projectRepos`
needs a `projectOverrides` entry (slug, kind, accent) or it is skipped.

## Constraints

- The site is fully prerendered (`adapter-static`). No server runtime exists in production.
- The GitHub API is only ever called from server loads at build time, never the browser. The
  shared, memoised loader is `src/lib/projects.server.ts`.
- Shiki must stay in `blog.server.ts`; importing it from a universal load adds ~700KB to the
  client bundle.
- Deploys: `npm run deploy` builds and uploads `./build` with wrangler to the Cloudflare Pages
  project in `wrangler.jsonc`. Keep `static/_headers`.

## SEO

Every page's `<head>` comes from `src/lib/components/site/seo.svelte`; don't hand-write
`<title>`/meta/OG tags in a page. `sitemap.xml` and `robots.txt` are prerendered routes built from
`site.url`, so they pick up new posts and projects automatically. Keep titles ≤60 and
descriptions ≤160 characters. Every page passes its own share card to `seo.svelte` with `ogCard()` from `$lib/seo`; the cards
are prerendered by `src/routes/og/[card].png` (a new page needs an entry there). The home page
uses `static/og.png`, made by `npm run images`. The Search
Console setup and backlink plan are in `docs/SEO.md`.

## Before committing

```bash
npm run check && npm run lint && npm run build
```
