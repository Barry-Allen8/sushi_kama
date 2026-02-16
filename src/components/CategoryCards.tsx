"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories, siteConfig } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export default function CategoryCards() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <section className="relative overflow-hidden bg-neutral-900 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-500">
            {isPl ? siteConfig.ingredientsSubtitlePl : siteConfig.ingredientsSubtitle}
          </p>
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {isPl ? siteConfig.ingredientsTitlePl : siteConfig.ingredientsTitle}
          </h2>
        </motion.div>

        {/* Category Cards - matching otosushi style */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link
                href={`/menu#${category.slug}`}
                className="block overflow-hidden rounded-lg bg-neutral-950"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={isPl ? category.namePl : category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/20" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading mb-2 text-xl font-bold text-white">
                    {isPl ? category.namePl : category.name}
                  </h3>
                  <p className="mb-3 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                    {isPl ? category.descriptionPl : category.description}
                  </p>
                  {category.priceFrom && (
                    <p className="text-sm font-semibold text-amber-500">
                      {isPl ? "od" : "from"} {category.priceFrom},00{" "}
                      {isPl ? "zł" : "PLN"}
                    </p>
                  )}
                  <span className="mt-4 inline-block text-sm font-medium text-amber-500 transition-colors group-hover:text-amber-400">
                    {isPl ? "czytaj więcej" : "read more"} →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
