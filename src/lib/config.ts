/**
 * Single source of truth for every piece of personal content on the site.
 * Edit this file — not the components — to change what the portfolio says.
 */

/**
 * Accent colours. Each maps to a Gruvbox-light custom property in `app.css`
 * (`--c-orange`, `--c-aqua`, …). Components only ever take one of these names.
 */
export type Accent = 'orange' | 'aqua' | 'yellow' | 'blue' | 'green' | 'red' | 'purple' | 'tan';

export const site = {
	name: 'Mirazul Islam Nahid',
	shortName: 'Nahid',
	handle: 'TheRealNightmare',
	role: 'Software Engineer',
	location: 'Dhaka, Bangladesh',
	company: 'Moner Bondhu',
	companyUrl: 'https://github.com/Moner-Bondhu',
	avatar: 'https://avatars.githubusercontent.com/u/84902415?v=4',
	email: 'mirazulislam071004@gmail.com',
	/** The résumé PDF, under `static/`. */
	cv: '/Mirazul_Islam_CV.pdf' as const,
	/** Production origin, no trailing slash. Canonical URLs, OG tags and the sitemap build on it. */
	url: 'https://mirazulislamnahid.com',
	/** Default share image, under `static/`. Regenerate with `npm run images`. */
	ogImage: '/og.png',
	twitter: '@nightMARE496',
	/** Meta description for the home page. Keep it under 160 characters. */
	description:
		'Mirazul Islam Nahid is a software engineer in Dhaka building full-stack web apps, machine learning and hardware projects like a chess-playing robot.'
};

/** The line under the name in the hero. */
export const heroLine =
	'Software engineer. Every moon up there is something I built. Click one, or scroll.';

/** The paragraph in the About strip on the home page. */
export const aboutShort = `I split my time between full-stack web and Python, and I learn by rebuilding things by hand. Right now I'm a Software Developer at ${site.company} and a teaching assistant at UIU.`;

/** Paragraphs on the About / résumé page. */
export const about = [
	`I'm a software engineer in ${site.location} with four years of web development behind me. Most of what I know came from building the thing badly first, then figuring out why it was bad. That's still the method.`,
	`My work splits between full-stack web (Laravel, Vue, React, SvelteKit) and Python. When something feels like magic I rebuild it by hand until it doesn't, which is how I ended up writing an autograd engine, training a sentiment model for Bengali-English text and building a chessboard that plays back.`
];

export type SocialLink = { label: string; href: string };

export const socials: SocialLink[] = [
	{ label: 'GitHub', href: 'https://github.com/TheRealNightmare' },
	{ label: 'LinkedIn', href: 'https://linkedin.com/in/mirazulislamnahid' },
	{ label: 'X', href: 'https://x.com/nightMARE496' }
];

export const skills: { group: string; items: string[] }[] = [
	{
		group: 'Languages',
		items: ['Python', 'TypeScript', 'JavaScript', 'PHP', 'SQL', 'C', 'C++', 'Java']
	},
	{
		group: 'Backend & data',
		items: ['Laravel', 'FastAPI', 'Celery', 'MySQL', 'PostgreSQL', 'Neo4j', 'Redis']
	},
	{
		group: 'Frontend',
		items: ['React', 'Vue 3', 'SvelteKit', 'Next.js', 'Tailwind CSS', 'three.js']
	},
	{
		group: 'ML & vision',
		items: ['PyTorch', 'Transformers', 'YOLOv8', 'OpenCV', 'scikit-learn', 'Raspberry Pi']
	},
	{ group: 'DevOps', items: ['Docker', 'GitHub Actions', 'Linux', 'AWS', 'Cloudflare', 'Hetzner'] }
];

export type TimelineEntry = {
	title: string;
	org: string;
	period: string;
	points: string[];
};

export const experience: TimelineEntry[] = [
	{
		title: 'Software Developer',
		org: 'Moner Bondhu',
		period: 'Jun 2025 – now',
		points: [
			'Build and maintain full-stack products, from client-facing apps to internal operations portals.',
			'REST APIs in Laravel with MySQL modelling and query tuning; Vue 3 and React frontends.',
			'Own deployment: Dockerised environments, Linux servers and a GitHub Actions pipeline that replaced manual deploys.'
		]
	},
	{
		title: 'Undergraduate Teaching Assistant',
		org: 'Department of CSE, United International University',
		period: 'Nov 2026 – now',
		points: [
			'Run lab and doubt-clearing sessions, helping students with programming exercises and debugging.'
		]
	},
	{
		title: 'Web Developer',
		org: 'Rokirovka',
		period: '2021 – 2024',
		points: [
			'Built client web apps end to end: responsive UIs, authentication, CMS and third-party integrations.',
			'Worked directly with stakeholders to scope features and ship releases on schedule.'
		]
	}
];

