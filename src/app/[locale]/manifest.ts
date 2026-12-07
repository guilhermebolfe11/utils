import type { MetadataRoute } from "next";
import { getHtmlLanguage, isLocale, type Locale } from "@/i18n/routing";

export default async function manifest({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<MetadataRoute.Manifest> {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) {
        throw new Error(`Unsupported manifest locale: ${localeParam}`);
    }

    const locale: Locale = localeParam;
    const isPortuguese = locale === "pt-br";

    return {
        lang: getHtmlLanguage(locale),
        name: isPortuguese ? "Utils — Ferramentas online" : "Utils — Online Tools",
        short_name: "Utils",
        description: isPortuguese
            ? "Ferramentas online gratuitas para formatar, gerar e converter dados."
            : "Free online tools to format, generate, and convert data.",
        start_url: `/${locale}`,
        scope: `/${locale}`,
        display: "standalone",
        background_color: "#344054",
        theme_color: "#344054",
        icons: [
            {
                src: "/icon.svg",
                sizes: "any",
                type: "image/svg+xml",
            },
        ],
    };
}
