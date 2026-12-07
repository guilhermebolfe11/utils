"use client";

import React from "react";
import { IoStarOutline, IoRocketOutline, IoShieldCheckmarkOutline, IoCodeSlashOutline } from "react-icons/io5";
import Link from "next/link";
import { useFavorites } from "@/hooks/useFavorites";
import QuickAccessCard from "./QuickAccessCard";
import FeatureCard from "./FeatureCard";
import CategoryCard from "./CategoryCard";
import PrivacyBanner from "@/components/common/PrivacyBanner";
import { allTools, localizeTool, toolCategories } from "@/data/toolCatalog";
import { useLocale, useTranslate } from "@/i18n/LocaleProvider";
import { categoryDescription, categoryLabel } from "@/i18n/messages";
import { localizedPath } from "@/i18n/routing";

export default function HomeContent() {
    const { favorites, isLoaded } = useFavorites();
    const locale = useLocale();
    const t = useTranslate();
    const popularTools = allTools.filter((tool) => tool.popular);
    const favoriteTools = allTools.filter((tool) => favorites.includes(tool.path)).slice(0, 8);

    const features = [
        {
            icon: <IoShieldCheckmarkOutline className="text-3xl" />,
            title: t("home.privateTitle"),
            description: t("home.privateDescription")
        },
        {
            icon: <IoRocketOutline className="text-3xl" />,
            title: t("home.fastTitle"),
            description: t("home.fastDescription")
        }
    ];

    return (
        <>
        <div className="mb-6">
            <PrivacyBanner/>
        </div>
        <div className="grid grid-cols-12 gap-4 md:gap-6">
            {/* Hero Section */}
            <div className="col-span-12">
                <div className="rounded-2xl border border-gray-200 bg-linear-to-br from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 dark:border-gray-800 p-8 md:p-12">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 mb-6">
                            <IoCodeSlashOutline className="text-primary-600 dark:text-primary-400" />
                            <span>{t("home.eyebrow")}</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                            {t("home.title")}
                            <span className="block text-transparent bg-clip-text bg-linear-to-r from-primary-600 to-purple-600 dark:from-primary-400 dark:to-purple-400 mt-2">
                                {t("home.titleAccent")}
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                            {t("home.description")}
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link
                                href={localizedPath(locale, "/formatter/json")}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors font-medium shadow-lg hover:shadow-xl"
                            >
                                {t("home.getStarted")}
                                <IoRocketOutline className="text-xl" />
                            </Link>
                            <button
                                onClick={() => {
                                    window.dispatchEvent(new Event("open-tool-search"));
                                }}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
                            >
                                {t("home.searchTools")}
                                <kbd className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded">
                                    Ctrl/⌘ + K
                                </kbd>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Favorites Section */}
            {isLoaded && favoriteTools.length > 0 && (
                <div className="col-span-12">
                    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3 p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <IoStarOutline className="text-2xl text-warning-500" />
                            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                                {t("home.favorites")}
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {favoriteTools.map((tool) => {
                                const Icon = tool.icon;
                                return (
                                    <QuickAccessCard
                                        key={tool.path}
                                        name={localizeTool(locale, tool).name}
                                        path={localizedPath(locale, tool.path)}
                                        icon={<Icon />}
                                        description={localizeTool(locale, tool).description}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Popular Tools */}
            <div className="col-span-12">
                <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                            {t("home.popular")}
                        </h2>
                        <Link
                            href={localizedPath(locale, "/formatter/json")}
                            className="text-sm text-gray-500 dark:text-gray-400 hover:underline"
                        >
                            {t("home.viewAll")} →
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {popularTools.map((tool) => {
                            const Icon = tool.icon;
                            return (
                                <QuickAccessCard
                                    key={tool.path}
                                    name={localizeTool(locale, tool).name}
                                    path={localizedPath(locale, tool.path)}
                                    icon={<Icon />}
                                    description={localizeTool(locale, tool).description}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Categories */}
            <div className="col-span-12">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                    {t("home.categories")}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {toolCategories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <CategoryCard
                                key={category.id}
                                title={categoryLabel(locale, category.id)}
                                description={categoryDescription(locale, category.id)}
                                icon={<Icon className="text-4xl" />}
                                color={category.color}
                                tools={category.tools.map((tool) => ({
                                    ...localizeTool(locale, tool),
                                    path: localizedPath(locale, tool.path),
                                }))}
                                count={category.tools.length}
                            />
                        );
                    })}
                </div>
            </div>

            {/* Features */}
            <div className="col-span-12">
                <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3 p-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
                        {t("home.why")}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {features.map((feature) => (
                            <FeatureCard key={feature.title} {...feature} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="col-span-12">
                <div className="rounded-2xl border border-gray-200 bg-linear-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 dark:border-gray-800 p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold text-gray-500 dark:text-gray-400 mb-2">
                                {allTools.length}
                            </div>
                            <div className="text-gray-600 dark:text-gray-400 font-medium">
                                {t("home.toolCount")}
                            </div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-gray-500 dark:text-gray-400 mb-2">
                                100%
                            </div>
                            <div className="text-gray-600 dark:text-gray-400 font-medium">
                                {t("home.localProcessing")}
                            </div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-gray-500 dark:text-gray-400 mb-2">
                                0
                            </div>
                            <div className="text-gray-600 dark:text-gray-400 font-medium">
                                {t("home.accountsRequired")}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}