import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
	locales: ["mk", "en"],
	defaultLocale: "mk",
	localePrefix: "always",
	pathnames: {
		"/": "/",
		"/about": {
			mk: "/za-nas",
			en: "/about",
		},
		"/contact": {
			mk: "/kontakt",
			en: "/contact",
		},
	},
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];
