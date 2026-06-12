"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

const products = [
  {
    name: "Shadow Oversize Tee",
    price: "Rp 149.000",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop&q=80",
    tag: "Best Seller",
  },
  {
    name: "Midnight Hoodie",
    price: "Rp 249.000",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=750&fit=crop&q=80",
    tag: "New Drop",
  },
  {
    name: "Urban Graphic Crew",
    price: "Rp 189.000",
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=750&fit=crop&q=80",
    tag: "Limited",
  },
  {
    name: "Street Essential Tee",
    price: "Rp 129.000",
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop&q=80",
    tag: "Core",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function FeaturedProducts() {
  return (
    <section id="products" className="relative py-24 md:py-32 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-20"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gray-500 mb-3">
            Collection
          </p>
          <h2 className="font-heading text-5xl md:text-7xl tracking-wider text-white">
            Featured Drops
          </h2>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <motion.a
              key={product.name}
              href="https://s.shopee.co.id/AUrZr4vrKz"
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              className="group relative block"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-900">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/40" />

                {/* Tag */}
                <span className="absolute top-4 left-4 bg-white/10 backdrop-blur-sm px-3 py-1 text-[10px] tracking-widest uppercase text-white border border-white/10">
                  {product.tag}
                </span>

                {/* Shop button on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="flex items-center gap-2 bg-white px-6 py-3 text-xs font-bold tracking-widest uppercase text-black transition-transform duration-300 translate-y-4 group-hover:translate-y-0">
                    <ShoppingBag size={14} />
                    Shop Now
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="mt-4 space-y-1">
                <h3 className="text-sm font-medium tracking-wide text-white">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-400">{product.price}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <a
            href="https://s.shopee.co.id/AUrZr4vrKz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-white/20 px-12 py-4 text-sm font-medium tracking-widest uppercase text-white transition-all duration-300 hover:bg-white hover:text-black"
          >
            View All Products
          </a>
        </motion.div>
      </div>
    </section>
  );
}
