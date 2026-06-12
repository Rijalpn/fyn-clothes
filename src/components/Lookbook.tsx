"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=1000&fit=crop&q=80",
    alt: "Streetwear look 1",
  },
  {
    src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop&q=80",
    alt: "Streetwear look 2",
  },
  {
    src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=1000&fit=crop&q=80",
    alt: "Streetwear look 3",
  },
  {
    src: "https://images.unsplash.com/photo-1552334823-ca7a1b8e82e4?w=800&h=1000&fit=crop&q=80",
    alt: "Streetwear look 4",
  },
  {
    src: "https://images.unsplash.com/photo-1544441893-675973e31985?w=800&h=1000&fit=crop&q=80",
    alt: "Streetwear look 5",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=1000&fit=crop&q=80",
    alt: "Streetwear look 6",
  },
];

export default function Lookbook() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gray-500 mb-3">
            Lookbook
          </p>
          <h2 className="font-heading text-5xl md:text-7xl tracking-wider text-white">
            Street Gallery
          </h2>
        </motion.div>
      </div>

      {/* Horizontal scrolling gallery with parallax */}
      <div ref={containerRef} className="relative">
        <motion.div style={{ x }} className="flex gap-4 md:gap-6 pl-6 lg:pl-8">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative flex-shrink-0 w-[280px] md:w-[380px] lg:w-[440px] aspect-[3/4] overflow-hidden group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 280px, (max-width: 1024px) 380px, 440px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/20" />

              {/* Index number */}
              <span className="absolute bottom-4 right-4 font-heading text-6xl text-white/10 transition-colors duration-500 group-hover:text-white/30">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          ))}

          {/* Spacer for scroll */}
          <div className="flex-shrink-0 w-[20vw]" />
        </motion.div>
      </div>
    </section>
  );
}
