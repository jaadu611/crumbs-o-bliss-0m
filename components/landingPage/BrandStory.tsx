"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award } from "lucide-react";

interface BrandStoryProps {
  locale: "en" | "bn";
  title: string;
  description: string;
}

const BrandStory = ({ locale, title, description }: BrandStoryProps) => {
  return (
    <section className="relative py-24 md:py-40 px-4 bg-linear-to-br from-(--brand-bg-start) via-(--brand-bg-via) to-(--brand-bg-end) text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <Award className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-8 md:mb-10 text-(--badge-icon) animate-pulse" />
        <h2 className="text-4xl md:text-8xl font-black mb-8 md:mb-10 font-serif text-white leading-tight">
          {title}
        </h2>
        <p className="text-2xl md:text-6xl mb-10 md:mb-16 font-light text-white/90 italic font-serif leading-normal">
          "{description}"
        </p>
        <Link
          href={`/${locale}/about`}
          className="inline-block px-10 py-4 md:px-14 md:py-5 bg-white text-(--brand-bg-start) font-bold rounded-full hover:scale-105 transition-transform uppercase tracking-[0.2em] font-sans shadow-[0_0_40px_rgba(255,255,255,0.3)]"
        >
          Read Our Philosophy
        </Link>
      </motion.div>
    </section>
  );
};

export default BrandStory;
