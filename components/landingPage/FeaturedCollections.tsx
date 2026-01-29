import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { items } from "@/lib/items";

type FeaturedCollectionItem = (typeof items)[number];

interface FeaturedCollectionsProps {
  locale: "en" | "bn";
  title: string;
  description: string;
}

const featuredItems: FeaturedCollectionItem[] = items.filter((item) =>
  ["sourdough-bread", "macaron-assortment", "chocolate-croissant"].includes(
    item.slug,
  ),
);

const FeaturedCollections = ({
  locale,
  title,
  description,
}: FeaturedCollectionsProps) => {
  return (
    <section className="py-20 md:py-32 px-4 bg-linear-to-b from-(--feat-bg-start) to-(--feat-bg-end)">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="inline-block mb-6 px-4 py-1 bg-(--badge-bg) border border-(--badge-border) text-(--badge-text) text-xs font-bold uppercase tracking-[0.25em] rounded-full font-sans">
              Selected Works
            </span>
            <h2 className="text-4xl md:text-8xl font-black mb-6 text-(--text-heading-grad-from) font-serif">
              {title}
            </h2>
            <p className="text-xl md:text-2xl text-(--text-body-color) italic font-serif opacity-80">
              {description}
            </p>
          </div>

          <div>
            <Link
              href={`/${locale}/items`}
              className="group flex items-center gap-3 text-(--text-heading-grad-via) font-bold text-lg font-mono uppercase tracking-widest hover:text-primary transition-colors"
            >
              View Full Menu
              <span className="w-12 h-px bg-current group-hover:w-20 transition-all duration-300" />
              <ArrowRight className="w-5 h-5 group-hover:-rotate-45 transition-transform duration-300" />
            </Link>
          </div>
        </div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {featuredItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${locale}/items/${item.slug}`}
              className="group block h-full bg-(--lp-card-bg) rounded-4xl overflow-hidden border border-(--lp-card-border) hover:border-(--lp-card-border-hover) hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-4/5 relative overflow-hidden bg-background">
                <Image
                  src={item.image}
                  alt={locale === "en" ? item.name.en : item.name.bn}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 will-change-transform"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur text-(--text) font-bold px-4 py-1 rounded-full border border-border font-sans text-sm md:text-lg tracking-wider shadow-lg z-10">
                  ₹{item.price}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-(--text-heading-grad-from) font-serif group-hover:text-(--badge-icon) transition-colors">
                  {locale === "en" ? item.name.en : item.name.bn}
                </h3>
                <p className="text-(--text-body-color) line-clamp-2 text-base md:text-lg mb-6 font-serif opacity-80 leading-relaxed">
                  {locale === "en" ? item.description.en : item.description.bn}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-(--lp-card-border)">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 font-sans">
                    <span className="w-2 h-2 rounded-full bg-(--badge-icon)" />
                    {item.calories} Cal
                  </span>
                  <span className="text-xs md:text-sm font-bold text-(--badge-icon) uppercase tracking-widest group-hover:underline underline-offset-4 decoration-2 font-sans">
                    Details
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
