"use client";

import { createContext, useCallback, useContext } from "react";
import type { Locale } from "@/i18n/routing";
import { messages, type MessageKey } from "@/i18n/messages";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({
    locale,
    children,
}: {
    locale: Locale;
    children: React.ReactNode;
}) {
    return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
    return useContext(LocaleContext);
}

export function useTranslate() {
    const locale = useLocale();
    return useCallback((key: MessageKey) => messages[locale][key], [locale]);
}
