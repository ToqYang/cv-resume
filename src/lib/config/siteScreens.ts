export const sitePages = [
	{ route: 'home', en: 'Home', es: 'Inicio', variants: true },
	{ route: 'aboutme', en: 'About Me', es: 'Sobre mí', variants: false },
	{ route: 'projects', en: 'Projects', es: 'Proyectos', variants: false },
	{ route: 'cover-letter', en: 'Cover Letter', es: 'Carta', variants: false },
	{ route: 'style-guide', en: 'Style Guide', es: 'Guía', variants: true },
	{ route: 'system-design', en: 'System Design', es: 'Diseño', variants: true },
	{ route: 'blog', en: 'Blog', es: 'Blog', variants: true },
	{ route: 'contact', en: 'Contact', es: 'Contacto', variants: true }
] as const;

export type ScreenDevice = 'mobile' | 'desktop';
export type SitePage = (typeof sitePages)[number]['route'];

export type DesignScreen = {
	id: string;
	page: (typeof sitePages)[number];
	device: ScreenDevice | null;
};

export const siteScreens = sitePages.flatMap<DesignScreen>((page) =>
	page.variants
		? (['mobile', 'desktop'] as const).map((device) => ({
				id: `${page.route}-${device}`,
				page,
				device
			}))
		: [{ id: page.route, page, device: null }]
);

export function findScreen(id: string) {
	return siteScreens.find((screen) => screen.id === id);
}

export function siteHref(route: SitePage, base: string) {
	return route === 'home' ? `${base}/` : `${base}/${route}`;
}
