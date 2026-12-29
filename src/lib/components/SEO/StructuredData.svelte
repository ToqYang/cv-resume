<script lang="ts">
	import { portfolioSchema } from '$lib/config/structured-data';

	const json = JSON.stringify(portfolioSchema).replace(/</g, '\\u003c');
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${json}</script>`}
</svelte:head>
