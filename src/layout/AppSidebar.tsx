"use client";
import React, { useEffect, useRef, useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/context/SidebarContext";
import {IoChevronDown, IoEllipsisHorizontalOutline, IoHomeSharp, IoStar} from "react-icons/io5";
import {useFavorites} from "@/hooks/useFavorites";
import { localizeTool, toolCategories } from "@/data/toolCatalog";
import { useLocale, useTranslate } from "@/i18n/LocaleProvider";
import { localizedPath } from "@/i18n/routing";
import { categoryLabel } from "@/i18n/messages";

type NavItem = {
    name: string;
    icon: React.ReactNode;
    path?: string;
    new?: boolean;
    subItems?: { name: string; path: string;}[];
};

const AppSidebar: React.FC = () => {
    const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
    const pathname = usePathname();
    const locale = useLocale();
    const t = useTranslate();
    const navItems = useMemo<NavItem[]>(() => [
        {
            icon: <IoHomeSharp />,
            name: t("nav.home"),
            path: "/",
        },
        ...toolCategories.map((category) => {
            const Icon = category.icon;
            return {
                icon: <Icon />,
                name: categoryLabel(locale, category.id),
                subItems: category.tools.map((tool) => {
                    const localizedTool = localizeTool(locale, tool);
                    return { name: localizedTool.name, path: localizedTool.path };
                }),
            };
        }),
    ], [locale, t]);
    const iconSize = (!isExpanded && !isHovered && !isMobileOpen) ? 22 : 25;
    const [openSubmenu, setOpenSubmenu] = useState<{ type: "main" | "support" | "others"; index: number } | null>(null);
    const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
    const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const isActive = useCallback((path: string) => localizedPath(locale, path) === pathname, [locale, pathname]);
    const { isFavorite } = useFavorites();

    useEffect(() => {
        let submenuMatched = false;
        ["main", "support", "others"].forEach((menuType) => {
            navItems.forEach((nav, index) => {
                if (nav.subItems) {
                    nav.subItems.forEach((subItem) => {
                        if (isActive(subItem.path)) {
                            setOpenSubmenu({ type: menuType as "main" | "support" | "others", index });
                            submenuMatched = true;
                        }
                    });
                }
            });
        });
        if (!submenuMatched) setOpenSubmenu(null);
    }, [pathname, isActive, navItems]);

    useEffect(() => {
        if (openSubmenu !== null) {
            const key = `${openSubmenu.type}-${openSubmenu.index}`;
            if (subMenuRefs.current[key]) {
                setSubMenuHeight((prevHeights) => ({
                    ...prevHeights,
                    [key]: subMenuRefs.current[key]?.scrollHeight || 0,
                }));
            }
        }
    }, [openSubmenu]);

    const renderMenuItems = (
        navItems: NavItem[],
        menuType: "main" | "support" | "others"
    ) => (
        <ul className="flex flex-col gap-1">
            {navItems.map((nav, index) => {
                const submenuKey = `${menuType}-${index}`;
                const isSubmenuOpen = openSubmenu?.type === menuType && openSubmenu?.index === index;

                return (
                <li key={nav.name}>
                    {nav.subItems ? (
                        <>
                            <button
                                aria-expanded={isSubmenuOpen}
                                aria-controls={`${submenuKey}-submenu`}
                                onClick={() => handleSubmenuToggle(index, menuType)}
                                className={`menu-item group  ${isSubmenuOpen ? "menu-item-active" : "menu-item-inactive"} cursor-pointer ${!isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start"}`}
                            >
                                <span className={`${isSubmenuOpen ? "menu-item-icon-active" : "menu-item-icon-inactive"}`} style={{ fontSize: iconSize }}>
                                    {nav.icon}
                                </span>
                                {(isExpanded || isHovered || isMobileOpen) && (
                                    <span className={`menu-item-text`}>{nav.name}</span>
                                )}
                                {nav.new && (isExpanded || isHovered || isMobileOpen) && (
                                    <span className={`ml-auto absolute right-10 ${isSubmenuOpen ? "menu-dropdown-badge-active" : "menu-dropdown-badge-inactive"} menu-dropdown-badge`}>
                                        new
                                    </span>
                                )}
                                {(isExpanded || isHovered || isMobileOpen) && (
                                    <IoChevronDown className={`ml-auto w-5 h-5 transition-transform duration-200  ${isSubmenuOpen ? "rotate-180 text-brand-500" : ""}`} />
                                )}
                            </button>
                            <div
                                id={`${submenuKey}-submenu`}
                                ref={(el) => {
                            subMenuRefs.current[submenuKey] = el;
                                }}
                                style={{
                                    maxHeight:
                                isSubmenuOpen
                                    ? `${subMenuHeight[submenuKey] || 0}px`
                                            : "0px",
                                }}
                                className="overflow-hidden transition-all duration-300 ease-in-out"
                            >
                                <ul className="mt-2 flex flex-col gap-1 ps-[30px]">
                                    {nav.subItems.map((subItem) => (
                                        <li key={subItem.name}>
                                            <Link
                                                href={localizedPath(locale, subItem.path)}
                                                className={`menu-dropdown-item ${isActive(subItem.path) ? "menu-dropdown-item-active" : "menu-dropdown-item-inactive"}`}
                                            >
                                                <span className="flex-1">{subItem.name}</span>
                                                {isFavorite(subItem.path) && (
                                                    <IoStar className="h-4 w-4 text-warning-500 flex-shrink-0" />
                                                )}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    ) : (
                        nav.path && (
                            <Link
                                href={localizedPath(locale, nav.path)}
                                className={`menu-item group ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"}`}
                            >
                                <span className={`${isActive(nav.path) ? "menu-item-icon-active" : "menu-item-icon-inactive"}`} style={{ fontSize: iconSize }}>
                                    {nav.icon}
                                </span>
                                {(isExpanded || isHovered || isMobileOpen) && (
                                    <>
                                        <span className="menu-item-text flex-1">{nav.name}</span>
                                        {isFavorite(nav.path) && (
                                            <IoStar className="h-4 w-4 text-warning-500 flex-shrink-0" />
                                        )}
                                    </>
                                )}
                            </Link>
                        )
                    )}
                </li>
                );
            })}
        </ul>
    );

    useEffect(() => {
        // Check if the current path matches any submenu item
        let submenuMatched = false;
        ["main", "support", "others"].forEach((menuType) => {
            navItems.forEach((nav, index) => {
                if (nav.subItems) {
                    nav.subItems.forEach((subItem) => {
                        if (isActive(subItem.path)) {
                            setOpenSubmenu({
                                type: menuType as "main" | "support" | "others",
                                index,
                            });
                            submenuMatched = true;
                        }
                    });
                }
            });
        });

        // If no submenu item matches, close the open submenu
        if (!submenuMatched) {
            setOpenSubmenu(null);
        }
    }, [pathname, isActive, navItems]);

    useEffect(() => {
        // Set the height of the submenu items when the submenu is opened
        if (openSubmenu !== null) {
            const key = `${openSubmenu.type}-${openSubmenu.index}`;
            if (subMenuRefs.current[key]) {
                setSubMenuHeight((prevHeights) => ({
                    ...prevHeights,
                    [key]: subMenuRefs.current[key]?.scrollHeight || 0,
                }));
            }
        }
    }, [openSubmenu]);

    const handleSubmenuToggle = (
        index: number,
        menuType: "main" | "support" | "others"
    ) => {
        setOpenSubmenu((prevOpenSubmenu) => {
            if (
                prevOpenSubmenu &&
                prevOpenSubmenu.type === menuType &&
                prevOpenSubmenu.index === index
            ) {
                return null;
            }
            return { type: menuType, index };
        });
    };

    return (
        <aside
            className={`fixed  flex flex-col xl:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-full transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
                isExpanded || isMobileOpen
                    ? "w-[290px]"
                    : isHovered
                        ? "w-[290px]"
                        : "w-[90px]"
            }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        xl:translate-x-0`}
            onMouseEnter={() => !isExpanded && setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div
                className={`py-8 flex  ${
                    !isExpanded && !isHovered ? "xl:justify-center" : "justify-start"
                }`}
            >
            </div>
            <div className="flex flex-col overflow-y-auto  duration-300 ease-linear no-scrollbar">
                <nav aria-label={t("nav.menu")} className="mb-6">
                    <div className="flex flex-col gap-4">
                        <div>
                            <h2
                                className={`mb-4 text-xs uppercase flex leading-5 text-gray-400 ${
                                    !isExpanded && !isHovered
                                        ? "xl:justify-center"
                                        : "justify-start"
                                }`}
                            >
                                {isExpanded || isHovered || isMobileOpen ? (
                                    t("nav.menu")
                                ) : (
                                    <IoEllipsisHorizontalOutline  />
                                )}
                            </h2>
                            {renderMenuItems(navItems, "main")}
                        </div>
                    </div>
                </nav>
            </div>
        </aside>
    );
};

export default AppSidebar;
