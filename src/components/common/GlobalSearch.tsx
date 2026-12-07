"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { IoSearchOutline, IoCloseOutline } from "react-icons/io5";
import {useFavorites} from "@/hooks/useFavorites";
import ToolButton from "@/components/common/ToolButton";
import { allTools, localizeTool } from "@/data/toolCatalog";
import { useLocale, useTranslate } from "@/i18n/LocaleProvider";
import { categoryLabel } from "@/i18n/messages";
import { localizedPath } from "@/i18n/routing";

interface GlobalSearchProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const { favorites, isLoaded } = useFavorites();
    const locale = useLocale();
    const t = useTranslate();

    const results = useMemo(() => {
        if (!isLoaded) return [];

        if (!query.trim()) {
            // Separate favorites from other tools
            const favoriteTools = allTools.filter(tool => favorites.includes(tool.path));
            const otherTools = allTools.filter(tool => !favorites.includes(tool.path));
            return [...favoriteTools, ...otherTools].map((tool) => localizeTool(locale, tool));
        }

        const searchQuery = query.toLowerCase();
        return allTools
            .filter((tool) => {
                const localizedTool = localizeTool(locale, tool);
                return localizedTool.name.toLowerCase().includes(searchQuery) ||
                    tool.name.toLowerCase().includes(searchQuery) ||
                    tool.keywords.some(k => k.toLowerCase().includes(searchQuery)) ||
                    categoryLabel(locale, tool.category).toLowerCase().includes(searchQuery);
            })
            .map((tool) => localizeTool(locale, tool));
    }, [query, favorites, isLoaded, locale]);

    // Resetar selectedIndex quando results mudar
    useEffect(() => {
        setSelectedIndex(0);
    }, [results]);

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        document.body.style.overflow = "hidden";
        setQuery("");
        const focusFrame = window.requestAnimationFrame(() => inputRef.current?.focus());

        return () => {
            window.cancelAnimationFrame(focusFrame);
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus();
        };
    }, [isOpen]);

    const handleSelect = (path: string) => {
        router.push(localizedPath(locale, path));
        onClose();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            if (results.length > 0) {
                setSelectedIndex(prev => (prev + 1) % results.length);
            }
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (results.length > 0) {
                setSelectedIndex(prev => (prev - 1 + results.length) % results.length);
            }
        } else if (e.key === "Enter" && results.length > 0) {
            e.preventDefault();
            handleSelect(results[selectedIndex].path);
        }
    };

    const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Escape") {
            onClose();
            return;
        }

        if (e.key !== "Tab") return;

        const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements?.length) {
            e.preventDefault();
            return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    };

    if (!isOpen) return null;

    const favoriteResults = results.filter(tool => favorites.includes(tool.path));
    const nonFavoriteResults = results.filter(tool => !favorites.includes(tool.path));

    return (
        <div className="fixed inset-0 z-99999 flex items-start justify-center sm:items-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Modal */}
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="global-search-title"
                onKeyDown={handleDialogKeyDown}
                className="relative w-full max-w-2xl mx-4 mt-4 sm:mt-0 sm:mx-auto animate-in slide-in-from-top-4 duration-200"
            >
                <div className="rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900 max-h-[calc(100vh-2rem)] sm:max-h-[80vh] flex flex-col">
                    {/* Search Input */}
                    <div className="flex items-center gap-3 border-b border-gray-200 p-4 dark:border-gray-800 shrink-0">
                        <h2 id="global-search-title" className="sr-only">{t("search.title")}</h2>
                        <IoSearchOutline className="h-5 w-5 shrink-0 text-gray-400" />
                        <input
                            ref={inputRef}
                            aria-label={t("search.title")}
                            type="text"
                            placeholder={t("search.placeholder")}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="flex-1 bg-transparent text-gray-900 outline-none placeholder:text-gray-400 dark:text-white"
                            autoComplete="off"
                        />
                        {query && (
                            <button
                                onClick={() => setQuery("")}
                                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 shrink-0"
                                aria-label={t("search.clear")}
                            >
                                <IoCloseOutline className="h-5 w-5" />
                            </button>
                        )}
                    </div>

                    {/* Results */}
                    <p className="sr-only" role="status" aria-live="polite">
                        {!isLoaded
                            ? t("search.loading")
                            : results.length === 0
                                ? t("search.noResults")
                                : `${results.length} ${results.length === 1 ? t("search.result") : t("search.results")}. ${t("search.selection")}: ${results[selectedIndex]?.name || ""}`}
                    </p>
                    <div className="overflow-y-auto flex-1 custom-scrollbar">
                        {!isLoaded ? (
                            <div className="p-8 text-center" aria-hidden="true">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
                            </div>
                        ) : results.length === 0 ? (
                            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                                {t("search.noResults")}: &quot;{query}&quot;
                            </div>
                        ) : (
                            <div className="p-2">
                                {/* Show favorites section only when there's no search query and there are favorites */}
                                {!query && favoriteResults.length > 0 && (
                                    <>
                                        <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            ⭐ {t("search.favorites")}
                                        </div>
                                        {favoriteResults.map((tool, index) => (
                                            <ToolButton
                                                key={tool.path}
                                                tool={tool}
                                                index={index}
                                                isSelected={index === selectedIndex}
                                                isFavorite={true}
                                                onSelect={handleSelect}
                                            />
                                        ))}

                                        {nonFavoriteResults.length > 0 && (
                                            <div className="px-3 py-2 mt-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                🛠️ {t("search.allTools")}
                                            </div>
                                        )}
                                    </>
                                )}

                                {/* Resultados normais ou de busca */}
                                {(query ? results : nonFavoriteResults).map((tool, baseIndex) => {
                                    const adjustedIndex = query ? baseIndex : baseIndex + favoriteResults.length;
                                    return (
                                        <ToolButton
                                            key={tool.path}
                                            tool={tool}
                                            index={adjustedIndex}
                                            isSelected={adjustedIndex === selectedIndex}
                                            isFavorite={favorites.includes(tool.path)}
                                            onSelect={handleSelect}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end border-t border-gray-200 p-2 dark:border-gray-800">
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label={t("search.close")}
                            className="rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                        >
                            {t("search.close")}
                        </button>
                    </div>

                    {/* Footer */}
                    <div className="hidden sm:block border-t border-gray-200 p-3 dark:border-gray-800 shrink-0">
                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                    <kbd className="rounded border border-gray-200 px-1.5 py-0.5 dark:border-gray-700">↑</kbd>
                                    <kbd className="rounded border border-gray-200 px-1.5 py-0.5 dark:border-gray-700">↓</kbd>
                                    {t("search.navigate")}
                                </span>
                                <span className="flex items-center gap-1">
                                    <kbd className="rounded border border-gray-200 px-1.5 py-0.5 dark:border-gray-700">↵</kbd>
                                    {t("search.select")}
                                </span>
                            </div>
                            <kbd className="rounded border border-gray-200 px-2 py-1 dark:border-gray-700">
                                ESC
                            </kbd>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}