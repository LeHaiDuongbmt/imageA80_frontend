"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ImageComparisonSlider from "./ImageComparisonSlider";

interface GalleryItem {
  id: string;
  title: string;
  style: string;
  beforeImage: string;
  afterImage: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "ocean",
    title: "Forest Cascade Retreat",
    style: "A hidden stream winding through dense forest, where textured rocks and flowing water are transformed into rich, painterly strokes full of depth and warmth.",
    beforeImage: "/images/nuidinh_before.jpg",
    afterImage: "/images/nuidinh_after.jpg",
  },
  {
    id: "city",
    title: "Golden Field Wanderer",
    style: "A solitary figure walks through glowing rice fields under dramatic skies, reinterpreted with vivid tones and expressive brushwork that amplify the scene’s emotion.",
    beforeImage: "/images/angiang_before.png",
    afterImage: "/images/angiang_after.jpg",
  },
  {
    id: "garden",
    title: "Wildflowers Under Open Skies",
    style: "Delicate roadside wildflowers sway beneath a vast blue sky, reimagined with vibrant hues and soft painterly textures that bring warmth and life to the quiet mountain landscape.",
    beforeImage: "/images/daklak_before.jpg",
    afterImage: "/images/daklak_after.jpg",
  },
  {
    id: "landscape",
    title: "River to the Sea",
    style: "A calm river leading toward the open sea, enriched with luminous colors and softened textures that evoke a peaceful, dreamlike transition between land and water.",
    beforeImage: "/images/quangbinh_before.jpg",
    afterImage: "/images/quangbinh_after.jpg",
  },
  {
    id: "portrait",
    title: "Emerald Stillness",
    style: "A tranquil pool surrounded by lush greenery, transformed into a soft, atmospheric painting where light, mist, and color blend into a serene natural escape.",
    beforeImage: "/images/caobang2_before.jpg",
    afterImage: "/images/caobang2_after.jpg",
  },
];

function GalleryCard({ item, index, featured = false }: { item: GalleryItem; index: number; featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group"
      data-design-id={`gallery-card-${item.id}`}
    >
      <div className="glass rounded-2xl p-3 hover:bg-white/[0.06] transition-all duration-500">
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
          <ImageComparisonSlider
            beforeImage={item.beforeImage}
            afterImage={item.afterImage}
            className="absolute inset-0 w-full h-full rounded-xl"
            enableMagnifier
            zoomScale={featured ? 5 : 4}
            lensSize={featured ? 50 : 40}
          />
        </div>
        <div className="mt-3 px-1 pb-1 flex items-center justify-between" data-design-id={`gallery-card-info-${item.id}`}>
          <div data-design-id={`gallery-card-text-${item.id}`}>
            <h3 className="text-sm font-medium text-white/90" data-design-id={`gallery-card-title-${item.id}`}>{item.title}</h3>
            <p className="text-xs text-white/30 mt-0.5" data-design-id={`gallery-card-style-${item.id}`}>{item.style}</p>
          </div>
          <div className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-widest text-purple-300/60 border border-purple-400/15" data-design-id={`gallery-card-badge-${item.id}`}>
            A80
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="relative py-28 px-4" data-design-id="gallery-section">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none" data-design-id="gallery-bg-effects">
        <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-[120px]" data-design-id="gallery-glow-1" />
        <div className="absolute bottom-[10%] right-[-5%] w-[350px] h-[350px] rounded-full bg-cyan-500/5 blur-[100px]" data-design-id="gallery-glow-2" />
      </div>

      <div ref={sectionRef} className="relative z-10 container mx-auto max-w-6xl" data-design-id="gallery-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
          data-design-id="gallery-header"
        >
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-purple-400/60 mb-4" data-design-id="gallery-label">Gallery</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4" data-design-id="gallery-title">
            <span className="text-white">Every Photo, a </span>
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Masterpiece</span>
          </h2>
          <p className="text-white/30 max-w-lg mx-auto text-sm sm:text-base" data-design-id="gallery-subtitle">
            Explore diverse styles and subjects transformed by Model A80.
            Drag each slider to compare, or hover to inspect pixel-level details.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-design-id="gallery-grid">
          {/* First large item */}
          <div className="md:col-span-2" data-design-id="gallery-featured-item">
            <GalleryCard item={galleryItems[0]} index={0} featured />
          </div>
          {/* Remaining items */}
          <GalleryCard item={galleryItems[1]} index={1} />
          <GalleryCard item={galleryItems[2]} index={2} />
          <GalleryCard item={galleryItems[3]} index={3} />
          <GalleryCard item={galleryItems[4]} index={4} />
        </div>
      </div>
    </section>
  );
}