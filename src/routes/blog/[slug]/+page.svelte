<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '$lib/config';
	import Seo from '$lib/components/site/seo.svelte';
	import PostCard from '$lib/components/post-card.svelte';
	import { formatDay } from '$lib/format';
	import { absoluteUrl, graph, personJsonLd } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let formattedDate = $derived(formatDay(data.post.date));
	const more = $derived([data.prev, data.next].filter((p) => p !== null));

	let postUrl = $derived(absoluteUrl(`/blog/${data.post.slug}`));
	let coverAlt = $derived(data.post.coverAlt ?? data.post.title);

	let body: HTMLDivElement | undefined = $state();

	// Looping clips in a post are motion like any other animation: with reduced motion,
	// stop them and give the visitor controls to play one on purpose.
	$effect(() => {
		void data.post.html;
		if (!body || !matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		for (const video of body.querySelectorAll<HTMLVideoElement>('video[autoplay]')) {
			video.pause();
			video.autoplay = false;
			video.controls = true;
		}
	});
</script>

<Seo
	title={data.post.seoTitle ?? data.post.title}
	fullTitle
	description={data.post.seoDescription ?? data.post.summary}
	path="/blog/{data.post.slug}"
	type="article"
	image={data.post.cover
		? { src: data.post.cover, alt: coverAlt, ...data.post.coverSize }
		: undefined}
	jsonLd={graph(
		{
			'@type': 'BlogPosting',
			headline: data.post.seoTitle ?? data.post.title,
			name: data.post.title,
			description: data.post.summary,
			datePublished: data.post.date,
			url: postUrl,
			mainEntityOfPage: postUrl,
			keywords: data.post.tags.join(', '),
			inLanguage: 'en',
			...(data.post.cover && { image: absoluteUrl(data.post.cover) }),
			author: personJsonLd()
		},
		{
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
				{ '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/blog') },
				{ '@type': 'ListItem', position: 3, name: data.post.title, item: postUrl }
			]
		}
	)}
/>

<article>
	<header class="page-head wrap">
		<a class="back" href={resolve('/blog')}>← All posts</a>
		<span class="tag">
			<time datetime={data.post.date}>{formattedDate}</time> · {data.post.readingTime} min read
			{#each data.post.tags as tag (tag)}<span class="t">#{tag}</span>{/each}
			{#if data.post.draft}<strong> · draft</strong>{/if}
		</span>
		<h1 class="post-title">{data.post.title}</h1>
		<p class="lede">{data.post.summary}</p>
	</header>

	<div class="wrap layout">
		{#if data.post.toc.length > 1}
			<aside class="toc" aria-label="On this page">
				<span class="tag">On this page</span>
				<ol>
					{#each data.post.toc as item (item.id)}
						<li><a href="#{item.id}">{item.text}</a></li>
					{/each}
				</ol>
			</aside>
		{/if}

		<div class="col">
			{#if data.post.cover}
				<img
					src={data.post.cover}
					alt={coverAlt}
					class="cover"
					width={data.post.coverSize?.width}
					height={data.post.coverSize?.height}
					fetchpriority="high"
				/>
			{/if}
			<!-- Rendered from your own markdown at build time. -->
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			<div class="prose" bind:this={body}>{@html data.post.html}</div>
		</div>
	</div>
</article>

{#if more.length}
	<section class="wrap section" aria-labelledby="more-title">
		<h2 id="more-title" class="tag center">Keep reading</h2>
		<div class="grid" style:--min="300px" style:--gap="32px">
			{#each more as post (post.slug)}
				<PostCard {post} />
			{/each}
		</div>
	</section>
{/if}

<style>
	.back {
		font-size: 14px;
		text-decoration: none;
	}
	.t {
		margin-left: 10px;
		color: var(--c-aqua);
	}
	.post-title {
		font-size: clamp(32px, 4.6vw, 64px);
		line-height: 1.05;
	}
	.layout {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 56px;
		padding-top: 24px;
		padding-bottom: 48px;
		max-width: 1200px;
	}
	.toc {
		flex: 1 1 220px;
		max-width: 260px;
		align-self: flex-start;
		position: sticky;
		top: 24px;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.toc ol {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
		font-size: 13px;
	}
	.toc a {
		color: var(--muted);
		text-decoration: none;
	}
	.toc a:hover {
		color: var(--c-orange);
	}
	.col {
		flex: 999 1 560px;
		min-width: 0;
		max-width: 740px;
		display: flex;
		flex-direction: column;
		gap: 32px;
	}
	.cover {
		width: 100%;
		height: auto;
		border: 1.5px solid var(--ink);
		border-radius: 18px;
		box-shadow:
			3px 4px 0 var(--c-aqua),
			3px 4px 0 1.5px var(--ink);
	}
	@media (max-width: 900px) {
		.toc {
			position: static;
			max-width: none;
		}
	}
</style>
