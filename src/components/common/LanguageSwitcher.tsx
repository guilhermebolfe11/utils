"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslate } from "@/i18n/LocaleProvider";
import { localizedPath, unlocalizedPath } from "@/i18n/routing";

export default function LanguageSwitcher() {
    const locale = useLocale();
    const t = useTranslate();
    const pathname = usePathname();
    const targetLocale = locale === "pt-br" ? "en" : "pt-br";
    const label = locale === "pt-br" ? t("language.switchToEnglish") : t("language.switchToPortuguese");
    const targetLabel = targetLocale === "en" ? "EN" : "PT-BR";

    return (
        <Link
            href={localizedPath(targetLocale, unlocalizedPath(pathname))}
            hrefLang={targetLocale === "pt-br" ? "pt-BR" : "en"}
            lang={targetLocale === "pt-br" ? "pt-BR" : "en"}
            aria-label={label}
            className="inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-gray-200 px-2 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
            {targetLabel}
        </Link>
    );
}
