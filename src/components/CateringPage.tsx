"use client";

import { motion } from "framer-motion";
import { Users, PartyPopper, Building, Gift } from "lucide-react";
import { siteConfig, IMG } from "@/lib/data";
import { useLanguage } from "@/lib/language";

const cateringOptions = [
  {
    icon: Building,
    title: {
      en: "Business meetings",
      pl: "Spotkania firmowe",
    },
    description: {
      en: "Planning a business meeting or conference? We deliver fresh sushi sets straight to your office.",
      pl: "Organizujesz spotkanie firmowe lub konferencję? Dostarczymy świeże sushi i zestawy prosto do Twojego biura.",
    },
  },
  {
    icon: PartyPopper,
    title: {
      en: "Parties & events",
      pl: "Imprezy i eventy",
    },
    description: {
      en: "Sushi catering for birthdays, anniversaries and themed events. We build sets to match your guest count.",
      pl: "Sushi catering na urodziny, rocznice, imprezy tematyczne. Tworzymy zestawy dopasowane do liczby gości.",
    },
  },
  {
    icon: Users,
    title: {
      en: "Weddings",
      pl: "Wesela",
    },
    description: {
      en: "Add an oriental touch to your wedding. Live sushi station with our sushi masters.",
      pl: "Dodaj orientalny akcent do swojego wesela. Stacja sushi na żywo z naszymi sushimasterami.",
    },
  },
  {
    icon: Gift,
    title: {
      en: "Gift sets",
      pl: "Zestawy na prezent",
    },
    description: {
      en: "Looking for an original gift? Sushi sets in elegant packaging are a perfect choice.",
      pl: "Szukasz oryginalnego prezentu? Zestawy sushi z eleganckim opakowaniem to idealny wybór.",
    },
  },
];

export default function CateringPage() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="relative overflow-hidden bg-neutral-900 py-20">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${IMG.catering})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/80 to-neutral-900" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-500">
              {isPl ? "Zamów catering" : "Order catering"}
            </p>
            <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              Catering
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Options */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="font-heading mb-4 text-3xl font-bold text-white">
            {isPl ? "Sushi na każdą okazję" : "Sushi for every occasion"}
          </h2>
          <p className="mx-auto max-w-2xl text-neutral-400">
            {isPl
              ? "Oferujemy profesjonalny catering sushi. Skontaktuj się z nami, aby omówić szczegóły i skomponować idealny zestaw."
              : "We offer professional sushi catering. Contact us to discuss details and build your perfect set."}
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {cateringOptions.map((option, index) => (
            <motion.div
              key={option.title.en}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-8"
            >
              <option.icon className="mb-4 h-10 w-10 text-amber-500" />
              <h3 className="font-heading mb-3 text-xl font-bold text-white">
                {isPl ? option.title.pl : option.title.en}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                {isPl ? option.description.pl : option.description.en}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-lg bg-neutral-900 p-12 text-center"
        >
          <h3 className="font-heading mb-4 text-2xl font-bold text-white">
            {isPl ? "Zainteresowany?" : "Interested?"}
          </h3>
          <p className="mb-8 text-neutral-400">
            {isPl
              ? "Skontaktuj się z nami telefonicznie lub mailowo. Przygotujemy ofertę dopasowaną do Twoich potrzeb."
              : "Contact us by phone or email. We will prepare an offer tailored to your needs."}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={`tel:+48${siteConfig.phone.replace(/\s/g, "")}`}
              className="rounded bg-amber-600 px-8 py-3 font-semibold uppercase tracking-wider text-white transition-all hover:bg-amber-500"
            >
              {isPl ? "Zadzwoń" : "Call"}: {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded border border-neutral-700 px-8 py-3 font-semibold uppercase tracking-wider text-white transition-all hover:border-amber-500 hover:text-amber-400"
            >
              {isPl ? "Napisz do nas" : "Email us"}
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
