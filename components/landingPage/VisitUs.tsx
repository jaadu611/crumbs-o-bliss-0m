"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, Coffee, Instagram } from "lucide-react";

interface VisitUsDetails {
  location: {
    address: string;
  };
}

interface VisitUsProps {
  locale: "en" | "bn";
  details: VisitUsDetails;
}

const VisitUs = ({ locale, details }: VisitUsProps) => {
  return (
    <section className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block mb-6 px-4 py-1 bg-(--badge-bg) text-(--badge-text) text-xs font-bold uppercase tracking-[0.2em] rounded-full font-mono border border-(--badge-border)">
            Visit Us
          </div>
          <h2 className="text-4xl md:text-7xl font-black mb-10 text-(--text-heading-grad-from) font-serif">
            Experience the Taste
          </h2>

          <div className="space-y-8 md:space-y-10 mb-12 text-(--text-body-color)">
            {/* Address */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-(--badge-icon) transition-colors shrink-0">
                <MapPin className="w-6 h-6 text-foreground group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="font-bold text-foreground text-xl font-serif mb-1">
                  Sarisha, West Bengal
                </p>
                <p className="font-sans text-lg opacity-80">
                  {details.location.address}
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-(--badge-icon) transition-colors shrink-0">
                <Clock className="w-6 h-6 text-foreground group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="font-bold text-foreground text-xl font-serif mb-1">
                  Open Daily
                </p>
                <p className="font-sans text-lg opacity-80">
                  09:00 AM - 09:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <Link
              href={`/${locale}/contact`}
              className="px-10 py-4 bg-linear-to-r from-(--btn-primary-start) to-(--btn-primary-end) text-white font-bold rounded-full font-sans uppercase tracking-widest hover:opacity-90 shadow-lg text-center"
            >
              Get Directions
            </Link>
            <Link
              href="https://instagram.com/crumbsobliss_official"
              className="px-10 py-4 rounded-full border-2 border-(--badge-text) text-(--badge-text) font-bold font-sans uppercase tracking-widest hover:bg-(--badge-text) hover:text-white transition-all flex items-center justify-center gap-2 text-center"
            >
              <Instagram className="w-5 h-5" /> Follow Us
            </Link>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-100 md:h-150 rounded-[3rem] overflow-hidden border-8 border-(--lp-card-border) shadow-2xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
            alt="Bakery interior"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-linear-to-t from-(--brand-bg-end) via-transparent to-transparent opacity-90" />
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white max-w-sm">
            <Coffee className="w-8 h-8 md:w-10 md:h-10 mb-4 md:mb-6 text-(--badge-icon)" />
            <p className="text-3xl md:text-5xl font-bold font-serif italic leading-tight">
              Fresh Slices &<br />
              Sweet Delights
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisitUs;
