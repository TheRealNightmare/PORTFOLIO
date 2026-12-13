/**
 * Link-preview cards (og:image), one per page, rendered at build time by
 * src/routes/og/[card].png. Same palette and type as the site: Gruvbox light,
 * Chivo Mono, a tilted tile with a coloured edge on the right.
 */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site, type Accent } from '$lib/config';
import { accentHex, bg, ink, inkDeep, line, muted, paper, planet } from '$lib/palette';

export type Card = {
	eyebrow: string;
	title: string;
	subtitle?: string;
	accent: Accent;
	/** Path under `static/`, shown in the tile on the right. Without one, a moon is drawn. */
	image?: string;
};

type Node = { type: string; props: Record<string, unknown> };

const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
	type,
	props: { style: { display: 'flex', ...style }, children }
});

let fonts:
	Promise<{ name: string; data: Buffer; weight: 400 | 800; style: 'normal' }[]> | undefined;

function loadFonts() {
	const file = (w: number) =>
		readFile(
			join('node_modules/@fontsource/chivo-mono/files', `chivo-mono-latin-${w}-normal.woff`)
		);
	return (fonts ??= Promise.all([file(400), file(800)]).then(([regular, heavy]) => [
		{ name: 'Chivo Mono', data: regular, weight: 400, style: 'normal' },
		{ name: 'Chivo Mono', data: heavy, weight: 800, style: 'normal' }
	]));
}

/** satori can't read webp, so images go through sharp first. Returns null if it can't load. */
async function imageDataUrl(path: string): Promise<string | null> {
	try {
		const input = /^https?:/.test(path)
			? Buffer.from(await (await fetch(path)).arrayBuffer())
			: join('static', path);
		const png = await sharp(input)
			.resize({ width: 470, height: 400, fit: 'cover', position: 'attention' })
			.png()
			.toBuffer();
		return `data:image/png;base64,${png.toString('base64')}`;
	} catch (err) {
		console.warn(`[og] couldn't load ${path} (${err}); drawing a moon instead`);
		return null;
	}
}

function moonDataUrl(color: string) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 400" width="470" height="400">
<defs><radialGradient id="g" cx="34%" cy="30%" r="80%"><stop offset="0" stop-color="${paper}"/><stop offset="0.45" stop-color="${color}"/><stop offset="1.2" stop-color="${ink}"/></radialGradient></defs>
<rect width="470" height="400" fill="${paper}"/>
<ellipse cx="235" cy="205" rx="200" ry="56" transform="rotate(-12 235 205)" fill="none" stroke="${line}" stroke-width="3"/>
<circle cx="235" cy="200" r="96" fill="url(#g)" stroke="${ink}" stroke-width="3"/>
<circle cx="88" cy="96" r="10" fill="${planet}" stroke="${ink}" stroke-width="2.5"/>
<circle cx="392" cy="318" r="14" fill="${planet}" stroke="${ink}" stroke-width="2.5"/>
</svg>`;
	return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export async function renderCard(card: Card): Promise<Buffer> {
	const edge = accentHex[card.accent];
	const title = clip(card.title, 90);
	const titleSize = title.length > 60 ? 44 : title.length > 40 ? 52 : title.length > 26 ? 62 : 76;

	const img: Node = {
		type: 'img',
		props: {
			src: (card.image && (await imageDataUrl(card.image))) || moonDataUrl(edge),
			width: 470,
			height: 400,
			style: { objectFit: 'cover', borderRadius: 20 }
		}
	};

	const tree = h(
		'div',
		{
			width: '100%',
			height: '100%',
			background: bg,
			color: ink,
			padding: '60px 64px',
			alignItems: 'center',
			justifyContent: 'space-between',
			gap: 48,
			fontFamily: 'Chivo Mono'
		},
		h(
			'div',
			{ flexDirection: 'column', justifyContent: 'space-between', height: '100%', flex: 1 },
			h(
				'div',
				{ flexDirection: 'column', gap: 22 },
				h('div', { fontSize: 26, color: edge }, card.eyebrow),
				h(
					'div',
					{ fontSize: titleSize, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 },
					title
				),
				...(card.subtitle
					? [h('div', { fontSize: 24, lineHeight: 1.45, color: muted }, clip(card.subtitle, 120))]
					: [])
			),
			h(
				'div',
				{ alignItems: 'center', gap: 16, fontSize: 24 },
				h(
					'div',
					{
						background: ink,
						color: bg,
						borderRadius: 12,
						padding: '8px 18px',
						boxShadow: `0 5px 0 ${inkDeep}`
					},
					'nahid_'
				),
				h('div', { color: muted }, new URL(site.url).host)
			)
		),
		h(
			'div',
			{
				border: `3px solid ${ink}`,
				borderRadius: 24,
				background: paper,
				boxShadow: `12px 14px 0 ${edge}`,
				transform: 'rotate(2.5deg)',
				overflow: 'hidden'
			},
			img
		)
	);

	const svg = await satori(tree as Parameters<typeof satori>[0], {
		width: 1200,
		height: 630,
		fonts: await loadFonts()
	});
	return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
