"use client";

import { motion } from "framer-motion";
import Image from "next/image";
const HeroSectionImage = () => {
  return (
    <motion.div className="mt-16 md:mt-24 flex justify-center">
      <div className="relative w-64 h-64 md:w-96 md:h-96 animate-blob-float">
        <Image
          src="/icon.png"
          alt="Artisan Bread"
          fill
          priority
          className="object-contain drop-shadow-2xl"
        />
      </div>
    </motion.div>
  );
};

export default HeroSectionImage;
