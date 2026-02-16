"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig, IMG } from "@/lib/data";
import { useLanguage } from "@/lib/language";

const slides = [
  {
    image: IMG.hero,
    title: {
      en: "Welcome to",
      pl: "Witaj w",
    },
    highlight: {
      en: siteConfig.restaurantName,
      pl: siteConfig.restaurantName,
    },
    subtitle: {
      en: "Experience the best Japanese cuisine in Bydgoszcz",
      pl: "Doświadcz najlepszej kuchni japońskiej w Bydgoszczy",
    },
  },
  {
    image: IMG.hero2,
    title: {
      en: "Fresh ingredients",
      pl: "Świeże składniki",
    },
    highlight: {
      en: "Top quality",
      pl: "Najwyższa jakość",
    },
    subtitle: {
      en: "Every day we prepare sushi from premium ingredients",
      pl: "Codziennie przygotowujemy sushi ze składników najwyższej jakości",
    },
  },
  {
    image: IMG.hero3,
    title: {
      en: "Order online",
      pl: "Zamów online",
    },
    highlight: {
      en: "Delivery & takeaway",
      pl: "Dostawa i na wynos",
    },
    subtitle: {
      en: "Fast delivery or pickup. Place your order now!",
      pl: "Szybka dostawa lub odbiór osobisty – zamów teraz!",
    },
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const { language } = useLanguage();
  const isPl = language === "pl";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const go = (dir: number) =>
    setCurrent((prev) => (prev + dir + slides.length) % slides.length);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-3 text-sm uppercase tracking-[0.4em] text-amber-400">
                {isPl ? slides[current].title.pl : slides[current].title.en}
              </p>
              <h1 className="mb-6 flex justify-center">
                <Image
                  src="/img/sushi-kama-title.svg"
                  alt={siteConfig.restaurantName}
                  width={390}
                  height={115}
                  className="h-auto w-[220px] sm:w-[280px] md:w-[340px] lg:w-[390px]"
                  priority
                />
              </h1>
              <p className="mb-10 text-lg text-neutral-300 sm:text-xl">
                {isPl
                  ? slides[current].subtitle.pl
                  : slides[current].subtitle.en}
              </p>
            </motion.div>
          </AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Link
              href="/menu"
              className="rounded bg-amber-600 px-8 py-3.5 font-semibold uppercase tracking-wider text-white transition-all hover:bg-amber-500 hover:shadow-lg hover:shadow-amber-600/20"
            >
              {isPl ? "Menu" : "Menu"}
            </Link>
            <Link
              href={siteConfig.orderUrl}
              className="rounded border border-white/30 px-8 py-3.5 font-semibold uppercase tracking-wider text-white transition-all hover:border-amber-400 hover:text-amber-400"
            >
              {isPl ? "Zamów online" : "Order online"}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => go(-1)}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-3 text-white/70 backdrop-blur-sm transition-all hover:bg-black/50 hover:text-white"
        aria-label={isPl ? "Poprzedni slajd" : "Previous slide"}
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-3 text-white/70 backdrop-blur-sm transition-all hover:bg-black/50 hover:text-white"
        aria-label={isPl ? "Następny slajd" : "Next slide"}
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-8 bg-amber-500" : "w-2 bg-white/40"
            }`}
            aria-label={`${isPl ? "Slajd" : "Slide"} ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
