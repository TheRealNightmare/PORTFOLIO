/**
 * The home page orbit as a three.js scene: a toon-shaded planet with two tilted
 * orbits and one moon per project. Loaded on demand by `orbit.svelte` once the page
 * is idle, so three.js never blocks the first paint. Named imports keep the chunk
 * to the parts of three.js actually used.
 */
import {
	BackSide,
	BufferGeometry,
	DataTexture,
	DirectionalLight,
	EllipseCurve,
	Group,
	HemisphereLight,
	LineBasicMaterial,
	LineDashedMaterial,
	LineLoop,
	Mesh,
	MeshBasicMaterial,
	MeshToonMaterial,
	NearestFilter,
	PerspectiveCamera,
	Raycaster,
	RedFormat,
	SRGBColorSpace,
	Scene,
	SphereGeometry,
	Vector2,
	Vector3,
	WebGLRenderer
} from 'three';

import type { Accent } from '$lib/config';
import { accentHex } from '$lib/palette';

export type SceneOptions = {
	canvas: HTMLCanvasElement;
	root: HTMLElement;
	moons: { accent: Accent }[];
	/** The HTML label pinned above moon `i`. */
	label: (i: number) => HTMLElement | undefined;
	hovered: () => number;
	setHovered: (i: number) => void;
	open: (i: number) => void;
};

