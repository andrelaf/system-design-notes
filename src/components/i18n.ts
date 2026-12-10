/** UI strings used by our MDX components, keyed by Starlight `lang`. */
const strings = {
	pt: {
		tldr: 'Em resumo',
		pros: 'Você ganha',
		cons: 'Você paga',
		use: 'Use quando',
		avoid: 'Evite quando',
		pitfall: 'Armadilha',
		formula: 'Fórmula',
		where: 'onde',
		interview: 'Perguntas para treinar',
		reveal: 'Mostrar resposta',
		related: 'Notas relacionadas',
		level: { fundamental: 'Fundamental', intermediate: 'Intermediário', advanced: 'Avançado' },
		soon: 'Em preparo',
		notes: (n: number) => (n === 1 ? '1 nota' : `${n} notas`),
		readTime: (m: number) => `${m} min de leitura`,
		statNotes: 'notas',
		statTracks: 'trilhas',
		statCards: 'perguntas para treinar',
		statLangs: 'em português e inglês',
		pathsKicker: 'Caminho',
		coverKicker: 'Guia de estudo de arquitetura',
		pathSteps: (n: number, m: number) => `${n} notas · ~${m} min`,
	},
	en: {
		tldr: 'In short',
		pros: 'You gain',
		cons: 'You pay',
		use: 'Use when',
		avoid: 'Avoid when',
		pitfall: 'Pitfall',
		formula: 'Formula',
		where: 'where',
		interview: 'Practice questions',
		reveal: 'Show answer',
		related: 'Related notes',
		level: { fundamental: 'Fundamental', intermediate: 'Intermediate', advanced: 'Advanced' },
		soon: 'In progress',
		notes: (n: number) => (n === 1 ? '1 note' : `${n} notes`),
		readTime: (m: number) => `${m} min read`,
		statNotes: 'notes',
		statTracks: 'tracks',
		statCards: 'practice questions',
		statLangs: 'in English and Portuguese',
		pathsKicker: 'Path',
		coverKicker: 'A study guide to architecture',
		pathSteps: (n: number, m: number) => `${n} notes · ~${m} min`,
	},
};

export type Lang = keyof typeof strings;

export function t(lang: string | undefined) {
	return strings[lang?.startsWith('en') ? 'en' : 'pt'];
}

/** Locale prefix for internal links ('' for the Portuguese root locale). */
export function localePrefix(lang: string | undefined) {
	return lang?.startsWith('en') ? 'en/' : '';
}

/** Build a base-aware, locale-aware link to a note slug like `data/cap-pacelc`. */
export function noteHref(slug: string, lang: string | undefined) {
	const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
	return `${base}${localePrefix(lang)}${slug.replace(/^\/|\/$/g, '')}/`;
}

/** Minutes to read a note body: prose and component text, code skipped, ~200 words per minute, at least 1. */
export function readingMinutes(body: string | undefined) {
	const prose = (body ?? '')
		.replace(/^import .*$/gm, '')
		.replace(/```[\s\S]*?```/g, ' ');
	const words = prose.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}
