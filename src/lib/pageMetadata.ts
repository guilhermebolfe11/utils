import type { Metadata } from "next";
import { allTools, localizeTool } from "@/data/toolCatalog";
import { isLocale, localizedPath, type Locale } from "@/i18n/routing";

type MetadataParams = {
    params: Promise<{ locale: string }>;
};

function localeAlternates(locale: Locale, path: string) {
    return {
        canonical: localizedPath(locale, path),
        languages: {
            "pt-BR": localizedPath("pt-br", path),
            en: localizedPath("en", path),
        },
    };
}

export function createToolMetadata(path: string) {
    return async function generateMetadata({ params }: MetadataParams): Promise<Metadata> {
        const { locale: localeParam } = await params;
        if (!isLocale(localeParam)) return {};

        const locale: Locale = localeParam;
        const tool = allTools.find((item) => item.path === path);
        if (!tool) return {};

        const localizedTool = localizeTool(locale, tool);
        const description = locale === "pt-br"
            ? `${localizedTool.description}. Use grátis no navegador, sem precisar criar uma conta.`
            : `${localizedTool.description}. Free to use in your browser, with no account required.`;
        const canonical = localizedPath(locale, path);

        return {
            title: localizedTool.name,
            description,
            alternates: localeAlternates(locale, path),
            openGraph: {
                type: "website",
                locale: locale === "pt-br" ? "pt_BR" : "en_US",
                title: `${localizedTool.name} | Utils`,
                description,
                url: canonical,
            },
        };
    };
}

export async function createHomeMetadata({ params }: MetadataParams): Promise<Metadata> {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) return {};

    const locale: Locale = localeParam;
    const title = locale === "pt-br"
        ? "Ferramentas online gratuitas para desenvolvedores"
        : "Free online developer tools";
    const description = locale === "pt-br"
        ? "Formate JSON, gere UUIDs, converta Base64 e compare textos com ferramentas online gratuitas, rápidas e fáceis de usar."
        : "Format JSON, generate UUIDs, convert Base64, and compare text with free, fast, easy-to-use online developer tools.";
    const canonical = localizedPath(locale, "/");

    return {
        title,
        description,
        alternates: localeAlternates(locale, "/"),
        openGraph: {
            type: "website",
            locale: locale === "pt-br" ? "pt_BR" : "en_US",
            title: `${title} | Utils`,
            description,
            url: canonical,
        },
    };
}
