"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  return (
    <section className="py-20 md:py-32 px-4 bg-background">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto text-center mb-16 md:mb-20"
      >
        <h2 className="text-5xl md:text-8xl font-black mb-6 text-(--text-heading-grad-from) font-sans opacity-20 select-none">
          TESTIMONIALS
        </h2>
        <div className="-mt-12 md:-mt-16 relative z-10">
          <h3 className="text-3xl md:text-5xl font-bold font-serif text-foreground">
            Customer Love
          </h3>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {[
          {
            name: "Priya Sharma",
            role: "Food Blogger",
            quote:
              "The truffle pizza here is absolutely divine. A masterpiece of flavors.",
            rating: 5,
          },
          {
            name: "Rahul Mehta",
            role: "Local Chef",
            quote:
              "Finally, an authentic bakery that respects traditional methods. Truly exceptional.",
            rating: 5,
          },
          {
            name: "Anita Desai",
            role: "Regular Customer",
            quote:
              "I drive 30 minutes just for their red velvet cake. It's that good.",
            rating: 5,
          },
        ].map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-(--lp-card-bg) p-8 md:p-10 rounded-4xl border border-(--lp-card-border) hover:border-(--highlight) shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
          >
            <Quote className="absolute top-8 right-8 w-12 h-12 md:w-16 md:h-16 text-(--badge-icon) opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="flex gap-1 mb-6 md:mb-8">
              {[...Array(t.rating)].map((_, j) => (
                <Star
                  key={j}
                  className="w-4 h-4 fill-(--badge-icon) text-(--badge-icon)"
                />
              ))}
            </div>
            <p className="text-(--text-body-color) text-lg md:text-xl mb-8 leading-relaxed italic font-serif relative z-10">
              "{t.quote}"
            </p>
            <div>
              <p className="font-bold text-(--badge-text) text-lg md:text-xl font-serif">
                {t.name}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-sans mt-1">
                {t.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
