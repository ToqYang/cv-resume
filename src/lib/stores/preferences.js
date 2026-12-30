// Shared by SvelteKit and the standalone design previews.
const client = typeof window !== 'undefined';

/** @param {string} key */
function read(key) {
	if (!client) return null;
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

/**
 * @template T
 * @param {string} key
 * @param {() => T} load
 * @param {(value: T) => string} serialize
 */
function preference(key, load, serialize) {
	let value = load();
	/** @type {Set<(value: T) => void>} */
	const subscribers = new Set();

	/** @param {T} next */
	function updateValue(next) {
		if (Object.is(value, next)) return;
		value = next;
		for (const subscriber of subscribers) subscriber(value);
	}

	if (client) {
		window.addEventListener('storage', (event) => {
			if (event.key === key || event.key === null) updateValue(load());
		});
		window.addEventListener('pageshow', () => updateValue(load()));
	}

	return {
		/** @param {(value: T) => void} subscriber */
		subscribe(subscriber) {
			subscribers.add(subscriber);
			subscriber(value);
			return () => {
				subscribers.delete(subscriber);
			};
		},
		/** @param {T} next */
		set(next) {
			updateValue(next);
			if (client) {
				try {
					window.localStorage.setItem(key, serialize(next));
				} catch {
					// The preference stays available in memory.
				}
			}
		},
		/** @param {(value: T) => T} change */
		update(change) {
			this.set(change(value));
		}
	};
}

/** @returns {'EN' | 'ES'} */
function loadLanguage() {
	return read('workbench-preview-language') === 'es' ? 'ES' : 'EN';
}

export const languagePreference = preference('workbench-preview-language', loadLanguage, (value) =>
	value.toLowerCase()
);

export const darkModePreference = preference(
	'darkMode',
	() => {
		const saved = read('darkMode');
		return saved === null ? read('workbench-preview-theme') === 'dark' : saved === 'true';
	},
	(value) => String(value)
);
