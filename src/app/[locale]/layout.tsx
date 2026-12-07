import "../globals.css";
import "swiper/swiper-bundle.css";
import "simplebar-react/dist/simplebar.min.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppDocument from "../AppDocument";
import { siteMetadata } from "../siteMetadata";
import { isLocale, locales, localizedPath, type Locale } from "@/i18n/routing";

export const dynamicParams = false;

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale: localeParam } = await params;
    if (!isLocale(localeParam)) notFound();

    return {
        ...siteMetadata,
        manifest: localizedPath(localeParam, "/manifest.webmanifest"),
    };
}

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
