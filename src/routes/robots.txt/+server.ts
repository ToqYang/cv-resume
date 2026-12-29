import { siteUrl } from '$lib/config/siteSeo';

export const prerender = true;

export function GET() {
	return new Response(
		`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', siteUrl).href}\n`,
		{ headers: { 'content-type': 'text/plain; charset=utf-8' } }
	);
}
