<script lang="ts">
	// Self-hosted fonts: no request to a font CDN.
	import '@fontsource/chivo-mono/300.css';
	import '@fontsource/chivo-mono/400.css';
	import '@fontsource/chivo-mono/600.css';
	import '@fontsource/chivo-mono/800.css';
	import './app.css';
	// The weights the first screen needs, preloaded alongside the stylesheet.
	import chivo400 from '@fontsource/chivo-mono/files/chivo-mono-latin-400-normal.woff2?url';
	import chivo800 from '@fontsource/chivo-mono/files/chivo-mono-latin-800-normal.woff2?url';

	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';

	import favicon from '$lib/assets/favicon.svg';
	import { nav, site, socials } from '$lib/config';

	let { children } = $props();

	// Name in the middle of the nav, like the design: two links, the name, two links.
	const left = nav.slice(0, 2);
	const right = nav.slice(2);

	function isActive(href: string): boolean {
		return page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);
	}
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" sizes="32x32" />
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="theme-color" content="#fbf1c7" />
	{#each [chivo400, chivo800] as font (font)}
		<link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
	{/each}
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header">
	<nav aria-label="Main">
		{#each left as item (item.href)}
			<a
				href={resolve(item.href as '/')}
				class:active={isActive(item.href)}
				aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</a
			>
		{/each}
		<a href={resolve('/')} class="brand" aria-label="{site.name}, home"
			>{site.shortName.toLowerCase()}<span>_</span></a
		>
		{#each right as item (item.href)}
			<a
				href={resolve(item.href as '/')}
				class:active={isActive(item.href)}
				aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</a
			>
		{/each}
	</nav>
</header>

<main id="main">
	{@render children?.()}
</main>

<footer class="site-footer">
	<span class="muted">Say hello</span>
	<a class="email" href="mailto:{site.email}">{site.email}</a>
	<div class="keys">
		{#each socials as link (link.href)}
			<!-- External profile links, not app routes. -->
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a class="key key--small" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
		{/each}
		<a class="key key--small key--dark" href={asset(site.cv)} download>Download CV</a>
	</div>
	<span class="fine">© {new Date().getFullYear()} {site.name} · {site.location}</span>
</footer>

<style>
	.site-header nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: 8px clamp(16px, 3vw, 40px);
		padding: 28px 16px 12px;
		font-size: 14px;
	}
	.site-header a {
		text-decoration: none;
		padding: 8px 2px;
	}
	.site-header a.active {
		color: var(--c-orange);
		text-decoration: underline;
		text-underline-offset: 8px;
		text-decoration-thickness: 2px;
	}
	.brand {
		font-weight: 800;
		font-size: 16px;
	}
	.brand span {
		color: var(--c-orange);
	}

	.site-footer {
		margin-top: 48px;
		padding: 80px var(--gutter) 40px;
		border-top: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 28px;
		text-align: center;
	}
	.email {
		font-size: clamp(20px, 3.6vw, 48px);
		font-weight: 800;
		letter-spacing: -0.04em;
		text-decoration: none;
		overflow-wrap: anywhere;
	}
	.site-footer .keys {
		justify-content: center;
	}
	.fine {
		font-size: 12px;
		color: var(--muted);
	}
</style>
