import { workbenchSpanish } from './preview-copy.js';
import { darkModePreference, languagePreference } from './preferences.js';

(() => {
	const originals = new WeakMap();
	let language = 'en';

	function translate(root, contentChanged = false) {
		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
			acceptNode(node) {
				return node.parentElement.closest(
					'script, style, #lang-label, [aria-hidden="true"], [data-owned-language]'
				)
					? NodeFilter.FILTER_REJECT
					: NodeFilter.FILTER_ACCEPT;
			}
		});

		while (walker.nextNode()) {
			const node = walker.currentNode;
			if (contentChanged || !originals.has(node)) originals.set(node, node.data);
			const original = originals.get(node);
			const key = original.trim().replace(/\s+/g, ' ');
			const spanish = Object.hasOwn(workbenchSpanish, key) ? workbenchSpanish[key] : null;
			node.data =
				language === 'es' && spanish ? original.replace(original.trim(), spanish) : original;
		}
	}

	function setLanguage(next) {
		language = next;
		document.documentElement.lang = language;
		translate(document.body);
		document.dispatchEvent(new Event('workbench:language'));
	}

	document.addEventListener('workbench:copy', (event) => translate(event.detail, true));
	languagePreference.subscribe((value) => setLanguage(value.toLowerCase()));

	darkModePreference.subscribe((dark) => {
		document.documentElement.classList.toggle('dark', dark);
	});
})();
