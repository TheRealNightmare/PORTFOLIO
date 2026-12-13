<div align="center">

# Mirazul Islam Nahid · Portfolio

**[mirazulislamnahid.com](https://mirazulislamnahid.com)**

Software engineer in Dhaka. Projects, writing, research and CV, with every project a moon in orbit.

![Home page: a 3D planet with five project moons above the name Mirazul Islam Nahid](docs/screenshots/home.webp)

</div>

## What's inside

- **A live 3D homepage.** A three.js planet whose moons are the main projects: NightLoom,
  PlayerKoi, ScrollSense, Verso 2.0 and Ray Tracing. Drag to spin it, click a moon to open the
  project. It loads after the page is idle; phones, reduced-motion and Save-Data visitors get a
  still drawing instead.
- **Project case studies** at `/projects/<slug>`, with the stack, links and the story behind each.
- **Writing** in plain markdown, with code highlighting and a table of contents.
- **Research** notes and an **About / CV** page with experience, education and achievements.
- **A link preview for every page.** Sharing any URL shows its own card: the page title plus the
  project cover, post cover or a moon in its colour.
- **Gruvbox light and Chivo Mono**, with paper-like 3D tiles that lean on hover and keycap buttons.

| Projects                                                              | A project page                                              |
| --------------------------------------------------------------------- | ----------------------------------------------------------- |
| ![Projects page with tilted 3D cards](docs/screenshots/projects.webp) | ![PlayerKoi case study page](docs/screenshots/project.webp) |

| A blog post                                                            | Phone                                                                             |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| ![Blog post page with a table of contents](docs/screenshots/post.webp) | <img src="docs/screenshots/mobile.webp" alt="Home page on a phone" width="260" /> |

## Built with

SvelteKit 2 (Svelte 5, fully prerendered with `adapter-static`) · three.js · plain CSS ·
Shiki · Satori + sharp for share cards · Cloudflare Pages via Wrangler.

- **Projects** are pulled from the GitHub API **at build time**, so visitors never call the API.
- **Blog posts** are markdown files in this repo. Publishing a post is a `git push`.
- **Contact** is links only. No forms, no backend, no database.

---

## Prerequisites

| Tool               | Version         | Notes                          |
| ------------------ | --------------- | ------------------------------ |
| Node.js            | 22 or newer     | pinned in `.nvmrc`             |
| npm                | ships with Node |                                |
| Git                | any             |                                |
| Cloudflare account | —               | for Pages hosting + the domain |

---

## First-time setup

```bash
git clone <your-repo-url> portfolio
cd portfolio
npm install
npm run dev
```

Open **http://localhost:5173**. The dev server hot-reloads on save.

---

## Project structure

```
src/
├── content/blog/          ← your blog posts (.md) — this is the whole CMS
├── lib/
│   ├── config.ts          ← ALL your personal info lives here. Edit this file.
│   ├── blog.ts            ← reads the markdown files, parses frontmatter
│   ├── blog.server.ts     ← renders markdown → HTML with Shiki (build-time only)
│   ├── projects.server.ts ← the build-time GitHub fetch (home, /projects, project pages)
│   ├── orbit-scene.ts     ← the three.js planet (loaded on demand)
│   ├── palette.ts         ← accent colours for WebGL and share cards (mirror of app.css)
│   ├── og.server.ts       ← draws the per-page link-preview cards (build-time only)
│   ├── actions/tilt.ts    ← gentle hover tilt for 3D tiles
│   ├── data/
│   │   └── repos.fallback.json   ← offline snapshot of your GitHub repos
│   └── components/        ← orbit, project card, post card, seo
├── routes/
│   ├── +layout.svelte     ← header, nav, footer, fonts
│   ├── app.css            ← the design system: colours, tiles, keys, prose
│   ├── +page.svelte       ← home: orbit, projects, research, writing, about
│   ├── projects/          ← list with filters, and [slug] pages per project
│   ├── research/          ← research write-ups from config
│   ├── blog/              ← post list with tag filter, and [slug] post pages
│   ├── resume/            ← about, experience, education, achievements, skills, CV
│   ├── og/[card].png/     ← prerendered share cards, one per page (build/og/*.png)
│   └── +error.svelte      ← 404 page
static/
├── og.png                ← the home page share card (`npm run images`)
└── Mirazul_Islam_CV.pdf  ← the CV served by the resume page
docs/screenshots/         ← the images in this README
```

---

## Editing your info

Everything personal lives in **`src/lib/config.ts`**. You should never need to edit a component.

| Export                     | What it controls                                                    |
| -------------------------- | ------------------------------------------------------------------- |
| `site`                     | Name, role, location, email, CV path, avatar, canonical URL         |
| `heroLine` / `aboutShort`  | The line under the name and the About strip on the home page        |
| `about`                    | The paragraphs on the About page                                    |
| `socials`                  | The link keys in the footer                                         |
| `skills`                   | The skill tiles on the About page                                   |
| `experience` / `education` | The timeline tiles on the About page                                |
| `achievements`             | The achievement tiles on the About page                             |
| `research`                 | The /research page and the research cards on the home page          |
| `projectRepos`             | Which GitHub repos appear on /projects, in order                    |
| `projectOverrides`         | Title, blurb, kind, accent, moon, story chapters and cover per repo |
| `nav`                      | The header navigation links                                         |

> Everything in here is real content — there are no placeholders left. Edit `config.ts`
> and every page that reads from it updates on the next build.

### Colors

Any `accent` field is one of `orange`, `aqua`, `yellow`, `blue`, `green`, `red`, `purple`
or `tan`. They map to the `--c-*` Gruvbox-light properties in `src/routes/app.css` (and to
`src/lib/palette.ts` for the WebGL planet); change a colour in both places.

**The site is light-only**, by design.

---

## Adding a project

1. Open `src/lib/config.ts`.
2. Add the repository name to `projectRepos`:

   ```ts
   export const projectRepos: string[] = [
   	'Verso2.0',
   	'ScrollSense',
   	'MyNewProject' // ← added
   ];
   ```

3. Add an entry for it in `projectOverrides` (a repo without one is skipped):

   ```ts
   MyNewProject: {
   	slug: 'my-new-project', // its page lives at /projects/my-new-project
   	title: 'My New Project',
   	blurb: 'What it does, in one sentence.',
   	kind: 'web',            // drives the filter chips on /projects
   	accent: 'blue',         // the card edge and its moon colour
   	moon: true,             // also show it as a moon on the home page (keep it to ~5)
   	highlights: ['Rust', 'CLI'],
   	story: [{ heading: 'The idea', body: '…' }]
   }
   ```

4. Commit, then `npm run deploy`. The build pulls the fresh star count and language automatically.

If a name in `projectRepos` doesn't exist on your GitHub, the build logs a warning and skips
it rather than failing.

---

## Writing a blog post

Create a new file in `src/content/blog/`. **The filename becomes the URL** —
`my-first-post.md` → `/blog/my-first-post`.

```markdown
---
title: The title shown on the page
date: 2026-09-20
summary: One sentence used on the blog index and in link previews.
tags: [svelte, machine-learning]
draft: false
---

Your post body, in normal markdown.

## A heading

Regular paragraphs, **bold**, _italic_, [links](https://example.com), lists, tables
and blockquotes all work.

Fenced code blocks are syntax-highlighted with Shiki, in both light and dark themes:
open a fence with three backticks and a language (`python`, `ts`, `bash`, `svelte`, …).
```

### Frontmatter fields

| Field     | Required    | Notes                                                                  |
| --------- | ----------- | ---------------------------------------------------------------------- |
| `title`   | yes         | Falls back to the filename                                             |
| `date`    | yes         | `YYYY-MM-DD`. Posts sort newest-first by this                          |
| `summary` | recommended | Shown on the index and in `<meta description>`                         |
| `tags`    | no          | `[a, b]` — become clickable filters on the blog index                  |
| `draft`   | no          | `true` = visible in `npm run dev`, **excluded from production builds** |

Reading time is calculated automatically. Then:

```bash
git add src/content/blog/my-first-post.md
git commit -m "post: my first post"
git push
```

Then `npm run deploy` to push the rebuilt site to Cloudflare.

---

## Commands

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Dev server at http://localhost:5173, hot reload, drafts visible |
| `npm run build`   | Prerenders the whole site into `build/`                         |
| `npm run preview` | Serves the built `build/` folder locally, exactly as deployed   |
| `npm run check`   | TypeScript + Svelte type checking                               |
| `npm run lint`    | Prettier check + ESLint                                         |
| `npm run format`  | Auto-format the codebase                                        |
| `npm run deploy`  | Builds, then uploads `build/` to Cloudflare Pages via Wrangler  |

---

## Environment variables

| Variable       | Required                                        | Purpose                                                                 |
| -------------- | ----------------------------------------------- | ----------------------------------------------------------------------- |
| `GITHUB_TOKEN` | Optional locally, **recommended on Cloudflare** | Raises the GitHub API rate limit during the build from 60/hr to 5000/hr |

Without it the build still works — it just uses the unauthenticated API, and falls back to
the committed snapshot if it gets rate-limited.

To create one:

1. GitHub → Settings → Developer settings → **Personal access tokens** → Fine-grained tokens.
2. **Generate new token**. Repository access: _Public repositories (read-only)_. No extra
   permissions are needed — public repo metadata is all this site reads.
3. Copy the token.
4. In Cloudflare Pages: your project → **Settings → Variables and Secrets** → add
   `GITHUB_TOKEN` as a **secret** for the Production (and Preview) environment.

Locally, if you want it: `GITHUB_TOKEN=ghp_xxx npm run build`.
**Never commit the token.**

---

## Deploying to Cloudflare Pages

The site is a fully prerendered static bundle, deployed by **direct upload** with Wrangler —
no Git connection on the Cloudflare side. The target project is `mirazulislamnahid`, declared
in `wrangler.jsonc`; deploying overwrites what is currently live there.

### One-time setup

```bash
npx wrangler login     # opens a browser, grants Wrangler access to your account
npx wrangler whoami    # confirm it picked the right account
```

If you would rather not use the browser login (CI, headless box), create an API token with
the **Cloudflare Pages: Edit** permission and export it instead:

```bash
export CLOUDFLARE_API_TOKEN=...
```

### Every deploy

```bash
npm run deploy
```

That runs `npm run build` and then `wrangler pages deploy`, uploading `build/` to the
`mirazulislamnahid` project. Only changed files are re-uploaded, so repeat deploys are fast.
Wrangler prints the deployment URL when it finishes.

Custom domains already attached to the project stay attached — direct upload replaces the
files, not the project settings.

### Notes

- `static/_headers` sets caching: `/_app/immutable/*` is fingerprinted so it is cached for a
  year; everything else must revalidate, so a redeploy shows up immediately.
- `GITHUB_TOKEN` is read from your shell during `npm run build`. Without it the build falls
  back to unauthenticated GitHub API calls (60/hr), which is plenty for six repos, and to
  `src/lib/data/repos.fallback.json` if the API is unreachable.
- `site.url` in `src/lib/config.ts` drives canonical URLs and social previews — keep it in
  sync with the domain you actually serve.
- To deploy a throwaway build without touching production, use
  `npx wrangler pages deploy --branch preview`, which publishes to a preview URL instead.

---

## Refreshing the GitHub project data

Project stars, descriptions and languages are baked in **at build time**, so they only change
when the site rebuilds. Any of these will do it:

- Push any commit (including a new blog post).
- Click **Retry deployment** in the Cloudflare Pages dashboard.
- Use a **Deploy Hook** — Pages project → _Settings → Builds → Deploy hooks → Add_. You get
  a URL you can call any time:

  ```bash
  curl -X POST "https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/<your-hook-id>"
  ```

  To refresh daily, put that curl in a Cloudflare Worker with a Cron Trigger
  (`0 3 * * *` for 03:00 UTC), or in a GitHub Actions scheduled workflow.

### Updating the offline snapshot

`src/lib/data/repos.fallback.json` is used only when the GitHub API is unreachable during a
build. Regenerate it occasionally so the fallback isn't stale:

```bash
curl -s "https://api.github.com/users/TheRealNightmare/repos?per_page=100&sort=pushed" \
  | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const k=['name','description','language','stargazers_count','html_url','homepage','pushed_at'];console.log(JSON.stringify(JSON.parse(s).map(r=>Object.fromEntries(k.map(x=>[x,r[x]]))),null,2))})" \
  > src/lib/data/repos.fallback.json
```

---

## Link previews

Every page has its own 1200×630 share card, so a link pasted into WhatsApp, LinkedIn, X,
Discord or Slack shows a picture:

| Page                               | Card                                                                             |
| ---------------------------------- | -------------------------------------------------------------------------------- |
| Home                               | `static/og.png`, regenerated with `npm run images`                               |
| Projects, Writing, Research, About | `/og/projects.png`, `/og/blog.png`, `/og/research.png`, `/og/about.png`          |
| Each project                       | `/og/project-<slug>.png`, using the project cover or a moon in its accent colour |
| Each post                          | `/og/post-<slug>.png`, using the post's `seoTitle` and cover                     |

They are drawn at build time by `src/routes/og/[card].png/+server.ts`, so new projects and
posts get one automatically. Open `http://localhost:5173/og/post-<slug>.png` in dev to preview a
card. Sites cache previews: after a deploy, use the
[LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or the
[Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) to refresh one.

---

## Troubleshooting

**`[projects] GitHub fetch failed (GitHub API responded 403)`** means GitHub's limit of 60
requests an hour without a token was hit. The build carries on with the committed snapshot. To
use live data, run with a token: `GITHUB_TOKEN=$(gh auth token) npm run dev`.

**Projects page shows a yellow "cached snapshot" banner**
The GitHub API failed during the build. Usually a rate limit — add `GITHUB_TOKEN` in
Cloudflare. The page still renders from the committed snapshot, so the site never breaks.

**A project is missing from /projects**
The repo name in `projectRepos` must match GitHub exactly, including capitalisation
(`Verso2.0`, not `verso2.0`). Check the build log for
`"<name>" is in projectRepos but was not found on GitHub`.

**A blog post doesn't appear**
Check `draft: false` in the frontmatter — drafts only show in `npm run dev`. Also confirm the
file is directly in `src/content/blog/` with a `.md` extension (subfolders aren't scanned).

**A deep link like `/blog/some-post` 404s after a hard refresh**
Every post is prerendered to a real HTML file, so this shouldn't happen. If you added a post
and only see it in dev, you haven't rebuilt. Confirm `build/blog/some-post.html` exists after
`npm run build`.

**Cloudflare build fails with a Node version error**
Pages reads `.nvmrc` (Node 22). If it's ignoring it, set a `NODE_VERSION` environment
variable to `22` in the Pages project settings.

**`npm run build` fails on a link 404**
The prerenderer is strict: a link to a file that doesn't exist fails the build. Most likely
`static/Mirazul_Islam_CV.pdf` was deleted or renamed. Put the file back, or update the
`href` and `download` on the CV button in `src/routes/resume/+page.svelte` to match.

---

## License

Code: MIT. Blog post content: © Mirazul Islam Nahid.

---

## Design conventions

- **Gruvbox light only, Chivo Mono only.** Colours come from the custom properties in
  `app.css`; don't hard-code new hex values in components.
- **3D tiles**: cards use `.tile` (subtle tilt), `.tile--strong` (project cards) or
  `.tile--flat` (blog and reading surfaces), with an `edge-<accent>` class for the coloured
  paper edge. Add `use:tilt` for the gentle hover lean.
- **Buttons are keys**: `.key`, `.key--dark`, `.key--small`. They sink when pressed.
- **Phones get no tilt**, only the thick edge. **Reduced motion** turns off tilt, lift and the
  WebGL orbit (the still SVG drawing is shown instead, as it is without WebGL or with Save-Data).
- **Text stays HTML.** The orbit's moon labels are real links, so the page is complete and
  crawlable without JavaScript.
