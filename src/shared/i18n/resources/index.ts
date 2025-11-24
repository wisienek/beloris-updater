import { enTranslations } from "./en";
import { plTranslations } from "./pl";

export const resources = {
	en: enTranslations,
	pl: plTranslations,
} as const;

export type SupportedLanguage = keyof typeof resources;

declare module "i18next" {
	interface CustomTypeOptions {
		defaultNS: "translation";
		resources: (typeof resources)["pl"];
	}
}
