import { error } from '@sveltejs/kit';
import { projectOverrides } from '$lib/config';
import { loadProjects } from '$lib/projects.server';
import type { EntryGenerator, PageServerLoad } from './$types';

// Tells adapter-static which project pages to prerender.
export const entries: EntryGenerator = () =>
	Object.values(projectOverrides).map((o) => ({ slug: o.slug }));

export const load: PageServerLoad = async ({ fetch, params }) => {
	const { projects } = await loadProjects(fetch);
	const index = projects.findIndex((p) => p.slug === params.slug);
	if (index < 0) error(404, `No project named "${params.slug}"`);

	return {
		project: projects[index],
		index,
		prev: projects[(index - 1 + projects.length) % projects.length],
		next: projects[(index + 1) % projects.length]
	};
};
