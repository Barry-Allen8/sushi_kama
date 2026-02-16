"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  const isPl = language === "pl";
  const orderLabel = isPl ? "Zamów online" : "Order online";
  const menuButtonLabel = isPl ? "Otwórz menu" : "Toggle menu";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-neutral-950/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center"
          aria-label={siteConfig.restaurantName}
        >
          <Image
            src="/img/sushi-kama-logo-stacked.svg"
            alt={`${siteConfig.restaurantName} logo`}
            width={170}
            height={54}
            className="h-10 w-auto transition-opacity group-hover:opacity-90 sm:h-12"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-amber-400"
                    : "text-neutral-300 hover:text-amber-400"
                }`}
              >
                {isPl ? link.labelPl : link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-x-4 -bottom-1 h-0.5 bg-amber-500"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden overflow-hidden rounded border border-neutral-700 sm:flex">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                !isPl
                  ? "bg-amber-600 text-white"
                  : "bg-transparent text-neutral-300 hover:text-white"
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("pl")}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                isPl
                  ? "bg-amber-600 text-white"
                  : "bg-transparent text-neutral-300 hover:text-white"
              }`}
              aria-label="Przełącz na polski"
            >
              PL
            </button>
          </div>

          <Link
            href={siteConfig.orderUrl}
            className="hidden rounded bg-amber-600 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-500 hover:shadow-lg hover:shadow-amber-600/20 sm:inline-block"
          >
            {orderLabel}
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded p-2 text-white hover:text-amber-400 xl:hidden"
            aria-label={menuButtonLabel}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-neutral-800 bg-neutral-950 xl:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-6">
              <div className="mb-3 flex overflow-hidden rounded border border-neutral-700">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`flex-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    !isPl
                      ? "bg-amber-600 text-white"
                      : "bg-transparent text-neutral-300 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("pl")}
                  className={`flex-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isPl
                      ? "bg-amber-600 text-white"
                      : "bg-transparent text-neutral-300 hover:text-white"
                  }`}
                >
                  PL
                </button>
              </div>

              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-wider transition-colors ${
                      isActive
                        ? "bg-amber-600/10 text-amber-400"
                        : "text-neutral-300 hover:bg-neutral-800 hover:text-white"
                    }`}
                  >
                    {isPl ? link.labelPl : link.label}
                  </Link>
                );
              })}
              <Link
                href={siteConfig.orderUrl}
                className="mt-4 rounded bg-amber-600 px-4 py-3 text-center text-sm font-bold uppercase tracking-wider text-white"
              >
                {orderLabel}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
