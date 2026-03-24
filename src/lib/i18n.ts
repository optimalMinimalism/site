import { writable, get } from 'svelte/store';

export type Lang = 'en' | 'it';

const defaultLang: Lang = 'en';

const translations = {
	en: {
		home: 'home',
		about: 'about',
		projects: 'projects',
		articles: 'articles',
		role: 'Software Engineer & Systems Builder',
		intro: 'I build software guided by optimal functionalism: simple, efficient, and purpose-driven.',
		switch: 'IT'
	},
	it: {
		home: 'home',
		about: 'chi sono',
		projects: 'progetti',
		articles: 'articoli',
		role: 'Software Engineer & Systems Builder',
		intro: 'Costruisco software guidato da un approccio semplice, efficiente e orientato allo scopo.',
		switch: 'EN'
	}
} satisfies Record<Lang, Record<string, string>>;

function createLangStore() {
	const { subscribe, set } = writable<Lang>(defaultLang);

	return {
		subscribe,
		init: () => {
			if (typeof localStorage === 'undefined') return;
			const saved = localStorage.getItem('lang') as Lang | null;
			if (saved && saved in translations) set(saved);
		},
		set: (lang: Lang) => {
			localStorage.setItem('lang', lang);
			set(lang);
		},
		toggle: () => {
			const current = get(lang);
			const next: Lang = current === 'en' ? 'it' : 'en';
			localStorage.setItem('lang', next);
			set(next);
		}
	};
}

export const lang = createLangStore();

export function t(key: keyof typeof translations.en) {
	const current = get(lang);
	return translations[current][key] ?? key;
}
