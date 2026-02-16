"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, Clock, MapPin, CreditCard, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { useLanguage } from "@/lib/language";

const features = [
  {
    icon: Truck,
    title: {
      en: "Door-to-door delivery",
      pl: "Dostawa pod drzwi",
    },
    description: {
      en: "We deliver sushi across Bydgoszcz. Order online or by phone.",
      pl: "Dostarczamy sushi na terenie Bydgoszczy. Zamów online lub telefonicznie.",
    },
  },
  {
    icon: Clock,
    title: {
      en: "Fast fulfillment",
      pl: "Szybka realizacja",
    },
    description: {
      en: "Average delivery time is 30-45 minutes. Pickup orders are ready in 15-20 minutes.",
      pl: "Średni czas dostawy to 30-45 minut. Zamówienia na wynos realizujemy w 15-20 minut.",
    },
  },
  {
    icon: MapPin,
    title: {
      en: "Pickup",
      pl: "Odbiór osobisty",
    },
    description: {
      en: "Order by phone or online and pick up your order at our restaurant.",
      pl: "Zamów telefonicznie lub online i odbierz gotowe zamówienie w naszej restauracji.",
    },
  },
  {
    icon: CreditCard,
    title: {
      en: "Convenient payment",
      pl: "Wygodna płatność",
    },
    description: {
      en: "Pay cash on pickup, by card, or online through our ordering system.",
      pl: "Płatność gotówką przy odbiorze, kartą lub online przez nasz system zamówień.",
    },
  },
];

export default function DeliveryPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  const steps = [
    {
      step: "01",
      title: {
        en: "Choose your dishes",
        pl: "Wybierz dania",
      },
      desc: {
        en: "Browse our menu and choose your favorites.",
        pl: "Przejrzyj nasze menu i wybierz ulubione pozycje.",
      },
    },
    {
      step: "02",
      title: {
        en: "Place your order",
        pl: "Złóż zamówienie",
      },
      desc: {
        en: "Call us or order through the online system.",
        pl: "Zadzwoń do nas lub zamów przez system online.",
      },
    },
    {
      step: "03",
      title: {
        en: "Pick up or wait for delivery",
        pl: "Odbierz lub czekaj na dostawę",
      },
      desc: {
        en: "Pick up in person or wait for the courier at your address.",
        pl: "Przyjdź po odbiór lub poczekaj na kuriera pod wskazanym adresem.",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="bg-neutral-900 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-500">
              {isPl ? "Zamawianie" : "Ordering"}
            </p>
            <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              {isPl ? "Zamówienia i Dostawa" : "Orders & Delivery"}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title.en}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-6 text-center"
            >
              <feature.icon className="mx-auto mb-4 h-10 w-10 text-amber-500" />
              <h3 className="font-heading mb-2 text-lg font-bold text-white">
                {isPl ? feature.title.pl : feature.title.en}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                {isPl ? feature.description.pl : feature.description.en}
              </p>
            </motion.div>
          ))}
        </div>

        {/* How to order */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="font-heading mb-12 text-center text-3xl font-bold text-white">
            {isPl ? "Jak zamówić?" : "How to order?"}
          </h2>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-8">
              {steps.map((item) => (
                <div key={item.step} className="flex items-start gap-6">
                  <span className="font-heading text-4xl font-bold text-amber-600/30">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold text-white">
                      {isPl ? item.title.pl : item.title.en}
                    </h3>
                    <p className="text-neutral-400">
                      {isPl ? item.desc.pl : item.desc.en}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 rounded-lg bg-neutral-900 p-12 text-center"
        >
          <Phone className="mx-auto mb-4 h-12 w-12 text-amber-500" />
          <h3 className="font-heading mb-2 text-2xl font-bold text-white">
            {isPl ? "Zamów teraz" : "Order now"}
          </h3>
          <p className="mb-8 text-neutral-400">
            {isPl
              ? "Zadzwoń lub zamów online — czekamy na Twoje zamówienie!"
              : "Call us or order online. We are ready for your order!"}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={`tel:+48${siteConfig.phone.replace(/\s/g, "")}`}
              className="rounded bg-amber-600 px-8 py-3 font-semibold uppercase tracking-wider text-white transition-all hover:bg-amber-500"
            >
              {siteConfig.phone}
            </a>
            <Link
              href="/menu"
              className="rounded border border-neutral-700 px-8 py-3 font-semibold uppercase tracking-wider text-white transition-all hover:border-amber-500 hover:text-amber-400"
            >
              {isPl ? "Zobacz menu" : "See menu"}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
