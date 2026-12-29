<script lang="ts">
	import { personName, profileImageUrl, siteUrl } from '$lib/config/siteSeo';
	export let title = personName;
	export let description =
		'Software engineering portfolio, CV, projects, and professional experience';
	export let keywords =
		'Santiago Engineer, software developer, web development, portfolio, resume, CV, projects';
	export let image = profileImageUrl;
	export let url = siteUrl;
	export let type = 'website';

	export let noindex = false;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="keywords" content={keywords} />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content={type} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={image} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:url" content={url} />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	<!-- Canonical URL -->
	{#if noindex}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="canonical" href={url} />
	{/if}
</svelte:head>
