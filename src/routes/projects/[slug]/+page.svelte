<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '$lib/config';
	import Seo from '$lib/components/site/seo.svelte';
	import { absoluteUrl, graph, personJsonLd } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const p = $derived(data.project);
	const num = $derived(String(data.index + 1).padStart(2, '0'));
</script>

<Seo
	title={p.title}
	description={p.description.slice(0, 160)}
	path="/projects/{p.slug}"
	image={p.cover ? { src: p.cover, alt: p.coverAlt } : undefined}
	jsonLd={graph(
		{
			'@type': 'SoftwareSourceCode',
			name: p.title,
			description: p.description,
			codeRepository: p.url,
			programmingLanguage: p.language ?? undefined,
			url: absoluteUrl(`/projects/${p.slug}`),
			author: personJsonLd()
		},
		{
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
				{ '@type': 'ListItem', position: 2, name: 'Projects', item: absoluteUrl('/projects') },
				{
					'@type': 'ListItem',
					position: 3,
					name: p.title,
					item: absoluteUrl(`/projects/${p.slug}`)
				}
			]
		}
	)}
/>

<header class="page-head wrap">
	<span class="moon-dot big" style:--c="var(--c-{p.accent})" aria-hidden="true"></span>
	<span class="eyebrow">Project {num} · {p.kind}</span>
	<h1>{p.title}</h1>
	<p class="lede">{p.description}</p>
</header>

<section class="wrap section">
	{#if p.cover}
		<img
			class="tile edge-{p.accent} hero-img"
			src={p.cover}
			alt={p.coverAlt}
			width="1200"
			height="675"
			fetchpriority="high"
		/>
	{/if}

	<dl class="tile tile--flat meta">
		{#if p.role}
			<div>
				<dt>Role</dt>
				<dd>{p.role}</dd>
			</div>
		{/if}
		{#if p.year}
			<div>
				<dt>Year</dt>
				<dd>{p.year}</dd>
			</div>
		{/if}
		<div>
			<dt>Stack</dt>
			<dd>{p.highlights.join(' · ')}</dd>
		</div>
		<div>
			<dt>Links</dt>
			<dd class="links">
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- GitHub, not an app route -->
				<a href={p.url} target="_blank" rel="noreferrer">Source ↗</a>
				{#if p.homepage}
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external demo -->
					<a href={p.homepage} target="_blank" rel="noreferrer">Live ↗</a>
				{/if}
				{#if p.post}<a href={resolve('/blog/[slug]', { slug: p.post })}>Write-up →</a>{/if}
			</dd>
		</div>
	</dl>
</section>

{#if p.story.length}
	<section class="story wrap" aria-label="How it works">
		{#each p.story as chapter, i (chapter.heading)}
			<div class="chapter">
				<span class="n">{String(i + 1).padStart(2, '0')}</span>
				<div>
					<h2>{chapter.heading}</h2>
					<p>{chapter.body}</p>
				</div>
			</div>
		{/each}
	</section>
{/if}

<div class="wrap">
	<nav class="pager" aria-label="More projects">
		<a class="key key--small" href={resolve('/projects/[slug]', { slug: data.prev.slug })}
			>← {data.prev.title}</a
		>
		<a class="muted" href={resolve('/projects')}>All projects</a>
		<a class="key key--small" href={resolve('/projects/[slug]', { slug: data.next.slug })}
			>{data.next.title} →</a
		>
	</nav>
</div>

<style>
	.moon-dot.big {
		width: 64px;
		height: 64px;
	}
	.hero-img {
		display: block;
		align-self: center;
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: 72vh;
		background: var(--panel);
		border-radius: 28px;
	}
	.meta {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
		gap: 8px 32px;
		margin: 0;
		padding: 12px 28px 20px;
	}
	.meta div {
		padding-top: 14px;
	}
	dt {
		font-size: 12px;
		color: var(--muted);
	}
	dd {
		margin: 4px 0 0;
		font-size: 15px;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
	}
	.story {
		max-width: 920px;
		padding-block: 24px 64px;
	}
	.chapter {
		display: grid;
		grid-template-columns: 72px minmax(0, 1fr);
		gap: 24px;
		padding: 32px 0;
		border-top: 1px solid var(--line);
	}
	.n {
		font-size: 40px;
		font-weight: 300;
		line-height: 1;
		color: #928374;
	}
	.chapter h2 {
		font-size: 26px;
		font-weight: 600;
		letter-spacing: -0.03em;
		margin-bottom: 12px;
	}
	.chapter p {
		font-size: 17px;
		line-height: 1.75;
		color: var(--ink-soft);
	}
	.pager {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 20px;
		padding-top: 28px;
		border-top: 2px solid var(--ink);
	}
	@media (max-width: 560px) {
		.chapter {
			grid-template-columns: 1fr;
			gap: 8px;
		}
	}
</style>
