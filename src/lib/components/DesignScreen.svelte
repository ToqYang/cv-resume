<script lang="ts">
	import { goto } from '$app/navigation';
	import { base, resolve } from '$app/paths';
	import { findScreen, type DesignScreen } from '$lib/config/siteScreens';

	export let screen: DesignScreen;
	export let title: string;

	let frame: HTMLIFrameElement;
	let height = 600;

	$: if (screen.id) height = 600;

	async function handleMessage(event: MessageEvent) {
		if (event.origin !== window.location.origin || event.source !== frame?.contentWindow) return;
		const message = event.data;
		if (
			message?.type === 'workbench:height' &&
			Number.isFinite(message.height) &&
			message.height > 0
		) {
			height = Math.ceil(message.height);
		} else if (message?.type === 'workbench:navigate' && typeof message.screen === 'string') {
			const destination = findScreen(message.screen);
			if (destination) {
				await goto(resolve(destination.page.route === 'home' ? '/' : `/${destination.page.route}`));
				document.getElementById('main-content')?.focus({ preventScroll: true });
			}
		}
	}
</script>

<svelte:window on:message={handleMessage} />

{#key screen.id}
	<iframe bind:this={frame} {title} {height} src="{base}/design-screens/{screen.id}.html"></iframe>
{/key}

<style>
	iframe {
		display: block;
		width: 100%;
		border: 0;
	}
</style>
