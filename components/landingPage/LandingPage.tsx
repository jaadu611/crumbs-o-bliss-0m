import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import details from "@/config/details.json";
import HeroSection from "./HeroSection";
import Stats from "./Stats";
import VideoGallery from "./VideoGallery";
import CircularyGallery from "./CircularyGallery";
import FeaturedCollections from "./FeaturedCollections";
import VisitUs from "./VisitUs";
import BrandStory from "./BrandStory";
import Testimonials from "./Testimonials";

interface LandingPageProps {
  locale: string;
  bakeryGalleryItems: any[];
}

export function LandingPage({ locale, bakeryGalleryItems }: LandingPageProps) {
  const t = useTranslations();
  const brandTitle = t("about.title");
  const brandDescription = t("about.description");
  const heroTitle = t("items.title");
  const heroDescription = t("items.description");

  return (
    <div className="w-full overflow-x-hidden bg-background text-foreground font-sans selection:bg-(--highlight) selection:text-primary">
      {/* --- HERO SECTION --- */}
      <HeroSection
        locale={locale as "en" | "bn"}
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        cta={t("hero.cta")}
      />

      {/* --- STATS BAR --- */}
      <Stats />

      {/* --- VIDEO GALLERY --- */}
      <VideoGallery />

      {/* --- CIRCULAR GALLERY (Lazy Loaded via Dynamic Import) --- */}
      <CircularyGallery bakeryGalleryItems={bakeryGalleryItems} />

      {/* --- FEATURED COLLECTIONS --- */}
      <FeaturedCollections
        locale={locale as "en" | "bn"}
        title={heroTitle}
        description={heroDescription}
      />

      {/* --- TESTIMONIALS --- */}
      <Testimonials />

      {/* --- BRAND STORY --- */}
      <BrandStory
        locale={locale as "en" | "bn"}
        title={brandTitle}
        description={brandDescription}
      />

      {/* --- VISIT US --- */}
      <VisitUs locale={locale as "en" | "bn"} details={details} />
    </div>
  );
}
