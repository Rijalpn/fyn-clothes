"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const letterVariants = {
  hidden: { opacity: 0, y: 80, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.6 + i * 0.08,
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

function AnimatedWord({ word, baseDelay }: { word: string; baseDelay: number }) {
  return (
    <span className="inline-block overflow-hidden">
      {word.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={baseDelay + i}
          variants={letterVariants}
          initial="hidden"
          animate="visible"
          className="inline-block"
          style={{ perspective: "1000px" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-white/[0.02] blur-3xl" />

      <div className="relative z-10 text-center px-6">
        {/* FYN */}
        <h1 className="font-heading text-[clamp(5rem,18vw,14rem)] leading-[0.85] tracking-wider text-white">
          <AnimatedWord word="FYN" baseDelay={0} />
        </h1>

        {/* CLOTHES */}
        <h1 className="font-heading text-[clamp(3rem,12vw,9rem)] leading-[0.85] tracking-[0.2em] text-white mt-2">
          <AnimatedWord word="CLOTHES" baseDelay={4} />
        </h1>

        {/* Tagline */}
        <motion.div
          variants={lineVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.8 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <span className="h-px w-12 bg-white/30" />
          <p className="text-sm md:text-base tracking-[0.35em] uppercase text-gray-400 font-light">
            For Your Needs
          </p>
          <span className="h-px w-12 bg-white/30" />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://s.shopee.co.id/AUrZr4vrKz"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden bg-white px-10 py-4 text-sm font-bold tracking-widest uppercase text-black transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            <span className="relative z-10">Shop Now</span>
            <span className="absolute inset-0 bg-gray-200 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
          </a>
          <a
            href="#products"
            className="group flex items-center gap-2 border border-white/20 px-10 py-4 text-sm font-medium tracking-widest uppercase text-white transition-all duration-300 hover:border-white/50 hover:bg-white/5"
          >
            Explore
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-gray-500">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-gray-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
