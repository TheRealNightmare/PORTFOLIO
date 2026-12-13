import type { Action } from 'svelte/action';

/**
 * Leans a `.tile` gently toward the cursor while it's hovered, by setting the
 * `--rx` / `--ry` custom properties the tile's transform already reads.
 * Does nothing on touch screens or with reduced motion.
 */
export const tilt: Action<HTMLElement, number | undefined> = (node, max = 4) => {
	const fine = matchMedia('(hover: hover) and (pointer: fine)');
	const calm = matchMedia('(prefers-reduced-motion: reduce)');
	let frame = 0;

	function move(event: PointerEvent) {
		if (!fine.matches || calm.matches) return;
		cancelAnimationFrame(frame);
		frame = requestAnimationFrame(() => {
			const r = node.getBoundingClientRect();
			const x = (event.clientX - r.left) / r.width - 0.5;
			const y = (event.clientY - r.top) / r.height - 0.5;
			node.style.setProperty('--ry', `${(x * max * 2).toFixed(2)}deg`);
			node.style.setProperty('--rx', `${(-y * max * 2).toFixed(2)}deg`);
			node.classList.add('is-hovered');
		});
	}

	function leave() {
		cancelAnimationFrame(frame);
		node.style.removeProperty('--rx');
		node.style.removeProperty('--ry');
		node.classList.remove('is-hovered');
	}

	node.addEventListener('pointermove', move);
	node.addEventListener('pointerleave', leave);
	return {
		destroy() {
			cancelAnimationFrame(frame);
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		}
	};
};
