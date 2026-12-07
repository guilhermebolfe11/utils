import "../globals.css";
import "swiper/swiper-bundle.css";
import "simplebar-react/dist/simplebar.min.css";
import { notFound } from "next/navigation";
import AppDocument from "../AppDocument";
import { siteMetadata } from "../siteMetadata";
import { isLocale, locales, type Locale } from "@/i18n/routing";

export const metadata = siteMetadata;
export const dynamicParams = false;

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export default async function LocaleRootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) notFound();

    const locale: Locale = localeParam;
    return (
        <AppDocument locale={locale}>
            {children}
        </AppDocument>
    );
}
