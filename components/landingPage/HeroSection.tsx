import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import HeroSectionImage from "./HeroSectionImage";

type HeroSectionProps = {
  locale: "en" | "bn";
  title: string;
  subtitle: string;
  cta: string;
};

const HeroSection = ({ locale, title, subtitle, cta }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center px-4 overflow-hidden bg-linear-to-br from-(--hero-bg-start) via-(--hero-bg-via) to-(--hero-bg-end)">
      {/* Background blobs (static, no animation) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-100 h-100 md:w-125 md:h-125 bg-(--blob-1) rounded-full blur-[100px] opacity-40" />
        <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 md:w-150 md:h-150 bg-(--blob-2) rounded-full blur-[120px] opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto text-center pt-10">
        {/* Badge */}
        <div className="flex justify-center mb-8 md:mb-10">
          <div className="inline-flex items-center gap-3 px-6 py-2 md:px-8 md:py-3 rounded-full bg-(--badge-bg) border border-(--badge-border) text-(--badge-text) text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold shadow-xl">
            <Star className="w-3 h-3 md:w-4 md:h-4 text-(--badge-icon)" />
            <span>{cta}</span>
          </div>
        </div>

        {/* Heading */}
        <div className="relative inline-block mb-6 md:mb-8">
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-black text-balance bg-clip-text text-transparent bg-linear-to-r from-(--text-heading-grad-from) via-(--text-heading-grad-via) to-(--text-heading-grad-to) tracking-tighter leading-[0.9]">
            {title}
          </h1>
          <span className="absolute -top-8 -right-4 md:-top-12 md:-right-16 text-3xl md:text-5xl text-(--divider-color) italic rotate-12 hidden md:block">
            Est. 2024
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-lg md:text-3xl text-(--text-body-color) mb-10 md:mb-16 max-w-4xl mx-auto italic">
          {subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
          <Link
            href={`/${locale}/items`}
            className="relative px-10 py-4 md:px-12 md:py-5 bg-linear-to-r from-(--btn-primary-start) to-(--btn-primary-end) text-white font-bold rounded-full shadow-2xl w-full sm:w-auto flex items-center justify-center gap-3 uppercase tracking-widest"
          >
            Shop Collection
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href={`/${locale}/about`}
            className="px-10 py-4 md:px-12 md:py-5 border-2 border-(--badge-border) rounded-full uppercase tracking-widest w-full sm:w-auto text-center"
          >
            Our Story
          </Link>
        </div>

        {/* Image */}
        <HeroSectionImage />
      </div>
    </section>
  );
};

export default HeroSection;
