// Starlight does not publish types for its virtual modules; declare the parts used in src/components.
declare module 'virtual:starlight/user-config' {
	const config: {
		social?: {
			icon: import('astro/types').ComponentProps<typeof import('@astrojs/starlight/components').Icon>['name'];
			label: string;
			href: string;
		}[];
		locales?: Record<string, { label: string; lang?: string }>;
		isMultilingual: boolean;
	};
	export default config;
}

declare module 'virtual:starlight/components/MobileMenuFooter' {
	const MobileMenuFooter: typeof import('@astrojs/starlight/components/MobileMenuFooter.astro').default;
	export default MobileMenuFooter;
}