export const education: TimelineEntry[] = [
	{
		title: 'BSc in Computer Science & Engineering',
		org: 'United International University',
		period: '2023 – 2028 (expected)',
		points: ['CGPA 3.96 / 4.00.']
	},
	{
		title: 'Higher Secondary Certificate (Science)',
		org: 'Dhaka City College',
		period: '2020 – 2022',
		points: ['GPA 5.00 / 5.00.']
	}
];

export const achievements: { title: string; detail: string; accent: Accent }[] = [
	{
		title: '1st Runner-up, UIU Project Show',
		detail: 'Summer 2026 · Microprocessors and Microcontrollers, for PlayerKoi',
		accent: 'orange'
	},
	{
		title: 'Merit tuition waivers, UIU',
		detail: '100% in trimesters 3 to 5, 50% in every other trimester (ongoing)',
		accent: 'aqua'
	}
];

export type ResearchEntry = {
	code: string;
	field: string;
	title: string;
	question: string;
	approach: string;
	status: string;
	links: { label: string; href: string }[];
};

export const research: ResearchEntry[] = [
	{
		code: 'R1',
		field: 'NLP',
		title: 'Sentiment in code-mixed Bengali-English text',
		question:
			'Can a multilingual transformer read posts that switch between Bangla and English mid-sentence?',
		approach:
			'Fine-tuned xlm-roberta-base on a balanced 100k-sample code-mixed dataset, then put it to work scoring a real feed inside ScrollSense.',
		status: 'Shipped in ScrollSense',
		links: [
			{ label: 'Code', href: 'https://github.com/TheRealNightmare/ScrollSense' },
			{ label: 'Write-up', href: '/blog/scrollsense-reading-your-feeds-mood' }
		]
	},
	{
		code: 'R2',
		field: 'ML systems',
		title: 'An autograd engine, by hand',
		question: 'What does PyTorch actually do when it calls backward()?',
		approach:
			"Worked through Karpathy's micrograd line by line, re-deriving the maths in the margins until reverse-mode differentiation stopped feeling like magic.",
		status: 'Done, learning in public',
		links: [{ label: 'Notebook', href: 'https://github.com/TheRealNightmare/micrograd' }]
	}
];

/**
 * Ordered allowlist of GitHub repositories shown on /projects.
 * Data (description, language, stars) is fetched from the GitHub API at build time;
 * `projectOverrides` below decides how each one is presented.
 */
export const projectRepos: string[] = [
	'nightloom',
	'PlayerKoi',
	'ScrollSense',
	'Verso2.0',
	'RayTracing',
	'micrograd',
	'Laravel-Microservice'
];

export type ProjectOverride = {
	/** URL segment for /projects/[slug]. */
	slug: string;
	title?: string;
	/** One-line card text. */
	blurb?: string;
	/** What kind of project it is; drives the filter chips on /projects. */
	kind: 'hardware' | 'ml' | 'web' | 'graphics' | 'security' | 'learning';
	highlights?: string[];
	accent: Accent;
	/** Shown as a moon in the home page orbit. */
	moon?: boolean;
	year?: string;
	role?: string;
	/** Optional image under `static/` for the card and the project page. */
	cover?: string;
	coverAlt?: string;
	/** Chapters on the project page. */
	story?: { heading: string; body: string }[];
	/** Slug of a blog post about this project, if one exists. */
	post?: string;
};

