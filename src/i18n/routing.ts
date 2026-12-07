export const locales = ["pt-br", "en"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
    return locales.some((locale) => locale === value);
}

export function getHtmlLanguage(locale: Locale): string {
    return locale === "pt-br" ? "pt-BR" : "en";
}

export function localizedPath(locale: Locale, path: string) {
    const unlocalizedPath = path.replace(/^\/(?:pt-br|en)(?=\/|$)/, "") || "/";
    return `/${locale}${unlocalizedPath === "/" ? "" : unlocalizedPath}`;
}

export function unlocalizedPath(path: string) {
    return path.replace(/^\/(?:pt-br|en)(?=\/|$)/, "") || "/";
}
