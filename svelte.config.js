import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false
		}),
		appDir: 'app',
		prerender: {
			entries: ['*']
		},
		paths: {
			base: process.argv.includes('dev') ? '' : '/cv-resume'
		}
	},
	preprocess: vitePreprocess()
};

export default config;
