<script lang="ts">
	import CVPage from '$lib/components/CVPage.svelte';
	import { getNewCvConfig } from '$lib/config/newCvConfig';
</script>

<CVPage getConfig={getNewCvConfig} />
