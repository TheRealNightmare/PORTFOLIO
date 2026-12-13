import { error } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { listPosts } from '$lib/blog';
import { projectOverrides, research, site } from '$lib/config';
import { renderCard, type Card } from '$lib/og.server';
import { loadProjects } from '$lib/projects.server';
import type { EntryGenerator, RequestHandler } from './$types';

// One share card per page, written to build/og/<card>.png. Pages point at them through
// the `image` prop of seo.svelte. The home page keeps static/og.png.
export const prerender = true;

export const entries: EntryGenerator = () => [
	...['projects', 'blog', 'research', 'about'].map((card) => ({ card })),
	...Object.values(projectOverrides).map((o) => ({ card: `project-${o.slug}` })),
	...listPosts(dev).map((p) => ({ card: `post-${p.slug}` }))
];

async function cardFor(name: string, fetch: typeof globalThis.fetch): Promise<Card | null> {
	switch (name) {
		case 'projects':
			return {
				eyebrow: 'Work',
				title: 'Things I built',
				subtitle: 'Hardware, ML, security tools and the web apps around them.',
				accent: 'orange'
			};
		case 'blog':
			return {
				eyebrow: 'Writing',
				title: 'Notes from building things',
				subtitle: 'Long-form write-ups of projects, bugs and what they taught me.',
				accent: 'aqua'
			};
		case 'research':
			return {
				eyebrow: 'Research',
				title: 'Things I wanted to understand',
				subtitle: research.map((r) => r.title).join(' · '),
				accent: 'green'
			};
		case 'about':
			return {
				eyebrow: `About · ${site.location}`,
				title: site.name,
				subtitle: `${site.role} at ${site.company}. Teaching assistant at UIU.`,
				accent: 'orange',
				image: site.avatar
			};
	}
	if (name.startsWith('project-')) {
		const { projects } = await loadProjects(fetch);
		const p = projects.find((x) => x.slug === name.slice('project-'.length));
		if (!p) return null;
		return {
			eyebrow: `Project · ${p.kind}`,
			title: p.title,
			subtitle: p.description,
			accent: p.accent,
			image: p.cover ?? undefined
		};
	}
	if (name.startsWith('post-')) {
		const post = listPosts(dev).find((x) => x.slug === name.slice('post-'.length));
		if (!post) return null;
		return {
			eyebrow: `Writing · ${post.readingTime} min read`,
			title: post.seoTitle ?? post.title,
			subtitle: post.tags.map((t) => `#${t}`).join('  '),
			accent: 'aqua',
			image: post.cover
		};
	}
	return null;
}

export const GET: RequestHandler = async ({ params, fetch }) => {
	const card = await cardFor(params.card, fetch);
	if (!card) error(404, 'No such card');
	return new Response(new Uint8Array(await renderCard(card)), {
		headers: { 'Content-Type': 'image/png' }
	});
};
