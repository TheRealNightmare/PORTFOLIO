<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	import type { Accent } from '$lib/config';
	import { accentHex } from '$lib/palette';

	type Moon = { title: string; slug: string; accent: Accent };

	let { moons }: { moons: Moon[] } = $props();

	/**
	 * Where each moon sits in the still drawing (the SVG shown before WebGL loads, and
	 * instead of it with reduced motion, Save-Data or no WebGL). Same layout as the design.
	 */
	const stillSpots = [
		{ x: 470, y: 104, r: 13 },
		{ x: 62, y: 272, r: 16 },
		{ x: 528, y: 196, r: 12 },
		{ x: 410, y: 370, r: 11 },
		{ x: 190, y: 110, r: 10 }
	];

	let root: HTMLDivElement;
	let canvas: HTMLCanvasElement;
	let labels: HTMLAnchorElement[] = $state([]);
	let live = $state(false);
	let hovered = $state(-1);

	function href(slug: string) {
		return resolve('/projects/[slug]', { slug });
	}

	onMount(() => {
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
			?.saveData;
		if (calm || saveData || !hasWebGL()) return;

		let stop: (() => void) | undefined;
		let cancelled = false;
		const start = () =>
			import('$lib/orbit-scene').then(({ startScene }) => {
				if (cancelled) return;
				stop = startScene({
					canvas,
					root,
					moons,
					label: (i) => labels[i],
					hovered: () => hovered,
					setHovered: (i) => (hovered = i),
					open: (i) => goto(href(moons[i].slug))
				});
				live = true;
			});
		// Load the 3D only once the page is idle, so it never delays the first paint.
		const idle = window.requestIdleCallback
			? window.requestIdleCallback(start, { timeout: 2000 })
			: window.setTimeout(start, 400);

		return () => {
			cancelled = true;
			if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
			else clearTimeout(idle as number);
			stop?.();
		};
	});

	function hasWebGL(): boolean {
		try {
			const c = document.createElement('canvas');
			return !!(c.getContext('webgl2') || c.getContext('webgl'));
		} catch {
			return false;
		}
	}
</script>

<div class="orbit" class:live bind:this={root}>
	<span class="shadow" aria-hidden="true"></span>

	<!-- The still drawing: prerendered, and kept with reduced motion or without WebGL. -->
	<svg
		class="still"
		viewBox="0 0 600 480"
		role="img"
		aria-label="A planet with my projects as moons"
	>
		<ellipse
			cx="300"
			cy="240"
			rx="250"
			ry="78"
			transform="rotate(-10 300 240)"
			fill="none"
			stroke="#d5c4a1"
			stroke-width="1.5"
		/>
		<ellipse
			cx="300"
			cy="240"
			rx="190"
			ry="130"
			transform="rotate(28 300 240)"
			fill="none"
			stroke="#d5c4a1"
			stroke-width="1.5"
			stroke-dasharray="4 6"
		/>
		<circle cx="300" cy="240" r="88" fill="#ebdbb2" stroke="#3c3836" stroke-width="1.5" />
		<path
			d="M214 222 C 260 240, 340 240, 386 222"
			fill="none"
			stroke="#3c3836"
			stroke-width="1.2"
		/>
		<path
			d="M222 270 C 270 288, 330 288, 378 270"
			fill="none"
			stroke="#3c3836"
			stroke-width="1.2"
		/>
		<circle cx="270" cy="200" r="16" fill="#f9f5d7" opacity="0.8" />
		{#each moons.slice(0, stillSpots.length) as moon, i (moon.slug)}
			{@const s = stillSpots[i]}
			<a href={href(moon.slug)}>
				<circle
					cx={s.x}
					cy={s.y}
					r={s.r}
					fill={accentHex[moon.accent]}
					stroke="#3c3836"
					stroke-width="1.5"
				/>
				<text x={s.x} y={s.y - s.r - 8} text-anchor="middle" class="still-label">{moon.title}</text>
			</a>
		{/each}
	</svg>

	<canvas bind:this={canvas} aria-hidden="true"></canvas>

	{#if live}
		<ul class="labels" aria-label="Projects in orbit">
			{#each moons as moon, i (moon.slug)}
				<li>
					<a
						bind:this={labels[i]}
						href={href(moon.slug)}
						class:hot={hovered === i}
						onpointerenter={() => (hovered = i)}
						onpointerleave={() => (hovered = -1)}
						onfocus={() => (hovered = i)}
						onblur={() => (hovered = -1)}>{moon.title}</a
					>
				</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.orbit {
		position: relative;
		width: 100%;
		max-width: 760px;
		aspect-ratio: 16 / 11;
		margin: 0 auto;
	}
	.still,
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	canvas {
		opacity: 0;
		transition: opacity 600ms ease;
		touch-action: pan-y;
		cursor: grab;
	}
	.live canvas {
		opacity: 1;
	}
	.live .still {
		opacity: 0;
		pointer-events: none;
	}
	.still {
		transition: opacity 600ms ease;
	}
	.still-label {
		font-family: var(--font);
		font-size: 13px;
		fill: var(--muted);
	}
	.still a:hover .still-label,
	.still a:focus .still-label {
		fill: var(--c-orange);
	}
	.shadow {
		position: absolute;
		left: 50%;
		bottom: 2%;
		width: 46%;
		height: 5%;
		transform: translateX(-50%);
		border-radius: 50%;
		background: rgba(60, 56, 54, 0.1);
		filter: blur(2px);
	}
	.labels {
		position: absolute;
		inset: 0;
		margin: 0;
		padding: 0;
		list-style: none;
		pointer-events: none;
	}
	.labels a {
		position: absolute;
		left: 0;
		top: 0;
		pointer-events: auto;
		font-size: 13px;
		color: var(--ink-soft);
		text-decoration: none;
		white-space: nowrap;
		padding: 3px 8px;
		border-radius: 8px;
		background: rgba(251, 241, 199, 0.85);
		will-change: transform;
	}
	.labels a.hot,
	.labels a:hover,
	.labels a:focus-visible {
		color: var(--c-orange);
		text-decoration: underline;
	}
	@media (prefers-reduced-motion: reduce) {
		.still,
		canvas {
			transition: none;
		}
	}
</style>
