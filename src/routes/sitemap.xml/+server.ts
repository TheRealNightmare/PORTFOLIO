import { listPosts } from '$lib/blog';
import { nav, projectOverrides, site } from '$lib/config';
import type { RequestHandler } from './$types';

export const prerender = true;

/** Every indexable page: home, the nav targets, each project and each published post. */
export const GET: RequestHandler = () => {
	const posts = listPosts();
	const newest = posts[0]?.date;

	const urls = [
		{ loc: `${site.url}/`, lastmod: undefined as string | undefined },
		...nav.map((item) => ({
			loc: `${site.url}${item.href}`,
			lastmod: item.href === '/blog' ? newest : undefined
		})),
		...Object.values(projectOverrides).map((o) => ({
			loc: `${site.url}/projects/${o.slug}`,
			lastmod: undefined
		})),
		...posts.map((post) => ({ loc: `${site.url}/blog/${post.slug}`, lastmod: post.date }))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		(u) => `	<url>
		<loc>${u.loc}</loc>${u.lastmod ? `\n\t\t<lastmod>${u.lastmod}</lastmod>` : ''}
	</url>`
	)
	.join('\n')}
</urlset>
`;

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
