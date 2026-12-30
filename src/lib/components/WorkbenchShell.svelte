<script lang="ts">
	import { onMount } from 'svelte';
	import { base, resolve } from '$app/paths';
	import { navigating, page } from '$app/stores';
	import { sitePages } from '$lib/config/siteScreens';
	import { currentLanguage, setLanguage } from '$lib/stores/translations';
	import { isDarkMode, toggleDarkMode } from '$lib/stores/darkMode';

	let locale: 'en' | 'es';
	let ready = false;
	export let year = new Date().getFullYear();

	onMount(() => {
		ready = true;
	});

	$: activeRoute = $page.route.id === '/' ? 'home' : $page.route.id?.slice(1);
	$: locale = $currentLanguage === 'ES' ? 'es' : 'en';
	const dockPages = sitePages
		.filter((item) => item.route !== 'home' && item.route !== 'style-guide')
		.map((item) => ({
			...item,
			label:
				item.route === 'cover-letter'
					? { en: 'CL', es: 'CL' }
					: item.route === 'aboutme'
						? { en: 'CV', es: 'CV' }
						: item.route === 'system-design'
							? { en: 'Architecture', es: 'Arquitectura' }
							: item
		}));
</script>

<svelte:head>
	<link rel="stylesheet" href="{base}/design-screens/screen-layout.css" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400..700&display=swap"
	/>
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&icon_names=arrow_back,arrow_forward,arrow_outward,dark_mode,deployed_code,description,language,light_mode&display=block"
	/>
</svelte:head>

<div class="workbench-shell">
	{#if !ready || $navigating}
		<div class="loading-indicator" aria-hidden="true"><span></span></div>
	{/if}
	<a class="skip-content" href="#main-content"
		>{locale === 'es' ? 'Saltar al contenido principal' : 'Skip to main content'}</a
	>
	<header class="workbench-masthead" data-sveltekit-keepfocus>
		<div class="workbench-masthead-inner">
			<a href={resolve('/')} class="workbench-masthead-brand">
				<span class="workbench-masthead-signal" aria-hidden="true"></span>
				<span>SANTIAGO.OS</span>
			</a>
			<div class="workbench-masthead-controls">
				<a
					href={resolve('/style-guide')}
					class="workbench-masthead-guide"
					aria-current={activeRoute === 'style-guide' ? 'page' : undefined}
					>{locale === 'es' ? 'Guía de estilos' : 'Style Guide'}</a
				>
				<button
					type="button"
					aria-label={locale === 'es' ? 'ES · Switch to English' : 'EN · Cambiar a español'}
					on:click={() => setLanguage(locale === 'es' ? 'EN' : 'ES')}
				>
					<span class="material-symbols-outlined workbench-masthead-language" aria-hidden="true"
						>language</span
					>
					{$currentLanguage}
				</button>
				<button
					type="button"
					aria-label={locale === 'es' ? 'Modo oscuro' : 'Dark mode'}
					aria-pressed={$isDarkMode}
					on:click={toggleDarkMode}
				>
					<span class="material-symbols-outlined" aria-hidden="true"
						>{$isDarkMode ? 'light_mode' : 'dark_mode'}</span
					>
				</button>
			</div>
		</div>
	</header>

	<main id="main-content" class="workbench-content" tabindex="-1"><slot /></main>

	<footer class="workbench-footer">
		<span>© {year} Santiago Toquica Yanguas</span>
		<span>toqyang.com</span>
	</footer>

	<nav
		class="workbench-dock"
		data-sveltekit-keepfocus
		aria-label={locale === 'es' ? 'Navegación principal' : 'Primary navigation'}
	>
		{#each dockPages as item (item.route)}
			<a
				href={resolve(`/${item.route}`)}
				aria-current={activeRoute === item.route ? 'page' : undefined}
				title={item.route === 'cover-letter'
					? locale === 'es'
						? 'Carta de presentación'
						: 'Cover Letter'
					: undefined}
				aria-label={item.route === 'cover-letter'
					? locale === 'es'
						? 'CL — Carta de presentación'
						: 'CL — Cover Letter'
					: undefined}>{item.label[locale]}</a
			>
		{/each}
	</nav>
</div>

<style>
	.workbench-shell {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		background: #e6e3dc;
	}
	:global(.dark) .workbench-shell {
		background: #121216;
	}
	.loading-indicator {
		display: none;
	}

	@media screen and (scripting: enabled) {
		.loading-indicator {
			position: fixed;
			inset: 0 0 auto;
			z-index: 55;
			display: block;
			height: 3px;
			overflow: hidden;
			background: #dbeafe;
			visibility: hidden;
			pointer-events: none;
			animation: show-loading 1ms 180ms forwards;
		}

		.loading-indicator span {
			display: block;
			width: 32%;
			height: 100%;
			background: #1d4ed8;
		}

		:global(.dark) .loading-indicator {
			background: #1e3a8a;
		}
		:global(.dark) .loading-indicator span {
			background: #93c5fd;
		}
	}

	@media screen and (scripting: enabled) and (prefers-reduced-motion: no-preference) {
		.loading-indicator span {
			animation: sweep-loading 950ms 180ms ease-in-out infinite;
		}
	}

	@keyframes show-loading {
		to {
			visibility: visible;
		}
	}
	@keyframes sweep-loading {
		from {
			transform: translateX(-100%);
		}
		to {
			transform: translateX(315%);
		}
	}

	.workbench-content {
		flex: 1;
		min-block-size: 100svh;
		scroll-margin-top: 6rem;
	}
	.workbench-footer {
		width: min(calc(100% - 32px), 1120px);
		margin-inline: auto;
		padding: 16px 0 calc(7.5rem + env(safe-area-inset-bottom));
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 8px;
		font:
			0.75rem/1.5 'JetBrains Mono',
			monospace;
	}
	@media screen {
		:global(html) {
			scrollbar-gutter: stable;
			scroll-padding-block: 6rem 8rem;
		}

		.workbench-masthead {
			position: sticky;
			top: 0;
			z-index: 50;
		}

		.skip-content {
			position: fixed;
			top: 8px;
			left: 16px;
			z-index: 60;
			padding: 10px 14px;
			border: 2px solid currentColor;
			border-radius: 6px;
			background: var(--background-primary);
			color: var(--text-primary);
			transform: translateY(calc(-100% - 10px));
		}

		.skip-content:focus {
			transform: none;
		}
	}
	@media print {
		header,
		footer,
		nav,
		.skip-content {
			display: none;
		}
	}
</style>
