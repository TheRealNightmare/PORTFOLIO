<script lang="ts">
	import { resolve } from '$app/paths';
	import { tilt } from '$lib/actions/tilt';
	import type { Project } from '$lib/projects.server';

	let {
		project,
		index,
		withCover = false,
		headingLevel = 3
	}: { project: Project; index: number; withCover?: boolean; headingLevel?: 2 | 3 } = $props();

	const num = $derived(String(index + 1).padStart(2, '0'));
</script>

<a
	class="tile tile--strong edge-{project.accent} card"
	href={resolve('/projects/[slug]', { slug: project.slug })}
	use:tilt
>
	{#if withCover}
		{#if project.cover}
			<img class="frame cover" src={project.cover} alt="" loading="lazy" width="800" height="500" />
		{:else}
			<div class="frame cover art" aria-hidden="true">
				<span class="moon-dot big" style:--c="var(--c-{project.accent})"></span>
			</div>
		{/if}
	{/if}
	<div class="top">
		<span class="eyebrow">{num} · {project.kind}</span>
		<span class="moon-dot" style:--c="var(--c-{project.accent})" aria-hidden="true"></span>
	</div>
	<svelte:element this={`h${headingLevel}`} class="title">{project.title}</svelte:element>
	<p class="desc">{project.description}</p>
	<span class="tag">{project.highlights.slice(0, 3).join(' · ')}</span>
</a>

<style>
	.card {
		gap: 12px;
		padding: 22px 20px;
		min-height: 270px;
	}
	.cover {
		aspect-ratio: 16 / 10;
		margin-bottom: 4px;
	}
	.art {
		display: grid;
		place-items: center;
		background:
			radial-gradient(
				circle at 50% 50%,
				transparent 0 28%,
				var(--line) 28.5% 29%,
				transparent 29.5%
			),
			var(--panel);
	}
	.moon-dot.big {
		width: 56px;
		height: 56px;
	}
	.top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.title {
		font-size: 24px;
		font-weight: 600;
		letter-spacing: -0.03em;
	}
	.desc {
		flex-grow: 1;
		font-size: 14px;
		line-height: 1.6;
		color: var(--ink-soft);
	}
</style>
