import { sitePages } from '$lib/config/siteScreens';
import { siteUrl } from '$lib/config/siteSeo';

export const prerender = true;

export function GET() {
	const entries = sitePages.map(({ route }) => {
		const url = new URL(route === 'home' ? '' : route, siteUrl);
		return `  <url><loc>${url.href}</loc></url>`;
	});

	return new Response(
		[
			'<?xml version="1.0" encoding="UTF-8"?>',
			'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
			...entries,
			'</urlset>',
			''
		].join('\n'),
		{ headers: { 'content-type': 'application/xml; charset=utf-8' } }
	);
}
