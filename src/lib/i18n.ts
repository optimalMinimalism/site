import { writable, get } from 'svelte/store';

export type Lang = 'en' | 'it' | 'pt-br' | 'uk' | 'de' | 'nl' | 'sv';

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
	},
	'pt-br': {
		home: 'início',
		about: 'sobre',
		projects: 'projetos',
		articles: 'artigos',
		role: 'Software Engineer & Systems Builder',
		intro: 'Construo software guiado por funcionalismo ótimo: simples, eficiente e orientado para o propósito.',
		switch: 'EN'
	},
	uk: {
		home: 'головна',
		about: 'про мене',
		projects: 'проекти',
		articles: 'статті',
		role: 'Software Engineer & Systems Builder',
		intro: 'Я створюю програмне забезпечення, керуючись оптимальним функціоналізмом: просто, ефективно та цілеспрямовано.',
		switch: 'EN'
	},
	de: {
		home: 'startseite',
		about: 'über mich',
		projects: 'projekte',
		articles: 'artikel',
		role: 'Software Engineer & Systems Builder',
		intro: 'Ich entwickle Software, die sich am optimalen Funktionalismus orientiert: einfach, effizient und zweckmäßig.',
		switch: 'EN'
	},
	nl: {
		home: 'thuis',
		about: 'over mij',
		projects: 'projecten',
		articles: 'artikelen',
		role: 'Software Engineer & Systems Builder',
		intro: 'Ik bouw software geleid door optimaal functionalisme: eenvoudig, efficiënt en doelgericht.',
		switch: 'EN'
	},
	sv: {
		home: 'hem',
		about: 'om mig',
		projects: 'projekt',
		articles: 'artiklar',
		role: 'Software Engineer & Systems Builder',
		intro: 'Jag bygger mjukvara styrd av optimal funktionalism: enkel, effektiv och ändamålsenlig.',
		switch: 'EN'
	}
} satisfies Record<Lang, Record<string, string>>;

const langOrder: Lang[] = ['en', 'it', 'pt-br', 'uk', 'de', 'nl', 'sv'];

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
			const currentIndex = langOrder.indexOf(current);
			const nextIndex = (currentIndex + 1) % langOrder.length;
			const next = langOrder[nextIndex];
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
