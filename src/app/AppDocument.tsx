import { Outfit } from "next/font/google";
import { SidebarProvider } from "@/context/SidebarContext";
import { ThemeProvider } from "@/context/ThemeContext";
import JsonLd from "@/components/common/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getHtmlLanguage, type Locale } from "@/i18n/routing";

const outfit = Outfit({
    subsets: ["latin"],
});

export default function AppDocument({
    children,
    locale,
}: {
    children: React.ReactNode;
    locale: Locale;
}) {
    const siteName = locale === "pt-br"
        ? "Utils — Ferramentas online para desenvolvedores"
        : "Utils — Free Online Developer Tools";
    const siteDescription = locale === "pt-br"
        ? "Ferramentas online gratuitas para formatar JSON, gerar UUIDs, converter Base64 e comparar textos."
        : "Free online tools to format JSON, generate UUIDs, convert Base64, and compare text.";

    return (
        <html lang={getHtmlLanguage(locale)} suppressHydrationWarning>
            <body className={`${outfit.className} dark:bg-gray-900`} suppressHydrationWarning>
                <JsonLd
                    type="WebSite"
                    name={siteName}
                    description={siteDescription}
                />
                <JsonLd
                    type="WebApplication"
                    name="Utils"
                    description={siteDescription}
                />
                <ThemeProvider>
                    <SidebarProvider>
                        <LocaleProvider locale={locale}>{children}</LocaleProvider>
                    </SidebarProvider>
                </ThemeProvider>
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
