<script lang="ts">
	import { currentResearch, research, site } from '$lib/config';
	import { tilt } from '$lib/actions/tilt';
	import { ogCard } from '$lib/seo';
	import Seo from '$lib/components/site/seo.svelte';
</script>

<Seo
	title="Research"
	description="Experiments by {site.name}: sentiment analysis for code-mixed Bengali-English text and an autograd engine rebuilt by hand."
	path="/research"
	image={ogCard('research', `Research by ${site.name}`)}
/>

<header class="page-head wrap">
	<span class="eyebrow">Research</span>
	<h1>Things I wanted to understand</h1>
	<p class="lede">
		Smaller experiments where the goal was to learn how something works, not to ship it.
	</p>
	<p class="now">
		<span class="moon-dot" aria-hidden="true"></span>
		Currently researching {currentResearch.join(' and ')}.
	</p>
</header>

<section class="wrap section">
	<div class="grid" style:--min="440px" style:--gap="32px">
		{#each research as item (item.code)}
			<article class="tile edge-aqua survey" use:tilt={2}>
				<span class="field">{item.code} · {item.field}</span>
				<h2>{item.title}</h2>
				<dl>
					<div>
						<dt>Question</dt>
						<dd>{item.question}</dd>
					</div>
					<div>
						<dt>Approach</dt>
						<dd>{item.approach}</dd>
					</div>
					<div>
						<dt>Status</dt>
						<dd>{item.status}</dd>
					</div>
					<div>
						<dt>Links</dt>
						<dd class="links">
							{#each item.links as link (link.href)}
								<!-- eslint-disable svelte/no-navigation-without-resolve -- GitHub links and a post path from config -->
								<a
									href={link.href}
									target={link.href.startsWith('http') ? '_blank' : undefined}
									rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
									>{link.label} {link.href.startsWith('http') ? '↗' : '→'}</a
								>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
							{/each}
						</dd>
					</div>
				</dl>
			</article>
		{/each}
	</div>
</section>

<style>
	.now {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		margin-top: 18px;
		color: var(--c-orange);
		font-size: 0.95rem;
	}
	.now .moon-dot {
		--c: var(--c-orange);
		width: 12px;
		height: 12px;
	}
	.survey {
		gap: 14px;
		padding: 36px;
		border-radius: 24px;
	}
	.field {
		font-size: 13px;
		color: var(--c-aqua);
	}
	h2 {
		font-size: 28px;
		font-weight: 600;
		line-height: 1.25;
		letter-spacing: -0.03em;
	}
	dl {
		margin: 0;
	}
	dl div {
		display: grid;
		grid-template-columns: 110px minmax(0, 1fr);
		gap: 20px;
		padding: 16px 0;
		border-top: 1px solid var(--line);
	}
	dt {
		font-size: 12px;
		color: var(--muted);
		padding-top: 3px;
	}
	dd {
		margin: 0;
		font-size: 15px;
		line-height: 1.6;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
	}
	@media (max-width: 520px) {
		dl div {
			grid-template-columns: 1fr;
			gap: 4px;
		}
	}
</style>
