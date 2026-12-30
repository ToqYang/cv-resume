<script>
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import WorkbenchShell from '$lib/components/WorkbenchShell.svelte';
	import StructuredData from '$lib/components/SEO/StructuredData.svelte';
	import { currentLanguage } from '$lib/stores/translations';

	$: route = $page.route.id ?? '/';
	$: isPrint = route.endsWith('/print');

	onMount(() =>
		currentLanguage.subscribe((language) => {
			document.documentElement.lang = language.toLowerCase();
		})
	);
</script>

{#if route === '/'}
	<StructuredData />
{/if}

<svelte:head>
	{#if isPrint}
		<meta name="robots" content="noindex" />
		<link
			rel="stylesheet"
			href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400..700&display=swap"
		/>
	{/if}
</svelte:head>

{#if isPrint}
	<main><slot /></main>
{:else}
	<WorkbenchShell><slot /></WorkbenchShell>
{/if}