export function startScene({
	canvas,
	root,
	moons,
	label,
	hovered: getHovered,
	setHovered,
	open
}: SceneOptions): () => void {
	const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
	const mobile = matchMedia('(max-width: 640px)').matches;
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
	renderer.outputColorSpace = SRGBColorSpace;

	const scene = new Scene();
	const camera = new PerspectiveCamera(32, 1, 0.1, 100);
	camera.position.set(0, 1.4, 13);
	camera.lookAt(0, 0, 0);

	scene.add(new HemisphereLight('#fffbea', '#bdae93', 1.6));
	const sun = new DirectionalLight('#ffffff', 2.2);
	sun.position.set(-4, 5, 6);
	scene.add(sun);

	// Three flat tones, so the shading reads like the illustration, not plastic.
	const ramp = new DataTexture(new Uint8Array([90, 170, 255]), 3, 1, RedFormat);
	ramp.minFilter = ramp.magFilter = NearestFilter;
	ramp.needsUpdate = true;

	const inkMat = new MeshBasicMaterial({ color: '#3c3836', side: BackSide });
	const disposables: { dispose(): void }[] = [ramp, inkMat];

	function ball(radius: number, color: string, segments = 48) {
		const geo = new SphereGeometry(radius, segments, Math.round(segments / 2));
		const mat = new MeshToonMaterial({ color, gradientMap: ramp });
		const mesh = new Mesh(geo, mat);
		// Inverted-hull outline: a slightly larger back-facing ink shell.
		const outline = new Mesh(geo, inkMat);
		outline.scale.setScalar(1 + 0.045 / radius);
		mesh.add(outline);
		disposables.push(geo, mat);
		return mesh;
	}

	const system = new Group();
	system.rotation.set(0.12, 0, 0);
	scene.add(system);

	// The planet, with two ink bands like the drawing.
	const R = 1.55;
	const planet = ball(R, '#ebdbb2', 64);
	system.add(planet);
	for (const y of [0.32, -0.5]) {
		const r = Math.sqrt(R * R - y * y) * 1.004;
		const pts = new EllipseCurve(0, 0, r, r).getPoints(96);
		const geo = new BufferGeometry().setFromPoints(pts.map((p) => new Vector3(p.x, y, p.y)));
		const mat = new LineBasicMaterial({ color: '#3c3836' });
		planet.add(new LineLoop(geo, mat));
		disposables.push(geo, mat);
	}

	// Two tilted orbits: a solid outer ring and a dashed inner one.
	function ring(radius: number, tiltX: number, tiltZ: number, dashed: boolean) {
		const group = new Group();
		group.rotation.set(tiltX, 0, tiltZ);
		const pts = new EllipseCurve(0, 0, radius, radius).getPoints(160);
		const geo = new BufferGeometry().setFromPoints(pts.map((p) => new Vector3(p.x, 0, p.y)));
		const mat = dashed
			? new LineDashedMaterial({ color: '#bdae93', dashSize: 0.14, gapSize: 0.12 })
			: new LineBasicMaterial({ color: '#bdae93' });
		const loop = new LineLoop(geo, mat);
		if (dashed) loop.computeLineDistances();
		group.add(loop);
		disposables.push(geo, mat);
		system.add(group);
		return { group, radius };
	}
	const outer = ring(3.85, 0.32, -0.17, false);
	const inner = ring(2.65, -0.9, 0.5, true);

	const sizes = [0.26, 0.3, 0.24, 0.22, 0.2];
	const bodies = moons.map((m, i) => {
		const onOuter = i % 2 === 0;
		const orbit = onOuter ? outer : inner;
		const mesh = ball(sizes[i % sizes.length], accentHex[m.accent], 32);
		mesh.userData.index = i;
		orbit.group.add(mesh);
		const count = moons.filter((_, j) => j % 2 === (onOuter ? 0 : 1)).length;
		const slot = Math.floor(i / 2);
		return {
			mesh,
			radius: orbit.radius,
			angle: (slot / count) * Math.PI * 2 + (onOuter ? 0.6 : 2.2),
			speed: (onOuter ? 0.07 : 0.11) * (1 + i * 0.03)
		};
	});

	// Drag to turn the whole system; it eases back toward a slow idle spin.
	let yaw = 0;
	let pitch = 0;
	let vYaw = 0;
	let dragging = false;
	let lastX = 0;
	let lastY = 0;
	let moved = 0;

	function down(e: PointerEvent) {
		dragging = true;
		moved = 0;
		lastX = e.clientX;
		lastY = e.clientY;
		canvas.setPointerCapture(e.pointerId);
	}
	function move(e: PointerEvent) {
		if (dragging) {
			const dx = e.clientX - lastX;
			const dy = e.clientY - lastY;
			moved += Math.abs(dx) + Math.abs(dy);
			vYaw = dx * 0.006;
			yaw += vYaw;
			pitch = Math.max(-0.5, Math.min(0.5, pitch + dy * 0.004));
			lastX = e.clientX;
			lastY = e.clientY;
		} else {
			const i = pick(e);
			setHovered(i);
			canvas.style.cursor = i >= 0 ? 'pointer' : 'grab';
		}
	}
	function up(e: PointerEvent) {
		dragging = false;
		if (moved < 6) {
			const i = pick(e);
			if (i >= 0) open(i);
		}
	}

	const ray = new Raycaster();
	const ndc = new Vector2();
	function pick(e: PointerEvent): number {
		const r = canvas.getBoundingClientRect();
		ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
		ray.setFromCamera(ndc, camera);
		const hit = ray.intersectObjects(
			bodies.map((b) => b.mesh),
			false
		)[0];
		return hit ? (hit.object.userData.index as number) : -1;
	}

	canvas.addEventListener('pointerdown', down);
	canvas.addEventListener('pointermove', move);
	canvas.addEventListener('pointerup', up);
	canvas.addEventListener('pointerleave', () => setHovered(-1));

	function resize() {
		const { width, height } = root.getBoundingClientRect();
		renderer.setSize(width, height, false);
		camera.aspect = width / height;
		camera.updateProjectionMatrix();
	}
	const ro = new ResizeObserver(resize);
	ro.observe(root);
	resize();

	// Only animate while the hero is on screen and the tab is visible.
	let visible = true;
	const io = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		if (visible) loop();
	});
	io.observe(root);
	const onVisibility = () => {
		if (!document.hidden) loop();
	};
	document.addEventListener('visibilitychange', onVisibility);

	const v = new Vector3();
	let last = performance.now();
	let raf = 0;
	let running = false;

	function frame() {
		running = false;
		if (!visible || document.hidden) return;
		const now = performance.now();
		const dt = Math.min((now - last) / 1000, 0.05);
		last = now;

		if (!dragging) {
			vYaw *= 0.94;
			yaw += vYaw + dt * 0.08;
			pitch *= 0.97;
		}
		// Scrolling turns the system a little as it leaves the screen.
		const scroll = Math.min(window.scrollY, 900) / 900;
		system.rotation.y = yaw + scroll * 0.9;
		system.rotation.x = 0.12 + pitch + scroll * 0.25;
		planet.rotation.y += dt * 0.15;

		const r = canvas.getBoundingClientRect();
		bodies.forEach((b, i) => {
			b.angle += dt * b.speed;
			b.mesh.position.set(Math.cos(b.angle) * b.radius, 0, Math.sin(b.angle) * b.radius);
			const target = getHovered() === i ? 1.3 : 1;
			b.mesh.scale.setScalar(b.mesh.scale.x + (target - b.mesh.scale.x) * 0.2);

			// Pin each HTML label just above its moon.
			b.mesh.getWorldPosition(v);
			v.y += 0.45;
			v.project(camera);
			const tag = label(i);
			if (tag) {
				const x = ((v.x + 1) / 2) * r.width;
				const y = ((1 - v.y) / 2) * r.height;
				tag.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
			}
		});

		renderer.render(scene, camera);
		loop();
	}
	function loop() {
		if (running) return;
		running = true;
		raf = requestAnimationFrame(frame);
	}

	last = performance.now();
	loop();

	return () => {
		cancelAnimationFrame(raf);
		ro.disconnect();
		io.disconnect();
		document.removeEventListener('visibilitychange', onVisibility);
		for (const d of disposables) d.dispose();
		renderer.dispose();
	};
}
