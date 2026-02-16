"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Flame, Leaf, Star, Sparkles } from "lucide-react";
import { categories, menuItems, type MenuItem } from "@/lib/data";
import {
    translateMenuName,
    translateMenuDescription,
} from "@/lib/menuTranslations";
import { useLanguage } from "@/lib/language";
import { useCart } from "@/lib/CartContext";

function MenuItemCard({
    item,
    isPl,
    onAdd,
}: {
    item: MenuItem;
    isPl: boolean;
    onAdd: () => void;
}) {
    const name = isPl ? item.name : translateMenuName(item.name);
    const desc = isPl
        ? item.description
        : translateMenuDescription(item.description);

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3 }}
            className="group relative flex items-start justify-between gap-4 rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 transition-colors hover:border-neutral-700 hover:bg-neutral-900"
        >
            <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-white sm:text-base">
                        {name}
                    </h3>
                    {item.isBestseller && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-600/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
                            <Star size={10} /> Bestseller
                        </span>
                    )}
                    {item.isNew && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                            <Sparkles size={10} /> {isPl ? "Nowość" : "New"}
                        </span>
                    )}
                    {item.isSpicy && (
                        <Flame size={14} className="text-red-400" />
                    )}
                    {item.isVegetarian && (
                        <Leaf size={14} className="text-green-400" />
                    )}
                </div>
                <p className="mb-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                    {desc}
                </p>
                {item.pieces && (
                    <span className="text-xs text-neutral-500">
                        {item.pieces} {isPl ? "szt." : "pcs"}
                    </span>
                )}
            </div>

            <div className="flex flex-shrink-0 flex-col items-end gap-2">
                <span className="text-base font-bold text-amber-400 sm:text-lg">
                    {item.price.toFixed(2)} zł
                </span>
                <button
                    onClick={onAdd}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-600 text-white shadow-lg shadow-amber-600/20 transition-all hover:bg-amber-500 hover:scale-110 active:scale-95"
                    aria-label={isPl ? `Dodaj ${name}` : `Add ${name}`}
                >
                    <Plus size={18} />
                </button>
            </div>
        </motion.div>
    );
}

export default function OrderMenu() {
    const { language } = useLanguage();
    const isPl = language === "pl";
    const { addItem } = useCart();
    const [activeCategory, setActiveCategory] = useState(categories[0].id);
    const [searchQuery, setSearchQuery] = useState("");
    const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("data-category-id");
                        if (id) setActiveCategory(id);
                    }
                }
            },
            {
                root: container,
                rootMargin: "-20% 0px -60% 0px",
                threshold: 0,
            }
        );

        Object.values(sectionRefs.current).forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToCategory = (categoryId: string) => {
        setActiveCategory(categoryId);
        const el = sectionRefs.current[categoryId];
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const handleAddItem = (item: MenuItem) => {
        addItem({
            menuItemId: item.id,
            name: item.name,
            price: item.price,
            pieces: item.pieces,
        });
    };

    const filteredCategories = categories.map((cat) => {
        const items = menuItems.filter((item) => {
            if (item.categoryId !== cat.id) return false;
            if (!searchQuery) return true;
            const q = searchQuery.toLowerCase();
            const nameMatch = item.name.toLowerCase().includes(q);
            const engName = translateMenuName(item.name).toLowerCase();
            const engMatch = engName.includes(q);
            return nameMatch || engMatch;
        });
        return { ...cat, items };
    });

    const hasResults = filteredCategories.some((c) => c.items.length > 0);

    return (
        <div className="flex h-[calc(100vh-80px)] flex-col bg-neutral-950 lg:flex-row">
            {/* Search bar (mobile/top) */}
            <div className="border-b border-neutral-800 bg-neutral-950 p-3 lg:hidden">
                <div className="relative">
                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                    />
                    <input
                        type="text"
                        placeholder={isPl ? "Szukaj w menu..." : "Search menu..."}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600"
                    />
                </div>
            </div>

            {/* Sidebar */}
            <aside className="hidden w-64 flex-shrink-0 overflow-y-auto border-r border-neutral-800 bg-neutral-950 lg:block">
                {/* Search bar (desktop) */}
                <div className="sticky top-0 z-10 bg-neutral-950 p-4">
                    <div className="relative">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                        />
                        <input
                            type="text"
                            placeholder={isPl ? "Szukaj w menu..." : "Search menu..."}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600"
                        />
                    </div>
                </div>
                <nav className="px-2 pb-4">
                    {categories.map((cat) => {
                        const count = menuItems.filter(
                            (i) => i.categoryId === cat.id
                        ).length;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => scrollToCategory(cat.id)}
                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${activeCategory === cat.id
                                        ? "bg-amber-600/10 font-semibold text-amber-400"
                                        : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                                    }`}
                            >
                                <span>{isPl ? cat.namePl : cat.name}</span>
                                <span className="text-xs text-neutral-600">{count}</span>
                            </button>
                        );
                    })}
                </nav>
            </aside>

            {/* Mobile category bar */}
            <div className="flex overflow-x-auto border-b border-neutral-800 bg-neutral-950 px-3 py-2 lg:hidden">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => scrollToCategory(cat.id)}
                        className={`mr-2 flex-shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${activeCategory === cat.id
                                ? "bg-amber-600 text-white"
                                : "bg-neutral-800 text-neutral-400 hover:text-white"
                            }`}
                    >
                        {isPl ? cat.namePl : cat.name}
                    </button>
                ))}
            </div>

            {/* Menu items */}
            <div
                ref={scrollContainerRef}
                className="flex-1 overflow-y-auto pb-28"
            >
                <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
                    {!hasResults && (
                        <div className="py-20 text-center text-neutral-500">
                            {isPl
                                ? "Nie znaleziono pozycji w menu"
                                : "No menu items found"}
                        </div>
                    )}
                    {filteredCategories.map(
                        (cat) =>
                            cat.items.length > 0 && (
                                <section
                                    key={cat.id}
                                    ref={(el) => {
                                        sectionRefs.current[cat.id] = el;
                                    }}
                                    data-category-id={cat.id}
                                    className="mb-10"
                                >
                                    <div className="sticky top-0 z-10 mb-4 bg-neutral-950/95 py-2 backdrop-blur-sm">
                                        <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                                            {isPl ? cat.namePl : cat.name}
                                        </h2>
                                        <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
                                            {isPl ? cat.descriptionPl : cat.description}
                                        </p>
                                    </div>
                                    <div className="space-y-3">
                                        {cat.items.map((item) => (
                                            <MenuItemCard
                                                key={item.id}
                                                item={item}
                                                isPl={isPl}
                                                onAdd={() => handleAddItem(item)}
                                            />
                                        ))}
                                    </div>
                                </section>
                            )
                    )}
                </div>
            </div>
        </div>
    );
}
