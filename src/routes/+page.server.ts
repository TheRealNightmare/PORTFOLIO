import { dev } from '$app/environment';
import { listPosts } from '$lib/blog';
import { loadProjects } from '$lib/projects.server';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const { projects } = await loadProjects(fetch);
	return {
		// The moons in the orbit are also the projects shown on the home page.
		projects: projects.filter((p) => p.moon),
		posts: listPosts(dev).slice(0, 3)
	};
};
