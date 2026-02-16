"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Leaf, Star } from "lucide-react";
import { categories, getMenuByCategory } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import {
  translateMenuDescription,
  translateMenuName,
} from "@/lib/menuTranslations";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const { language } = useLanguage();
  const isPl = language === "pl";

  const items = getMenuByCategory(activeCategory);
  const activeCat = categories.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Page Header */}
      <div className="bg-neutral-900 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-500">
              {isPl ? "Odkryj nasze menu" : "Discover our menu"}
            </p>
            <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              Menu
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Category Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? "bg-amber-600 text-white shadow-lg shadow-amber-600/20"
                  : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white"
              }`}
            >
              {isPl ? cat.namePl : cat.name}
            </button>
          ))}
        </div>

        {/* Category Description */}
        {activeCat && (
          <motion.div
            key={activeCat.id + "-desc"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-12 text-center"
          >
            <h2 className="font-heading mb-3 text-2xl font-bold text-white">
              {isPl ? activeCat.namePl : activeCat.name}
            </h2>
            <p className="mx-auto max-w-2xl text-neutral-400">
              {isPl ? activeCat.descriptionPl : activeCat.description}
            </p>
          </motion.div>
        )}

        {/* Menu Items List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-4xl"
          >
            <div className="divide-y divide-neutral-800">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="group flex items-start gap-4 py-5 transition-colors hover:bg-neutral-900/50 rounded-lg px-4 -mx-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-white">
                        {isPl ? item.name : translateMenuName(item.name)}
                      </h3>
                      {item.isBestseller && (
                        <span className="flex items-center gap-1 rounded bg-amber-600/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-400">
                          <Star size={10} className="fill-amber-400" />
                          {isPl ? "Hit" : "Hit"}
                        </span>
                      )}
                      {item.isNew && (
                        <span className="rounded bg-green-600/20 px-2 py-0.5 text-[10px] font-bold uppercase text-green-400">
                          New
                        </span>
                      )}
                      {item.isSpicy && (
                        <Flame size={14} className="text-red-500" />
                      )}
                      {item.isVegetarian && (
                        <Leaf size={14} className="text-green-500" />
                      )}
                    </div>
                    <p className="mt-1 text-sm text-neutral-500">
                      {isPl
                        ? item.description || item.descriptionPl
                        : translateMenuDescription(
                            item.description || item.descriptionPl || "",
                          )}
                      {item.pieces && (
                        <span className="ml-2 text-neutral-600">
                          ({item.pieces} {isPl ? "szt." : "pcs"})
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="shrink-0 pt-0.5">
                    <span className="text-lg font-bold text-amber-500">
                      {item.price.toFixed(2)} {isPl ? "zł" : "PLN"}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {items.length === 0 && (
              <p className="py-12 text-center text-neutral-500">
                {isPl
                  ? "Brak pozycji w tej kategorii."
                  : "No items in this category."}
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Legend */}
        <div className="mx-auto mt-16 max-w-4xl border-t border-neutral-800 pt-8">
          <div className="flex flex-wrap justify-center gap-6 text-xs text-neutral-500">
            <span className="flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              {isPl ? "Bestseller" : "Bestseller"}
            </span>
            <span className="flex items-center gap-1">
              <Flame size={12} className="text-red-500" />
              {isPl ? "Pikantne" : "Spicy"}
            </span>
            <span className="flex items-center gap-1">
              <Leaf size={12} className="text-green-500" />
              {isPl ? "Wegetariańskie" : "Vegetarian"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
