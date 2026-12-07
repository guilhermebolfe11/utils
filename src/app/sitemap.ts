import { MetadataRoute } from "next";
import { allTools } from "@/data/toolCatalog";
import { localizedPath, locales } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const home = {
        "pt-BR": `${SITE_URL}${localizedPath("pt-br", "/")}`,
        en: `${SITE_URL}${localizedPath("en", "/")}`,
    };

    return [
        ...locales.map((locale) => ({
            url: `${SITE_URL}${localizedPath(locale, "/")}`,
            alternates: { languages: home },
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 1,
        })),
        ...locales.flatMap((locale) => allTools.map((tool) => ({
            url: `${SITE_URL}${localizedPath(locale, tool.path)}`,
            alternates: {
                languages: {
                    "pt-BR": `${SITE_URL}${localizedPath("pt-br", tool.path)}`,
                    en: `${SITE_URL}${localizedPath("en", tool.path)}`,
                },
            },
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: tool.sitemapPriority,
        }))),
    ];
}
