import { ImageResponse } from "next/og";
import OpenGraphCard from "@/components/common/OpenGraphCard";
import { isLocale, type Locale } from "@/i18n/routing";

export const alt = "Utils — Online Utilities";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale: localeParam } = await params;
    const locale: Locale = isLocale(localeParam) ? localeParam : "en";
    return new ImageResponse(<OpenGraphCard locale={locale} />, size);
}
