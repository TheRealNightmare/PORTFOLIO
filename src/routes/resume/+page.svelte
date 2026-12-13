<script lang="ts">
	import { asset } from '$app/paths';
	import { about, achievements, education, experience, site, skills } from '$lib/config';
	import { tilt } from '$lib/actions/tilt';
	import Seo from '$lib/components/site/seo.svelte';
	import { absoluteUrl, graph, ogCard, personJsonLd } from '$lib/seo';

	const timeline = [
		{ heading: 'Experience', entries: experience },
		{ heading: 'Education', entries: education }
	];
</script>

<Seo
	title="About and CV"
	description="About {site.name}: {site.role.toLowerCase()} at {site.company}, CSE at {education[0]
		.org}. Laravel, React, FastAPI, PyTorch and a chess-playing robot."
	path="/resume"
	image={ogCard('about', `About ${site.name}`)}
	jsonLd={graph({
		'@type': 'ProfilePage',
		url: absoluteUrl('/resume'),
		name: `About · ${site.name}`,
		mainEntity: personJsonLd()
	})}
/>

<header class="page-head wrap">
	<img class="avatar" src={site.avatar} alt="Portrait of {site.name}" width="180" height="180" />
	<h1>About me</h1>
	{#each about as paragraph, i (i)}
		<p class="intro">{paragraph}</p>
	{/each}
	<div class="keys">
		<a class="key key--dark" href={asset(site.cv)} download>Download CV (PDF)</a>
		<a class="key" href="mailto:{site.email}">Email me</a>
	</div>
</header>

{#each timeline as block (block.heading)}
	<section class="wrap section narrow" aria-labelledby="h-{block.heading}">
		<h2 id="h-{block.heading}" class="section-title">{block.heading}</h2>
		{#each block.entries as entry (entry.title + entry.org)}
			<article class="tile entry" use:tilt={2}>
				<span class="tag when">{entry.period}</span>
				<div>
					<h3>{entry.title}</h3>
					<p class="org">{entry.org}</p>
					{#if entry.points.length}
						<ul>
							{#each entry.points as point (point)}<li>{point}</li>{/each}
						</ul>
					{/if}
				</div>
			</article>
		{/each}
	</section>
{/each}

{#if achievements.length}
	<section class="wrap section" aria-labelledby="h-achievements">
		<h2 id="h-achievements" class="section-title">Achievements</h2>
		<div class="grid" style:--min="300px">
			{#each achievements as item (item.title)}
				<div class="tile edge-{item.accent} award" use:tilt>
					<span class="moon-dot" style:--c="var(--c-{item.accent})" aria-hidden="true"></span>
					<h3>{item.title}</h3>
					<p class="tag">{item.detail}</p>
				</div>
			{/each}
		</div>
	</section>
{/if}

<section class="wrap section" aria-labelledby="h-skills">
	<h2 id="h-skills" class="section-title">Skills</h2>
	<div class="grid" style:--min="220px">
		{#each skills as group (group.group)}
			<div class="tile skill" use:tilt>
				<span class="eyebrow">{group.group}</span>
				<p>{group.items.join(' · ')}</p>
			</div>
		{/each}
	</div>
</section>

<style>
	.avatar {
		width: 180px;
		height: 180px;
		border-radius: 50%;
		border: 1.5px solid var(--ink);
		background: var(--panel);
		box-shadow:
			6px 8px 0 var(--c-orange),
			6px 8px 0 1.5px var(--ink);
		margin-bottom: 8px;
	}
	.intro {
		max-width: 780px;
		font-size: clamp(17px, 1.8vw, 20px);
		line-height: 1.7;
		font-weight: 300;
	}
	.page-head .keys {
		justify-content: center;
		margin-top: 8px;
	}
	.narrow {
		max-width: 1000px;
	}
	.entry {
		display: grid;
		grid-template-columns: 170px minmax(0, 1fr);
		gap: 24px;
		padding: 26px 30px;
	}
	.when {
		padding-top: 4px;
	}
	h3 {
		font-size: 20px;
		font-weight: 600;
		letter-spacing: -0.02em;
		line-height: 1.3;
	}
	.org {
		font-size: 14px;
		color: var(--muted);
		margin-top: 4px;
	}
	ul {
		margin: 12px 0 0;
		padding-left: 1.1em;
		font-size: 14px;
		line-height: 1.65;
		color: var(--ink-soft);
	}
	li + li {
		margin-top: 6px;
	}
	.award {
		gap: 10px;
		padding: 24px;
	}
	.skill {
		gap: 8px;
		padding: 22px;
	}
	.skill p {
		font-size: 15px;
		line-height: 1.7;
	}
	@media (max-width: 620px) {
		.entry {
			grid-template-columns: 1fr;
			gap: 6px;
		}
	}
</style>
