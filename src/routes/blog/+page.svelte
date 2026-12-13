<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '$lib/config';
	import Seo from '$lib/components/site/seo.svelte';
	import { formatMonth } from '$lib/format';
	import { absoluteUrl, graph, ogCard, personJsonLd } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let activeTag: string | null = $state(null);
	const shown = $derived(
		activeTag ? data.posts.filter((p) => p.tags.includes(activeTag!)) : data.posts
	);
</script>

<Seo
	title="Blog"
	description="Writing by {site.name} on web development, DevOps and machine learning, from CI/CD pipelines to sentiment models, rebuilt until they make sense."
	path="/blog"
	image={ogCard('blog', `Writing by ${site.name}`)}
	jsonLd={graph({
		'@type': 'Blog',
		name: `Blog · ${site.name}`,
		url: absoluteUrl('/blog'),
		author: personJsonLd(),
		blogPost: data.posts.map((post) => ({
			'@type': 'BlogPosting',
			headline: post.title,
			url: absoluteUrl(`/blog/${post.slug}`),
			datePublished: post.date,
			description: post.summary
		}))
	})}
/>

<header class="page-head wrap">
	<span class="eyebrow" style:color="var(--c-aqua)">Writing</span>
	<h1>Notes from the build</h1>
	<p class="lede">Long write-ups on what I built, what broke and how I fixed it.</p>
</header>

<section class="wrap section posts" aria-label="Posts">
	{#if data.tags.length}
		<div class="keys tags" role="group" aria-label="Filter by tag">
			<button
				type="button"
				class="key key--small"
				class:key--dark={!activeTag}
				aria-pressed={!activeTag}
				onclick={() => (activeTag = null)}>All</button
			>
			{#each data.tags as tag (tag)}
				<button
					type="button"
					class="key key--small"
					class:key--dark={activeTag === tag}
					aria-pressed={activeTag === tag}
					onclick={() => (activeTag = activeTag === tag ? null : tag)}>#{tag}</button
				>
			{/each}
		</div>
	{/if}

	<ol class="list">
		{#each shown as post (post.slug)}
			<li>
				<a
					class="tile tile--flat edge-aqua row"
					href={resolve('/blog/[slug]', { slug: post.slug })}
				>
					<time class="tag" datetime={post.date}>{formatMonth(post.date)}</time>
					<div class="body">
						<h2>{post.title}</h2>
						<p>{post.summary}</p>
						{#if post.tags.length}
							<span class="tags-line">{post.tags.map((t) => `#${t}`).join('  ')}</span>
						{/if}
					</div>
					<span class="tag mins">{post.readingTime} min read</span>
				</a>
			</li>
		{/each}
	</ol>
</section>

<style>
	.posts {
		max-width: 1080px;
	}
	.tags {
		justify-content: center;
		gap: 12px;
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.row {
		display: grid;
		grid-template-columns: 100px minmax(0, 1fr) 110px;
		gap: 28px;
		align-items: baseline;
		padding: 28px 32px;
		border-radius: 18px;
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	h2 {
		font-size: clamp(20px, 2.2vw, 26px);
		font-weight: 600;
		line-height: 1.3;
		letter-spacing: -0.02em;
	}
	.body p {
		font-size: 15px;
		color: var(--ink-soft);
	}
	.tags-line {
		font-size: 13px;
		color: var(--c-aqua);
	}
	.mins {
		text-align: right;
	}
	@media (max-width: 720px) {
		.row {
			grid-template-columns: 1fr;
			gap: 8px;
			padding: 22px;
		}
		.mins {
			text-align: left;
		}
	}
</style>
