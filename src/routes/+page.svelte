<script lang="ts">
	import { asset, resolve } from '$app/paths';

	import { aboutShort, heroLine, research, site } from '$lib/config';
	import { tilt } from '$lib/actions/tilt';
	import Orbit from '$lib/components/orbit.svelte';
	import PostCard from '$lib/components/post-card.svelte';
	import ProjectCard from '$lib/components/project-card.svelte';
	import Seo from '$lib/components/site/seo.svelte';
	import { graph, personJsonLd, websiteJsonLd } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="{site.name} · {site.role}"
	fullTitle
	description={site.description}
	path="/"
	jsonLd={graph(websiteJsonLd(), personJsonLd())}
/>

<section class="hero wrap">
	<Orbit moons={data.projects.map((p) => ({ title: p.title, slug: p.slug, accent: p.accent }))} />
	<h1>{site.name}</h1>
	<p class="lede">{heroLine}</p>
	<div class="keys">
		<a class="key key--dark" href={resolve('/projects')}>See projects</a>
		<a class="key" href={asset(site.cv)} download>Download CV</a>
	</div>
</section>

<section class="section wrap" aria-labelledby="projects-title">
	<h2 id="projects-title" class="section-title">Projects</h2>
	<div class="grid" style:--min="190px" style:--gap="24px">
		{#each data.projects as project, i (project.slug)}
			<ProjectCard {project} index={i} />
		{/each}
	</div>
	<a class="center" href={resolve('/projects')}>All projects →</a>
</section>

<section class="section wrap" aria-labelledby="research-title">
	<h2 id="research-title" class="section-title">Research</h2>
	<div class="grid" style:--min="360px">
		{#each research as item (item.code)}
			<a class="tile edge-aqua research" href={resolve('/research')} use:tilt>
				<span class="field">{item.field}</span>
				<h3>{item.title}</h3>
				<p>{item.question}</p>
			</a>
		{/each}
	</div>
</section>

<section class="section wrap" aria-labelledby="writing-title">
	<h2 id="writing-title" class="section-title">Writing</h2>
	<div class="grid" style:--min="300px" style:--gap="32px">
		{#each data.posts as post (post.slug)}
			<PostCard {post} />
		{/each}
	</div>
	<a class="center" href={resolve('/blog')}>All posts →</a>
</section>

<section class="section wrap">
	<div class="tile edge-orange about">
		<span class="eyebrow">About</span>
		<p>{aboutShort}</p>
		<a class="key" href={resolve('/resume')}>More about me</a>
	</div>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 24px;
		padding-top: 4px;
		padding-bottom: 72px;
	}
	h1 {
		font-size: clamp(40px, 6.6vw, 96px);
		line-height: 1;
		letter-spacing: -0.05em;
	}
	.hero .lede {
		max-width: 620px;
		font-size: 18px;
	}
	.hero .keys {
		justify-content: center;
	}
	.research {
		gap: 10px;
		padding: 28px;
	}
	.field {
		font-size: 13px;
		color: var(--c-aqua);
	}
	.research h3 {
		font-size: 22px;
		font-weight: 600;
		line-height: 1.3;
		letter-spacing: -0.03em;
	}
	.research p {
		font-size: 14px;
		color: var(--ink-soft);
	}
	.about {
		align-items: center;
		text-align: center;
		gap: 20px;
		padding: 56px 8%;
		border-radius: 28px;
	}
	.about p {
		font-size: clamp(18px, 2vw, 24px);
		line-height: 1.55;
		font-weight: 300;
		max-width: 820px;
	}
</style>
