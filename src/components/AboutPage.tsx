"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig, IMG } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export default function AboutPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Page Header */}
      <div className="relative overflow-hidden bg-neutral-900 py-20">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${IMG.hero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/80 to-neutral-900" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-500">
              {isPl ? "Poznaj nas lepiej" : "Get to know us better"}
            </p>
            <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              {isPl ? "O Nas" : "About us"}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left - Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={IMG.about}
                alt="Sushi Kama interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
              <Image
                src={IMG.about2}
                alt="Sushi preparation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* Right - Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-heading mb-6 text-3xl font-bold text-white sm:text-4xl">
              {isPl
                ? `Witaj w ${siteConfig.restaurantName}`
                : `Welcome to ${siteConfig.restaurantName}`}
            </h2>
            <p className="mb-6 leading-relaxed text-neutral-400">
              {isPl ? siteConfig.aboutTextPl : siteConfig.aboutText}
            </p>
            <p className="mb-6 leading-relaxed text-neutral-400">
              {isPl
                ? siteConfig.aboutTextExtendedPl
                : siteConfig.aboutTextExtended}
            </p>
            <p className="leading-relaxed text-neutral-400">
              {isPl
                ? "Stosujemy mnóstwo warzyw, świeżych ziół oraz owoców morza, które dostarczają oprócz kulinarnych wrażeń również pełną gamę składników odżywczych. Unikalny klimat miejsca sprawia, że każdy znajdzie tam coś dla siebie!"
                : "We use plenty of vegetables, fresh herbs and seafood that deliver not only great flavor, but also a full range of nutrients. The unique atmosphere makes everyone feel at home."}
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-neutral-800 pt-12">
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-amber-500">4.9</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">
                  {isPl ? "Ocena Google" : "Google rating"}
                </p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-amber-500">85+</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">
                  {isPl ? "Opinii" : "Reviews"}
                </p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-amber-500">50+</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">
                  {isPl ? "Pozycji w menu" : "Menu items"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
