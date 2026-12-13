import { projectOverrides, projectRepos, site, type ProjectOverride } from './config';
import fallbackRepos from './data/repos.fallback.json';

export type Project = Required<Pick<ProjectOverride, 'slug' | 'kind' | 'accent'>> & {
	name: string;
	title: string;
	description: string;
	language: string | null;
	stars: number;
	url: string;
	homepage: string | null;
	pushedAt: string;
	highlights: string[];
	moon: boolean;
	year: string | null;
	role: string | null;
	cover: string | null;
	coverAlt: string;
	story: { heading: string; body: string }[];
	/** Slug of a blog post about this project, if one exists. */
	post: string | null;
};

type GhRepo = {
	name: string;
	description: string | null;
	language: string | null;
	stargazers_count: number;
	html_url: string;
	homepage: string | null;
	pushed_at: string;
};

async function fetchRepos(fetch: typeof globalThis.fetch): Promise<GhRepo[]> {
	const token = process.env.GITHUB_TOKEN;
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': `${site.handle}-portfolio`
	};
	if (token) headers.Authorization = `Bearer ${token}`;

	const res = await fetch(
		`https://api.github.com/users/${site.handle}/repos?per_page=100&sort=pushed`,
		{ headers }
	);
	if (!res.ok) throw new Error(`GitHub API responded ${res.status} ${res.statusText}`);
	return (await res.json()) as GhRepo[];
}

let cache: Promise<{ projects: Project[]; stale: boolean }> | undefined;

/**
 * Runs during `vite build` because every route is prerendered — visitors never hit
 * the GitHub API. Falls back to a committed snapshot so an API outage or a rate
 * limit cannot break a deploy. Memoised so the many prerendered pages share one call.
 */
export function loadProjects(
	fetch: typeof globalThis.fetch
): Promise<{ projects: Project[]; stale: boolean }> {
	cache ??= build(fetch);
	return cache;
}

async function build(fetch: typeof globalThis.fetch) {
	let repos: GhRepo[];
	let stale = false;

	try {
		repos = await fetchRepos(fetch);
		console.log(`[projects] fetched ${repos.length} repos from GitHub`);
	} catch (err) {
		console.warn(`[projects] GitHub fetch failed (${err}); using committed snapshot`);
		repos = fallbackRepos as GhRepo[];
		stale = true;
	}

	// Repo names are matched case-insensitively; the snapshot fills any gap.
	const byName = new Map<string, GhRepo>();
	for (const r of [...(fallbackRepos as GhRepo[]), ...repos]) byName.set(r.name.toLowerCase(), r);

	const projects: Project[] = projectRepos.flatMap((name) => {
		const repo = byName.get(name.toLowerCase());
		const o = projectOverrides[name];
		if (!repo || !o) {
			console.warn(`[projects] "${name}" has no GitHub repo or no override; skipped`);
			return [];
		}
		return [
			{
				slug: o.slug,
				kind: o.kind,
				accent: o.accent,
				name: repo.name,
				title: o.title ?? repo.name,
				description: o.blurb ?? repo.description ?? 'No description yet.',
				language: repo.language,
				stars: repo.stargazers_count,
				url: repo.html_url,
				homepage: repo.homepage || null,
				pushedAt: repo.pushed_at,
				highlights: o.highlights ?? [],
				moon: o.moon ?? false,
				year: o.year ?? null,
				role: o.role ?? null,
				cover: o.cover ?? null,
				coverAlt: o.coverAlt ?? o.title ?? repo.name,
				story: o.story ?? [],
				post: o.post ?? null
			}
		];
	});

	return { projects, stale };
}
