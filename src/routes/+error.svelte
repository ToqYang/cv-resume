<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/stores';
	import MetaTags from '$lib/components/SEO/MetaTags.svelte';

	$: status = $page.status;
	$: message = $page.error?.message || 'Page not found';
</script>

<MetaTags
	title="Page Not Found - Toq Yang"
	noindex
	description="The page you're looking for doesn't exist. Return to the homepage or explore other sections."
/>

<div class="error-page">
	<section class="error-panel" aria-labelledby="error-title">
		<div class="panel-bar">
			<span class="window-lights" aria-hidden="true"><i></i><i></i><i></i></span>
			<span class="error-code">{status}</span>
		</div>
		<div class="panel-body">
			<img src={asset('/error.jpg')} alt="" width="736" height="562" draggable="false" />
			<div class="error-content">
				<h1 id="error-title">Page Not Found</h1>
				{#if status === 404}
					<p>
						We couldn't find the page you were looking for. It might have been moved or deleted.
					</p>
				{:else}
					<p>{message}</p>
				{/if}
				<div class="actions">
					<a class="primary" href={resolve('/')}>← Back to Home</a>
					<a href={resolve('/contact')}>Contact Me</a>
				</div>
			</div>
		</div>
	</section>
</div>

<style>
	.error-page {
		--surface: #fff;
		--chassis: #f7f5f0;
		--ink: #18181b;
		--muted: #52525b;
		--wire: #27272a;
		--signal: #c2410c;
		--hover: #ffedd5;
		min-height: clamp(32rem, 75svh, 46rem);
		display: grid;
		place-items: center;
		padding: var(--section-gap, 20px) var(--page-gutter, 16px);
		background: #e6e3dc radial-gradient(#bdb8ad 1px, transparent 1px) 0 0 / 20px 20px;
		color: var(--ink);
	}

	:global(.dark) .error-page {
		--surface: #16161b;
		--chassis: #1c1c22;
		--ink: #f4f4f5;
		--muted: #d4d4d8;
		--wire: #52525b;
		--signal: #fb923c;
		--hover: #431407;
		background-color: #121216;
		background-image: radial-gradient(#27272a 1px, transparent 1px);
	}

	.error-panel {
		width: min(100%, 48rem);
		border: 2px solid var(--wire);
		border-radius: 12px;
		background: var(--surface);
		box-shadow: 6px 6px #27272a;
	}

	.panel-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px var(--section-padding, 16px);
		border-bottom: 2px solid var(--wire);
		border-radius: 10px 10px 0 0;
		background: var(--chassis);
	}

	.window-lights {
		display: flex;
		gap: 6px;
	}

	.window-lights i {
		width: 10px;
		height: 10px;
		border: 1px solid var(--wire);
		border-radius: 50%;
		background: var(--surface);
	}

	.window-lights i:first-child {
		background: var(--signal);
	}

	.error-code {
		color: var(--signal);
		font:
			700 0.875rem/1.5 'JetBrains Mono',
			monospace;
	}

	.panel-body {
		display: grid;
		align-items: center;
		gap: clamp(16px, 4vw, 32px);
		padding: var(--section-padding, 16px);
	}

	img {
		display: block;
		width: min(100%, 20rem);
		height: auto;
		margin-inline: auto;
		border: 2px solid var(--wire);
		border-radius: 8px;
	}

	h1 {
		margin: 0 0 8px;
		color: var(--ink);
		font-size: clamp(1.625rem, 4vw, 2.25rem);
	}

	p {
		margin: 0 0 16px;
		color: var(--muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.actions a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 8px 12px;
		border: 2px solid var(--wire);
		border-radius: 8px;
		background: var(--chassis);
		box-shadow: 2px 2px #27272a;
		color: var(--ink);
		font:
			700 0.75rem/1.5 'JetBrains Mono',
			monospace;
	}

	.actions .primary {
		background: #c2410c;
		color: #fff;
	}

	.actions a:hover {
		text-decoration: underline;
	}

	.actions a:not(.primary):hover {
		background: var(--hover);
	}

	.actions a:focus-visible {
		outline: 2px solid var(--signal);
		outline-offset: 3px;
	}

	@media (min-width: 680px) {
		.panel-body {
			grid-template-columns: minmax(0, 4fr) minmax(0, 5fr);
		}
	}
</style>