/** Per-repo presentation, merged over the GitHub API response. Keep it honest. */
export const projectOverrides: Record<string, ProjectOverride> = {
	nightloom: {
		slug: 'nightloom',
		title: 'NightLoom',
		blurb:
			'A self-hosted, open-source OSINT tool that maps public information into an interactive investigation graph.',
		kind: 'security',
		highlights: ['FastAPI', 'Celery', 'Neo4j', 'React', 'three.js'],
		accent: 'yellow',
		moon: true,
		year: '2026',
		role: 'Solo: backend, graph, UI and deployment',
		story: [
			{
				heading: 'The idea',
				body: 'Start from a domain, an IP address or an organisation, let the tool pivot through public data sources, and see how everything connects, with provenance, evidence and an audit trail for every finding.'
			},
			{
				heading: 'How it collects',
				body: 'A plugin system of data-source connectors ("Shuttles") covers DNS, certificate transparency, RDAP, Shodan InternetDB and more. Scan profiles and bounded auto-pivoting run as Celery jobs.'
			},
			{
				heading: 'How it shows it',
				body: 'Entities are knots and relationships are threads, stored in Neo4j and explored as an interactive 2D or 3D graph built with Sigma.js and three.js, with a timeline and a map.'
			},
			{
				heading: 'Safeguards',
				body: 'Every case records its purpose and legal basis, active scans need ownership verification first, and the audit log can be verified end to end. It ships as multi-architecture Docker images.'
			}
		]
	},
	PlayerKoi: {
		slug: 'playerkoi',
		title: 'PlayerKoi',
		blurb:
			'A chessboard that watches the game through a camera on a Raspberry Pi 5 and moves its own pieces.',
		kind: 'hardware',
		highlights: ['Raspberry Pi 5', 'YOLOv8', 'OpenCV', 'python-chess', 'Arduino'],
		accent: 'orange',
		moon: true,
		year: '2026',
		role: 'Team of six, UIU microcontrollers lab',
		cover: '/media/player-koi/web-ui.webp',
		coverAlt: "The PlayerKoi web UI right after the player's 1.e4 is detected",
		story: [
			{
				heading: 'The idea',
				body: 'An ordinary chessboard that can see your move, think of a reply and move its own piece, built from parts we could get in the lab and the local market.'
			},
			{
				heading: 'How it sees',
				body: 'An overhead camera on a Raspberry Pi 5 reads the board. Vision is reduced to a 3-class per-square classifier (empty, white, black) fine-tuned from YOLOv8n-cls and exported to NCNN for real-time CPU inference.'
			},
			{
				heading: 'How it thinks',
				body: 'It never identifies piece types. Software keeps piece identity by checking every change against the legal moves, and Stockfish picks the reply.'
			},
			{
				heading: 'How it moves',
				body: 'A CoreXY gantry under the board drags an electromagnet, sliding the engine’s piece along the grid lines to its square. Live notation streams to a built-in web UI.'
			},
			{
				heading: 'Result',
				body: '1st runner-up at the UIU Project Show, Summer 2026.'
			}
		],
		post: 'player-koi-robotic-chessboard'
	},
	ScrollSense: {
		slug: 'scrollsense',
		title: 'ScrollSense',
		blurb:
			'A browser extension and dashboard that score the mood of your social feed with a fine-tuned transformer.',
		kind: 'ml',
		highlights: ['PyTorch', 'Transformers', 'FastAPI', 'React', 'Chrome MV3'],
		accent: 'aqua',
		moon: true,
		year: '2026',
		role: 'Solo',
		cover: '/blog-scrollsense.webp',
		coverAlt: 'ScrollSense dashboard charts',
		story: [
			{
				heading: 'The idea',
				body: 'Find out what months of scrolling actually feel like, on a timeline where most posts mix Bengali and English.'
			},
			{
				heading: 'How it captures',
				body: 'A Manifest V3 Chrome extension captures Facebook posts as you scroll past them and sends them to a FastAPI backend, which scores each one on ingest.'
			},
			{
				heading: 'How it scores',
				body: 'xlm-roberta-base fine-tuned for Bengali-English code-mixed text on a balanced 100k-sample dataset.'
			},
			{
				heading: 'How it shows it',
				body: 'A React dashboard charts mood over time, busiest hours and keyword clouds. One JWT account spans the extension and the web app.'
			}
		],
		post: 'scrollsense-reading-your-feeds-mood'
	},
	'Verso2.0': {
		slug: 'verso',
		title: 'Verso 2.0',
		blurb:
			'A digital library for reading EPUB and PDF in the browser, with shared reading rooms and an admin panel.',
		kind: 'web',
		highlights: ['React 19', 'Laravel 13', 'Filament', 'EPUB reader'],
		accent: 'tan',
		moon: true,
		story: [
			{
				heading: 'What it does',
				body: 'Read EPUB and PDF books straight in the browser, join collaborative reading rooms, get recommendations, and moderate everything from a Filament admin panel. React 19 on Laravel 13.'
			}
		]
	},
	RayTracing: {
		slug: 'ray-tracing',
		title: 'Ray Tracing',
		blurb: '2D light and shadow simulation in C with SDL2, rendered in software with no GPU.',
		kind: 'graphics',
		highlights: ['C', 'SDL2', 'Software rendering'],
		accent: 'blue',
		moon: true,
		story: [
			{
				heading: 'What it does',
				body: 'A glowing circle casts 500 rays in every direction. A second circle drifts up and down and blocks the ones that hit it, carving out a moving shadow you can drag around with the mouse.'
			},
			{
				heading: 'How',
				body: 'No renderer and no GPU: every pixel is written straight into the window surface, and the hit test compares squared distances so it never calls sqrt.'
			}
		]
	},
	micrograd: {
		slug: 'micrograd',
		title: 'micrograd',
		blurb: "Karpathy's backprop engine, typed out and re-derived by hand until it made sense.",
		kind: 'learning',
		highlights: ['Autograd', 'Backprop', 'Jupyter'],
		accent: 'green',
		story: [
			{
				heading: 'Learning in public',
				body: 'Working through the video line by line, re-deriving the maths in the margins, and refusing to move on until each cell made sense. Mess included.'
			}
		]
	},
	'Laravel-Microservice': {
		slug: 'laravel-microservices',
		title: 'Laravel Microservices',
		blurb: 'Splitting a Laravel monolith apart to understand how services talk to each other.',
		kind: 'web',
		highlights: ['Laravel', 'Service architecture'],
		accent: 'red'
	}
};

export const nav: { label: string; href: string }[] = [
	{ label: 'Work', href: '/projects' },
	{ label: 'Writing', href: '/blog' },
	{ label: 'Research', href: '/research' },
	{ label: 'About', href: '/resume' }
];
