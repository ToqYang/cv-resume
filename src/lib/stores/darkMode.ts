import { browser } from '$app/environment';
import { darkModePreference } from './preferences.js';

export const isDarkMode = darkModePreference;

export function toggleDarkMode() {
	isDarkMode.update((current) => !current);
}

export function setDarkMode(value: boolean) {
	isDarkMode.set(value);
}

if (browser) {
	isDarkMode.subscribe((dark) => {
		document.documentElement.classList.toggle('dark', dark);
	});
}
