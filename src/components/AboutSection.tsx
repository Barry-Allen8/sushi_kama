"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig, IMG } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export default function AboutSection() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] overflow-hidden rounded-lg"
          >
            <Image
              src={IMG.about}
              alt="Sushi Kama restaurant"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950/50 to-transparent" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-500">
              {isPl ? siteConfig.aboutTitlePl : siteConfig.aboutTitle}
            </p>
            <h2 className="font-heading mb-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {isPl
                ? `Witaj w ${siteConfig.restaurantName}`
                : `Welcome to ${siteConfig.restaurantName}`}
            </h2>
            <p className="mb-4 leading-relaxed text-neutral-400">
              {isPl ? siteConfig.aboutTextPl : siteConfig.aboutText}
            </p>
            <p className="mb-8 leading-relaxed text-neutral-500">
              {isPl
                ? siteConfig.aboutTextExtendedPl
                : siteConfig.aboutTextExtended}
            </p>
            <Link
              href="/o-nas"
              className="inline-block rounded bg-amber-600 px-6 py-3 font-semibold uppercase tracking-wider text-white transition-all hover:bg-amber-500"
            >
              {isPl ? "Czytaj więcej" : "Read more"}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
