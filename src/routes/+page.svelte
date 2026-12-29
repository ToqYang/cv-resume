<script lang="ts">
	import { resolve } from '$app/paths';
	import Capabilities from '$lib/components/home/Capabilities.svelte';
	import MetaTags from '$lib/components/SEO/MetaTags.svelte';
	import { homeConfig, homeOutcomes } from '$lib/config/homeConfig';
	import { currentLanguage } from '$lib/stores/translations';

	$: content = homeConfig[$currentLanguage];
</script>

<MetaTags title={`Santiago Toquica Yanguas · ${content.role}`} description={content.description} />

<svelte:head>
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap"
	/>
</svelte:head>

<div class="home-desk">
	<div class="home-page">
		<section aria-labelledby="home-title">
			<div class="panel-bar">
				<span class="window-lights" aria-hidden="true"><i></i><i></i><i></i></span>
				<span>README.md<span class="desktop-title"> — Santiago Toquica Yanguas</span></span>
				<span class="status">{content.status} ☁️</span>
			</div>
			<div class="panel-body">
				<div class="summary">
					<div class="identity">
						<span class="identity-icon" aria-hidden="true">👨‍💻</span>
						<div>
							<p class="role">{content.role}</p>
							<h1 id="home-title">{content.title}</h1>
						</div>
					</div>
					<p class="intro">{content.description}</p>

					<div class="actions">
						<a class="primary" href={resolve('/aboutme')}
							><span class="material-symbols-outlined" aria-hidden="true">description</span
							>{content.cv}</a
						>
						<a href={resolve('/projects')}
							>{content.projects}<span class="material-symbols-outlined" aria-hidden="true"
								>arrow_outward</span
							></a
						>
					</div>
				</div>

				<dl class="metrics">
					{#each homeOutcomes as outcome (outcome.id)}
						<div>
							<dt>{outcome[$currentLanguage].label}</dt>
							<dd>{outcome[$currentLanguage].value}</dd>
						</div>
					{/each}
				</dl>
			</div>
		</section>

		<Capabilities skills={content.skills} labels={content.inspector} />
	</div>
</div>

<style>
	.home-desk {
		background-color: #e6e3dc;
		background-image: radial-gradient(#bdb8ad 1px, transparent 1px);
		background-size: 20px 20px;
	}

	:global(.dark) .home-desk {
		background-color: #121216;
		background-image: radial-gradient(#27272a 1px, transparent 1px);
	}

	.home-page {
		--home-surface: #fff;
		--home-chassis: #f7f5f0;
		--home-ink: #18181b;
		--home-muted: #52525b;
		--home-border: #27272a;
		--home-accent: #1d4ed8;
		--home-accent-surface: #dbeafe;
		--home-orange: #c2410c;
		--home-orange-surface: #ffedd5;
		--home-mono: 'JetBrains Mono', monospace;
		display: grid;
		gap: var(--section-gap, 20px);
		width: min(calc(100% - var(--page-gutter, 16px) * 2), var(--page-width, 1120px));
		margin-inline: auto;
		padding-block: var(--section-gap, 20px);
		color: var(--home-ink);
		font-family: 'Space Grotesk', sans-serif;
	}

	:global(.dark) .home-page {
		--home-surface: #16161b;
		--home-chassis: #1c1c22;
		--home-ink: #f4f4f5;
		--home-muted: #d4d4d8;
		--home-border: #52525b;
		--home-accent: #93c5fd;
		--home-accent-surface: #1e3a8a;
		--home-orange: #fb923c;
		--home-orange-surface: #431407;
	}

	section {
		min-width: 0;
		border: 2px solid var(--home-border);
		border-radius: 12px;
		background: var(--home-surface);
		box-shadow: 6px 6px #27272a;
	}

	.panel-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
		margin: 0;
		padding: 10px var(--section-padding, 16px);
		border-bottom: 2px solid var(--home-border);
		border-radius: 10px 10px 0 0;
		background: var(--home-chassis);
		color: var(--home-ink);
		font: 700 0.6875rem/1.5 var(--home-mono);
	}

	.window-lights {
		display: flex;
		gap: 6px;
	}

	.window-lights i {
		width: 10px;
		height: 10px;
		border: 1px solid var(--home-border);
		border-radius: 50%;
		background: var(--home-surface);
	}

	.window-lights i:first-child {
		background: var(--home-orange);
	}

	.status {
		color: var(--home-muted);
		font-weight: 400;
		text-align: right;
	}

	.desktop-title {
		display: none;
	}

	.panel-body {
		padding: var(--section-padding, 16px);
	}

	.identity {
		display: flex;
		align-items: center;
		gap: 14px;
	}

	.identity-icon {
		display: grid;
		flex: 0 0 64px;
		place-items: center;
		font-size: 1.875rem;
		height: 64px;
		border: 2px solid var(--home-border);
		border-radius: 8px;
		background: var(--home-accent-surface);
		color: var(--home-accent);
	}

	.role {
		margin: 0 0 4px;
		color: var(--home-orange);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		font: 700 0.75rem/1.5 var(--home-mono);
	}

	h1 {
		margin: 0;
		color: var(--home-ink);
		font-size: clamp(1.5rem, 4vw, 1.875rem);
	}

	.intro {
		font-size: 0.875rem;
		margin: 16px 0;
		color: var(--home-muted);
	}

	.actions {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
	}

	.actions a {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		min-height: 44px;
		padding: 8px;
		text-align: center;
		text-transform: uppercase;
		border: 2px solid var(--home-border);
		border-radius: 8px;
		background: var(--home-chassis);
		box-shadow: 2px 2px var(--home-border);
		color: var(--home-ink);
		font: 700 0.75rem/1.5 var(--home-mono);
	}

	.actions .primary {
		background: #c2410c;
		color: #fff;
	}

	.actions a:hover {
		text-decoration: underline;
	}

	.actions a:focus-visible {
		outline: 2px solid var(--home-accent);
		outline-offset: 3px;
	}

	.metrics {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
		margin: 20px 0 0;
	}

	.metrics div {
		padding: 12px;
		border: 2px solid var(--home-border);
		border-radius: 8px;
		background: var(--home-chassis);
	}

	dt {
		color: var(--home-muted);
		font: 0.6875rem/1.5 var(--home-mono);
		text-transform: uppercase;
	}

	dd {
		margin: 0;
		color: var(--home-ink);
		font-size: 1.25rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.metrics div:first-child dd {
		color: var(--home-accent);
	}
	.metrics div:nth-child(2) dd {
		color: var(--home-orange);
	}

	.actions .material-symbols-outlined {
		font-size: 1rem;
	}

	@media (min-width: 960px) {
		.panel-body {
			display: grid;
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
			align-items: center;
			gap: 32px;
		}

		.panel-bar {
			font-size: 0.75rem;
		}
		.desktop-title {
			display: inline;
		}
		.identity-icon {
			flex-basis: 80px;
			height: 80px;
		}
		.actions {
			display: flex;
			flex-wrap: wrap;
		}
		.actions a {
			padding-inline: 20px;
		}
		.metrics {
			margin: 0;
			gap: 12px;
		}
		.metrics div {
			padding: 14px;
		}
		.metrics dd {
			font-size: 1.5rem;
		}
	}
</style>
