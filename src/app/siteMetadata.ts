import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const siteMetadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${SITE_NAME} — Free Online Developer Tools`,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: [
        "developer tools", "online tools", "JSON formatter", "UUID generator",
        "Base64 encoder", "Base64 decoder", "URL encoder", "URL decoder",
        "hash generator", "SHA-256", "diff checker", "YAML converter",
        "lorem ipsum generator", "software engineer utilities",
    ],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    openGraph: {
        type: "website",
        locale: "en_US",
        siteName: SITE_NAME,
        title: `${SITE_NAME} — Free Online Developer Tools`,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
    },
    twitter: {
        card: "summary_large_image",
        title: `${SITE_NAME} — Free Online Developer Tools`,
        description: SITE_DESCRIPTION,
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};
