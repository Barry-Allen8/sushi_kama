"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock, UtensilsCrossed } from "lucide-react";
import { siteConfig, openingHours, lunchHours } from "@/lib/data";
import { useLanguage } from "@/lib/language";

export default function Footer() {
  const { language } = useLanguage();
  const isPl = language === "pl";

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Opening Hours */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-500" />
              <h3 className="font-heading text-lg font-semibold text-white">
                {isPl ? "Godziny otwarcia" : "Opening hours"}
              </h3>
            </div>
            <ul className="space-y-3 text-sm">
              {openingHours.map((item) => (
                <li key={item.label}>
                  <span className="font-semibold text-neutral-300">
                    {isPl ? item.labelPl : item.label}
                  </span>
                  <br />
                  <span className="text-neutral-500">{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Lunch Hours */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <UtensilsCrossed className="h-5 w-5 text-amber-500" />
              <h3 className="font-heading text-lg font-semibold text-white">
                {isPl ? "Lunche" : "Lunch"}
              </h3>
            </div>
            <ul className="space-y-3 text-sm">
              {lunchHours.map((item) => (
                <li key={item.label}>
                  <span className="font-semibold text-neutral-300">
                    {isPl ? item.labelPl : item.label}
                  </span>
                  <br />
                  <span className="text-neutral-500">{item.hours}</span>
                </li>
              ))}
            </ul>
            <Link
              href={siteConfig.orderUrl}
              className="mt-6 inline-block rounded bg-amber-600 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-amber-500"
            >
              {isPl ? "Złóż zamówienie" : "Place an order"}
            </Link>
          </div>

          {/* Address */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-500" />
              <h3 className="font-heading text-lg font-semibold text-white">
                {isPl ? "Adres" : "Address"}
              </h3>
            </div>
            <address className="space-y-3 text-sm not-italic text-neutral-400">
              <p>
                {siteConfig.address}
                <br />
                {siteConfig.postalCode} {siteConfig.city}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-500" />
                <a
                  href={`tel:+48${siteConfig.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-amber-400"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-500" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-amber-400"
                >
                  {siteConfig.email}
                </a>
              </p>
            </address>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-neutral-800 p-2.5 text-neutral-400 transition-all hover:bg-amber-600 hover:text-white"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-neutral-800 p-2.5 text-neutral-400 transition-all hover:bg-amber-600 hover:text-white"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Legal / Brand */}
          <div>
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-3"
              aria-label={siteConfig.restaurantName}
            >
              <Image
                src="/img/kama-sushi-logo.svg"
                alt=""
                width={40}
                height={31}
                className="h-8 w-auto"
              />
              <Image
                src="/img/kama-sushi-title.svg"
                alt={siteConfig.restaurantName}
                width={153}
                height={45}
                className="h-5 w-auto"
              />
            </Link>
            <p className="mb-6 text-sm text-neutral-500">
              {isPl ? siteConfig.taglinePl : siteConfig.tagline}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#"
                  className="text-neutral-500 transition-colors hover:text-amber-400"
                >
                  {isPl ? "Polityka prywatności" : "Privacy policy"}
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-neutral-500 transition-colors hover:text-amber-400"
                >
                  {isPl ? "Regulamin" : "Terms & conditions"}
                </Link>
              </li>
            </ul>
            <p className="mt-8 text-xs text-neutral-600">
              © {new Date().getFullYear()} {siteConfig.restaurantName}.{" "}
              {isPl ? "Wszelkie prawa zastrzeżone." : "All rights reserved."}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
