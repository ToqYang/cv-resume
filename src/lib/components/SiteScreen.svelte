<script lang="ts">
	import { onMount } from 'svelte';
	import DesignScreen from './DesignScreen.svelte';
	import MetaTags from './SEO/MetaTags.svelte';
	import { findScreen, type ScreenDevice, type SitePage } from '$lib/config/siteScreens';
	import { siteUrl } from '$lib/config/siteSeo';
	import { currentLanguage } from '$lib/stores/translations';

	export let route: SitePage;
	export let description: string;

	let device: ScreenDevice = 'mobile';
	$: screen = findScreen(route) ?? findScreen(`${route}-${device}`);
	$: title =
		route === 'home'
			? $currentLanguage === 'ES'
				? 'Santiago Toquica Yanguas · Ingeniero de software'
				: 'Santiago Toquica Yanguas · Software Engineer'
			: (screen?.page[$currentLanguage === 'ES' ? 'es' : 'en'] ?? '');

	onMount(() => {
		const desktop = matchMedia('(min-width: 960px)');
		const update = () => {
			device = desktop.matches ? 'desktop' : 'mobile';
		};
		update();
		desktop.addEventListener('change', update);
		return () => desktop.removeEventListener('change', update);
	});
</script>

<MetaTags {title} {description} url={new URL(route === 'home' ? '' : route, siteUrl).href} />

{#if screen}
	<DesignScreen {screen} {title} />
{/if}
