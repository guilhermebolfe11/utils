import { getHtmlLanguage, isLocale, locales, type Locale } from "@/i18n/routing";

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ locale: string }> },
) {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) {
        return new Response("Unsupported manifest locale", { status: 404 });
    }

    const locale: Locale = localeParam;
    const isPortuguese = locale === "pt-br";
    const manifest = {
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

    return new Response(JSON.stringify(manifest), {
        headers: {
            "Content-Type": "application/manifest+json; charset=utf-8",
        },
    });
}
