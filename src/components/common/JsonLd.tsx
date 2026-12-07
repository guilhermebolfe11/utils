import { SITE_URL } from "@/lib/site";

interface JsonLdProps {
    type: "WebSite" | "WebApplication" | "SoftwareApplication";
    name: string;
    description: string;
    url?: string;
}

export default function JsonLd({ type, name, description, url }: JsonLdProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": type,
        name,
        description,
        url: url || SITE_URL,
        ...(type === "WebApplication" && {
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any",
            offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
            },
            browserRequirements: "Requires JavaScript. Requires HTML5.",
        }),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
