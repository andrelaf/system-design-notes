// @ts-check
import { existsSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://andrelaf.github.io';
const BASE = '/system-design-notes';
const DOCS_DIR = new URL('./src/content/docs/', import.meta.url);

/**
 * Tracks (trilhas) of the knowledge base. A track only shows up in the
 * sidebar once its folder has at least one note, so planned tracks can live
 * here without rendering empty groups.
 */
const TRACKS = [
	{ dir: 'foundations', pt: 'Fundamentos', en: 'Foundations' },
	{ dir: 'algorithms', pt: 'Algoritmos e estruturas de dados', en: 'Algorithms & data structures' },
	{ dir: 'data', pt: 'Dados', en: 'Data' },
	{ dir: 'communication', pt: 'Comunicação', en: 'Communication' },
	{ dir: 'protocols', pt: 'Protocolos', en: 'Protocols' },
	{ dir: 'integration', pt: 'Padrões de integração', en: 'Integration patterns' },
	{ dir: 'architecture', pt: 'Arquitetura e borda', en: 'Architecture & edge' },
	{ dir: 'app-architecture', pt: 'Estilos de arquitetura', en: 'Architecture styles' },
	{ dir: 'distributed-patterns', pt: 'Padrões distribuídos', en: 'Distributed patterns' },
	{ dir: 'data-advanced', pt: 'Dados avançados', en: 'Advanced data' },
	{ dir: 'databases', pt: 'Bancos por dentro', en: 'Database internals' },
	{ dir: 'data-architecture', pt: 'Arquitetura de dados', en: 'Data architecture' },
	{ dir: 'reliability', pt: 'Confiabilidade', en: 'Reliability' },
	{ dir: 'security', pt: 'Segurança', en: 'Security' },
	{ dir: 'performance', pt: 'Performance e capacidade', en: 'Performance & capacity' },
	{ dir: 'delivery', pt: 'Entrega', en: 'Delivery' },
	{ dir: 'operations', pt: 'Operações', en: 'Operations' },
	{ dir: 'infrastructure', pt: 'Infraestrutura por dentro', en: 'Infrastructure internals' },
	{ dir: 'architecture-practice', pt: 'Prática de arquitetura', en: 'Architecture practice' },
	{ dir: 'domains-teams', pt: 'Domínios e times', en: 'Domains & teams' },
	{ dir: 'craft', pt: 'Engenharia e cultura', en: 'Engineering craft' },
	{ dir: 'ai', pt: 'IA e LLMs', en: 'AI & LLMs' },
	{ dir: 'open-specs', pt: 'Especificações abertas', en: 'Open specifications' },
	{ dir: 'decisions', pt: 'Guias de decisão', en: 'Decision guides' },
	{ dir: 'exercises', pt: 'Exercícios', en: 'Exercises' },
	{ dir: 'case-studies', pt: 'Estudos de caso', en: 'Case studies' },
	{ dir: 'toolbox', pt: 'Ferramentas', en: 'Toolbox' },
];

const hasNotes = (dir) => {
	const url = new URL(`${dir}/`, DOCS_DIR);
	return existsSync(url) && readdirSync(url).some((f) => /\.mdx?$/.test(f));
};

const trackGroups = TRACKS.filter((t) => hasNotes(t.dir)).map((t) => ({
	label: t.pt,
	translations: { en: t.en },
	// Collapsed by default; Starlight keeps the current page's track open.
	collapsed: true,
	items: [{ autogenerate: { directory: t.dir } }],
}));

export default defineConfig({
	site: SITE,
	base: BASE,
	trailingSlash: 'always',
	// Mermaid's renderers are big but only load on pages that have diagrams.
	vite: { build: { chunkSizeWarningLimit: 2000 } },
	integrations: [
		// Must come before Starlight so diagrams are transformed first.
		// Colors come from our CSS tokens (see theme.css), so one theme serves light and dark.
		mermaid({
			theme: 'base',
			autoTheme: false,
			enableLog: false,
			mermaidConfig: {
				themeVariables: { fontFamily: 'Geist Variable, system-ui, sans-serif', fontSize: '15px' },
				flowchart: { padding: 14, nodeSpacing: 36, rankSpacing: 44 },
			},
		}),
		// Our own sitemap (Starlight skips its built-in one when this is present),
		// so internal pages marked noindex stay out of it. i18n mirrors Starlight's.
		sitemap({
			i18n: { defaultLocale: 'root', locales: { root: 'pt-BR', en: 'en' } },
			filter: (page) => !page.includes('/design-system/'),
		}),
		starlight({
			title: 'System Design Notes',
			description:
				'Notas autorais de System Design para consulta rápida: fundamentos, componentes, padrões e trade-offs.',
			logo: { src: './src/assets/logo.svg', alt: 'System Design Notes' },
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: { label: 'Português', lang: 'pt-BR' },
				en: { label: 'English', lang: 'en' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/andrelaf/system-design-notes' },
			],
			editLink: { baseUrl: 'https://github.com/andrelaf/system-design-notes/edit/main/' },
			lastUpdated: true,
			components: {
				PageTitle: './src/components/PageTitle.astro',
				Hero: './src/components/Hero.astro',
				SiteTitle: './src/components/SiteTitle.astro',
			},
			customCss: [
				'@fontsource-variable/geist',
				'@fontsource-variable/geist-mono',
				'@fontsource-variable/outfit',
				'./src/styles/theme.css',
				'./src/styles/components.css',
			],
			head: [
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#c2532d' } },
				{ tag: 'meta', attrs: { property: 'og:image', content: `${SITE}${BASE}/og.png` } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'System Design Notes' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: `${SITE}${BASE}/og.png` } },
			],
			sidebar: [
				{
					label: 'Comece aqui',
					translations: { en: 'Start here' },
					items: [
						{ label: 'Sobre', translations: { en: 'About' }, slug: 'about' },
						{ label: 'Como ler as notas', translations: { en: 'How to read the notes' }, slug: 'how-to-read' },
						{ label: 'Design system', slug: 'design-system' },
					],
				},
				...trackGroups,
			],
		}),
	],
});
