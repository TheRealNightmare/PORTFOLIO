<script lang="ts">
	import { site } from '$lib/config';
	import ProjectCard from '$lib/components/project-card.svelte';
	import Seo from '$lib/components/site/seo.svelte';
	import { absoluteUrl, graph, ogCard } from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const kinds = $derived(['all', ...new Set(data.projects.map((p) => p.kind))]);
	let filter = $state('all');
	const shown = $derived(
		filter === 'all' ? data.projects : data.projects.filter((p) => p.kind === filter)
	);
</script>

<Seo
	title="Projects"
	description="Things {site.name} has built: a chess-playing robot, an OSINT graph tool, a Bengali-English sentiment model, a ray tracer in C and more."
	path="/projects"
	image={ogCard('projects', `Projects by ${site.name}`)}
	jsonLd={graph({
		'@type': 'CollectionPage',
		url: absoluteUrl('/projects'),
		name: `Projects · ${site.name}`,
		hasPart: data.projects.map((p) => ({
			'@type': 'SoftwareSourceCode',
			name: p.title,
			description: p.description,
			codeRepository: p.url,
			url: absoluteUrl(`/projects/${p.slug}`)
		}))
	})}
/>

<header class="page-head wrap">
	<span class="eyebrow">Work</span>
	<h1>Projects</h1>
	<p class="lede">
		Hardware, machine learning, web, graphics and security. The big five are the moons on the home
		page.
	</p>
</header>

<section class="wrap section" aria-label="Project list">
	<div class="keys chips" role="group" aria-label="Filter by kind">
		{#each kinds as kind (kind)}
			<button
				type="button"
				class="key key--small"
				class:key--dark={filter === kind}
				aria-pressed={filter === kind}
				onclick={() => (filter = kind)}>{kind === 'all' ? 'All' : kind}</button
			>
		{/each}
	</div>
	<div class="grid" style:--min="340px" style:--gap="32px">
		{#each shown as project (project.slug)}
			<ProjectCard {project} index={data.projects.indexOf(project)} withCover headingLevel={2} />
		{/each}
	</div>
	{#if data.stale}
		<p class="tag center">Showing a saved snapshot of GitHub data.</p>
	{/if}
</section>

<style>
	.chips {
		justify-content: center;
		text-transform: capitalize;
	}
	.chips .key[aria-pressed='true'] {
		transform: translateY(3px);
	}
</style>
