/**
 * One-off image pipeline. Run with `npm run images` and commit the output.
 *
 *   static/og.png            1200×630 share card for link previews (og:image)
 *   static/blog-*-800.webp   800px copies of each blog cover, used via srcset
 *
 * Colors are the site's Gruvbox-light palette (see src/routes/app.css), and the
 * card echoes the home page: the planet with its moons, the name and the domain.
 */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';

import { site } from '../src/lib/config.ts';

const c = {
	bg: '#fbf1c7',
	soft: '#f9f5d7',
	line: '#d5c4a1',
	ink: '#3c3836',
	inkDeep: '#1d2021',
	muted: '#665c54',
	planet: '#ebdbb2',
	orange: '#af3a03',
	aqua: '#427b58',
	yellow: '#b57614',
	blue: '#076678',
	tan: '#bdae93'
};

/** Tiny hyperscript so the card reads as a tree instead of nested object literals. */
const h = (type, style, ...children) => ({
	type,
	props: { style: { display: 'flex', ...style }, children: children.flat() }
});

const planetSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 480" width="460" height="368">
<ellipse cx="300" cy="240" rx="250" ry="78" transform="rotate(-10 300 240)" fill="none" stroke="${c.line}" stroke-width="2"/>
<ellipse cx="300" cy="240" rx="190" ry="130" transform="rotate(28 300 240)" fill="none" stroke="${c.line}" stroke-width="2" stroke-dasharray="4 6"/>
<circle cx="300" cy="240" r="88" fill="${c.planet}" stroke="${c.ink}" stroke-width="2"/>
<path d="M214 222 C 260 240, 340 240, 386 222" fill="none" stroke="${c.ink}" stroke-width="1.6"/>
<path d="M222 270 C 270 288, 330 288, 378 270" fill="none" stroke="${c.ink}" stroke-width="1.6"/>
<circle cx="270" cy="200" r="16" fill="${c.soft}" opacity="0.8"/>
<circle cx="470" cy="104" r="14" fill="${c.yellow}" stroke="${c.ink}" stroke-width="2"/>
<circle cx="62" cy="272" r="17" fill="${c.orange}" stroke="${c.ink}" stroke-width="2"/>
<circle cx="528" cy="196" r="13" fill="${c.aqua}" stroke="${c.ink}" stroke-width="2"/>
<circle cx="410" cy="370" r="12" fill="${c.tan}" stroke="${c.ink}" stroke-width="2"/>
<circle cx="190" cy="110" r="11" fill="${c.blue}" stroke="${c.ink}" stroke-width="2"/>
</svg>`;

async function ogCard() {
	const regular = await readFile(
		'node_modules/@fontsource/chivo-mono/files/chivo-mono-latin-400-normal.woff'
	);
	const heavy = await readFile(
		'node_modules/@fontsource/chivo-mono/files/chivo-mono-latin-800-normal.woff'
	);

	const tree = h(
		'div',
		{
			width: '100%',
			height: '100%',
			background: c.bg,
			color: c.ink,
			padding: '56px 64px',
			alignItems: 'center',
			justifyContent: 'space-between',
			fontFamily: 'Chivo Mono'
		},
		h(
			'div',
			{ flexDirection: 'column', gap: 26, maxWidth: 640 },
			h('div', { fontSize: 26, color: c.orange }, `${site.role} · ${site.location}`),
			h(
				'div',
				{
					fontSize: 84,
					fontWeight: 800,
					lineHeight: 1,
					letterSpacing: -4,
					flexDirection: 'column'
				},
				...site.name.split(' ').map((w) => h('div', {}, w))
			),
			h(
				'div',
				{
					alignSelf: 'flex-start',
					background: c.ink,
					color: c.bg,
					borderRadius: 16,
					padding: '12px 24px',
					fontSize: 28,
					boxShadow: `0 7px 0 ${c.inkDeep}`
				},
				new URL(site.url).host
			)
		),
		h('img', { width: 460, height: 368 }, [])
	);
	// satori takes an <img> with a data URL for the planet drawing.
	tree.props.children[1].props.src = `data:image/svg+xml;base64,${Buffer.from(planetSvg).toString('base64')}`;

	const svg = await satori(tree, {
		width: 1200,
		height: 630,
		fonts: [
			{ name: 'Chivo Mono', data: regular, weight: 400, style: 'normal' },
			{ name: 'Chivo Mono', data: heavy, weight: 800, style: 'normal' }
		]
	});
	const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toBuffer();
	await writeFile('static/og.png', png);
	console.log(`static/og.png  ${(png.length / 1024).toFixed(1)} KB`);
}

async function coverVariants() {
	const covers = (await readdir('static')).filter((f) => /^blog-.*(?<!-800)\.webp$/.test(f));
	for (const file of covers) {
		const out = `static/${file.replace(/\.webp$/, '-800.webp')}`;
		const info = await sharp(`static/${file}`)
			.resize({ width: 800 })
			.webp({ quality: 75 })
			.toFile(out);
		console.log(`${out}  ${(info.size / 1024).toFixed(1)} KB`);
	}
}

await ogCard();
await coverVariants();
