"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export default function ReviewsSection() {
  const [page, setPage] = useState(0);
  const { language } = useLanguage();
  const isPl = language === "pl";
  const perPage = 3;
  const totalPages = Math.ceil(reviews.length / perPage);

  const visible = reviews.slice(page * perPage, (page + 1) * perPage);

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-500">
            {isPl ? "Opinie" : "Reviews"}
          </p>
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            {isPl ? "Co o Nas piszą" : "What people say about us"}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {visible.map((review) => (
              <div
                key={review.id}
                className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-6"
              >
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < review.rating
                          ? "fill-amber-500 text-amber-500"
                          : "text-neutral-700"
                      }
                    />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-neutral-300">
                  {isPl ? review.textPl ?? review.text : review.text}
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {review.author}
                    </p>
                    <p className="text-xs text-neutral-500">{review.date}</p>
                  </div>
                  <span className="text-xs text-neutral-600">
                    {review.source}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="rounded-full bg-neutral-800 p-2 text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
              aria-label={isPl ? "Poprzednia strona opinii" : "Previous reviews page"}
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-sm text-neutral-500">
              {page + 1} / {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page === totalPages - 1}
              className="rounded-full bg-neutral-800 p-2 text-neutral-400 transition-colors hover:text-white disabled:opacity-30"
              aria-label={isPl ? "Następna strona opinii" : "Next reviews page"}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
