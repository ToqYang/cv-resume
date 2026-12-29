import { base } from '$app/paths';
import { redirect } from '@sveltejs/kit';

export const prerender = true;

export function load() {
	redirect(308, `${base}/aboutme`);
}
