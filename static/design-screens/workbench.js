import { darkModePreference, languagePreference } from './preferences.js';


function setLanguage(language) {
  document.documentElement.lang = language;
  for (const content of document.querySelectorAll('[data-language]')) {
    const active = content.dataset.language === language;
    content.hidden = !active;
    if (active && content.dataset.title) document.title = content.dataset.title;
  }

}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';

}

languagePreference.subscribe((language) => setLanguage(language.toLowerCase()));
darkModePreference.subscribe(setTheme);
