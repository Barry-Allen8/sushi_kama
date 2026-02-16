"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  SendHorizonal,
} from "lucide-react";
import { siteConfig, openingHours, lunchHours } from "@/lib/data";
import { useLanguage } from "@/lib/language";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [submitState, setSubmitState] = useState<"idle" | "success">("idle");
  const { language } = useLanguage();
  const isPl = language === "pl";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = isPl
      ? `Formularz kontaktowy - ${siteConfig.restaurantName}`
      : `Contact form - ${siteConfig.restaurantName}`;
    const body = [
      `${isPl ? "Imię i nazwisko" : "Full name"}: ${formData.name}`,
      `Email: ${formData.email}`,
      `${isPl ? "Telefon" : "Phone"}: ${formData.phone || (isPl ? "Nie podano" : "Not provided")}`,
      "",
      `${isPl ? "Wiadomość" : "Message"}:`,
      formData.message,
    ].join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitState("success");
    setFormData(initialFormData);
  };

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
              {isPl ? "Napisz lub zadzwoń" : "Write or call us"}
            </p>
            <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
              {isPl ? "Kontakt" : "Contact"}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            {/* Address */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-amber-500" />
                <h3 className="font-heading text-lg font-semibold text-white">
                  {isPl ? "Adres" : "Address"}
                </h3>
              </div>
              <p className="text-neutral-400">
                {siteConfig.address}
                <br />
                {siteConfig.postalCode} {siteConfig.city}
              </p>
            </div>

            {/* Phone & Email */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Phone className="h-5 w-5 text-amber-500" />
                <h3 className="font-heading text-lg font-semibold text-white">
                  {isPl ? "Telefon i Email" : "Phone & Email"}
                </h3>
              </div>
              <p className="space-y-1 text-neutral-400">
                <a
                  href={`tel:+48${siteConfig.phone.replace(/\s/g, "")}`}
                  className="block transition-colors hover:text-amber-400"
                >
                  {siteConfig.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block transition-colors hover:text-amber-400"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>

            {/* Hours */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-500" />
                <h3 className="font-heading text-lg font-semibold text-white">
                  {isPl ? "Godziny otwarcia" : "Opening hours"}
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-neutral-400">
                {openingHours.map((item) => (
                  <li key={item.label} className="flex max-w-xs justify-between">
                    <span className="font-medium text-neutral-300">
                      {isPl ? item.labelPl : item.label}
                    </span>
                    <span>{item.hours}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-neutral-800 pt-4">
                <p className="mb-2 text-sm font-semibold text-amber-500">
                  {isPl ? "Lunche" : "Lunch"}
                </p>
                {lunchHours.map((item) => (
                  <p key={item.label} className="text-sm text-neutral-400">
                    {isPl ? item.labelPl : item.label}: {item.hours}
                  </p>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-heading mb-3 text-lg font-semibold text-white">
                {isPl ? "Znajdź nas" : "Find us"}
              </h3>
              <div className="flex gap-3">
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-neutral-800 px-4 py-2.5 text-sm text-neutral-400 transition-all hover:bg-amber-600 hover:text-white"
                >
                  <Facebook size={18} />
                  Facebook
                </a>
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-neutral-800 px-4 py-2.5 text-sm text-neutral-400 transition-all hover:bg-amber-600 hover:text-white"
                >
                  <Instagram size={18} />
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8"
            >
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-amber-500">
                {isPl ? "Formularz kontaktowy" : "Contact form"}
              </p>
              <h2 className="font-heading mb-6 text-2xl font-semibold text-white">
                {isPl ? "Napisz do nas" : "Send us a message"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-sm font-medium text-neutral-300"
                  >
                    {isPl ? "Imię i nazwisko" : "Full name"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, name: event.target.value }))
                    }
                    className="w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-amber-500"
                    placeholder={isPl ? "Jan Kowalski" : "John Smith"}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block text-sm font-medium text-neutral-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(event) =>
                        setFormData((prev) => ({ ...prev, email: event.target.value }))
                      }
                      className="w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-amber-500"
                      placeholder={
                        isPl ? "email@przyklad.pl" : "email@example.com"
                      }
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1 block text-sm font-medium text-neutral-300"
                    >
                      {isPl ? "Telefon" : "Phone"}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(event) =>
                        setFormData((prev) => ({ ...prev, phone: event.target.value }))
                      }
                      className="w-full rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-amber-500"
                      placeholder="+48 000 000 000"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-sm font-medium text-neutral-300"
                  >
                    {isPl ? "Wiadomość" : "Message"}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(event) =>
                      setFormData((prev) => ({ ...prev, message: event.target.value }))
                    }
                    className="w-full resize-y rounded-md border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-amber-500"
                    placeholder={
                      isPl
                        ? "Napisz, w czym możemy pomóc..."
                        : "Tell us how we can help..."
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-600 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-amber-500"
                >
                  {isPl ? "Wyślij wiadomość" : "Send message"}
                  <SendHorizonal size={16} />
                </button>
              </form>

              <p className="mt-4 text-xs text-neutral-500">
                {isPl
                  ? "Po kliknięciu przycisku otworzy się Twój program pocztowy z gotową wiadomością."
                  : "After clicking the button, your email client will open with a ready message."}
              </p>
              {submitState === "success" && (
                <p className="mt-2 text-sm text-amber-400">
                  {isPl
                    ? "Dziękujemy! Uzupełniliśmy treść wiadomości do wysłania."
                    : "Thank you! We have prepared your message for sending."}
                </p>
              )}
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-lg"
            >
              <div className="relative aspect-[4/3] w-full bg-neutral-800">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2400.1!2d18.0084!3d53.1235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDA3JzI0LjYiTiAxOMKwMDAnMzAuMiJF!5e0!3m2!1spl!2spl!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sushi Kama Bydgoszcz location"
                  className="absolute inset-0"
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-neutral-800/50 opacity-0 transition-opacity hover:opacity-0">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-2 h-8 w-8 text-amber-500" />
                    <p className="text-neutral-400">{siteConfig.address}</p>
                    <p className="text-neutral-400">
                      {siteConfig.postalCode} {siteConfig.city}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
