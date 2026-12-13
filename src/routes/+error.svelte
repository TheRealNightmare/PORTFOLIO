<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} · Nothing here</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="wrap lost">
	<svg viewBox="0 0 600 400" role="img" aria-label="A planet with an empty orbit">
		<ellipse
			cx="300"
			cy="200"
			rx="250"
			ry="78"
			transform="rotate(-10 300 200)"
			fill="none"
			stroke="#d5c4a1"
			stroke-width="1.5"
			stroke-dasharray="4 6"
		/>
		<circle cx="300" cy="200" r="88" fill="#ebdbb2" stroke="#3c3836" stroke-width="1.5" />
		<circle cx="270" cy="160" r="16" fill="#f9f5d7" opacity="0.8" />
		<text x="300" y="214" text-anchor="middle" class="code">{page.status}</text>
		<circle
			cx="560"
			cy="60"
			r="10"
			fill="none"
			stroke="#af3a03"
			stroke-width="1.5"
			stroke-dasharray="3 3"
		/>
	</svg>
	<h1>{notFound ? "This moon doesn't exist." : 'Something broke in orbit.'}</h1>
	<p class="lede">
		{notFound
			? 'The page drifted out of orbit, or never had one.'
			: (page.error?.message ?? 'Well, that was unexpected.')}
	</p>
	<div class="keys">
		<a class="key key--dark" href={resolve('/')}>Back to home</a>
		<a class="key" href={resolve('/projects')}>See projects</a>
	</div>
</section>

<style>
	.lost {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 22px;
		padding-top: 40px;
		padding-bottom: 80px;
	}
	svg {
		width: 100%;
		max-width: 520px;
		height: auto;
	}
	.code {
		font-family: var(--font);
		font-size: 44px;
		font-weight: 800;
		fill: var(--ink);
	}
	h1 {
		font-size: clamp(30px, 4.6vw, 64px);
	}
	.keys {
		justify-content: center;
	}
</style>
