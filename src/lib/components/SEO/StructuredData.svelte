<script lang="ts">
	import { portfolioSchema } from '$lib/config/structured-data';

	const json = JSON.stringify(portfolioSchema).replace(/</g, '\\u003c');
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- The static JSON above escapes angle brackets for safe script embedding. -->
	{@html `<script type="application/ld+json">${json}</script>`}
</svelte:head>
