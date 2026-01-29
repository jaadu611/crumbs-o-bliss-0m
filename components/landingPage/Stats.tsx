"use client";

import { motion } from "framer-motion";
import { Award, ChefHat, Clock, Leaf } from "lucide-react";

const Stats = () => {
  return (
    <section className="py-12 md:py-16 bg-(--lp-card-bg) border-y border-(--lp-card-border) relative z-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { icon: Leaf, label: "100% Organic" },
          { icon: Clock, label: "Wood Fired" },
          { icon: ChefHat, label: "Hand Crafted" },
          { icon: Award, label: "Master Chefs" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center gap-4 group"
          >
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-background flex items-center justify-center border border-(--badge-border) shadow-lg">
              <stat.icon className="w-6 h-6 md:w-8 md:h-8 text-(--badge-icon)" />
            </div>
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-(--text-body-color) font-sans group-hover:text-(--badge-text) transition-colors">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
