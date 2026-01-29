"use client";

import { Suspense } from "react";
import CircularGallery from "../CircularGallery";

interface CircularyGalleryProps {
  bakeryGalleryItems: any[];
}

const CircularyGallery = ({ bakeryGalleryItems }: CircularyGalleryProps) => {
  return (
    <div className="h-100 md:h-125 relative bg-linear-to-b from-background to-(--feat-bg-start) border-t border-border overflow-hidden">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            Loading Gallery...
          </div>
        }
      >
        <CircularGallery bend={2} items={bakeryGalleryItems} />
      </Suspense>
    </div>
  );
};

export default CircularyGallery;
