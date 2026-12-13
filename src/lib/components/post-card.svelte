<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PostMeta } from '$lib/blog';
	import { formatMonth } from '$lib/format';

	let { post }: { post: PostMeta } = $props();
</script>

<a class="tile tile--flat edge-aqua card" href={resolve('/blog/[slug]', { slug: post.slug })}>
	<span class="tag"
		>{formatMonth(post.date)} · {post.readingTime} min{post.tags[0]
			? ` · #${post.tags[0]}`
			: ''}</span
	>
	<h3>{post.title}</h3>
</a>

<style>
	.card {
		gap: 16px;
		padding: 24px;
	}
	h3 {
		font-size: 20px;
		line-height: 1.4;
		font-weight: 600;
		letter-spacing: -0.02em;
	}
</style>
