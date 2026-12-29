import preferences from '$lib/stores/preferences.js?raw';

export const prerender = true;

export function GET() {
	return new Response(preferences, {
		headers: { 'Content-Type': 'text/javascript; charset=utf-8' }
	});
}
