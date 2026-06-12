"use client";

import { motion } from "framer-motion";
import { MessageCircle, ShoppingBag } from "lucide-react";

function InstagramIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const links = [
  {
    label: "WhatsApp",
    sublabel: "Chat & Order",
    href: "https://wa.me/6285156057405",
    icon: MessageCircle,
    color: "hover:bg-green-600 hover:border-green-600",
    glow: "group-hover:shadow-[0_0_30px_rgba(37,211,102,0.2)]",
  },
  {
    label: "Shopee",
    sublabel: "Shop Online",
    href: "https://s.shopee.co.id/AUrZr4vrKz",
    icon: ShoppingBag,
    color: "hover:bg-orange-500 hover:border-orange-500",
    glow: "group-hover:shadow-[0_0_30px_rgba(238,77,45,0.2)]",
  },
  {
    label: "Instagram",
    sublabel: "Follow Us",
    href: "https://www.instagram.com/fynclothes",
    icon: InstagramIcon,
    color: "hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:border-purple-500",
    glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]",
  },
];

export default function CallToAction() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-gray-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gray-500 mb-3">
            Get Connected
          </p>
          <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-wider text-white mb-6">
            Ready To Cop?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-16 text-lg">
            Langsung hubungi kami via WhatsApp, belanja di Shopee, atau follow Instagram
            untuk update drop terbaru.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
        >
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              className={`group relative border border-white/10 bg-black/50 backdrop-blur-sm p-8 md:p-10 text-center transition-all duration-500 ${link.color} ${link.glow}`}
            >
              <link.icon
                size={32}
                className="mx-auto mb-4 text-white/60 transition-all duration-300 group-hover:text-white group-hover:scale-110"
              />
              <h3 className="font-heading text-2xl tracking-wider text-white mb-1">
                {link.label}
              </h3>
              <p className="text-xs tracking-widest uppercase text-gray-500 transition-colors duration-300 group-hover:text-white/70">
                {link.sublabel}
              </p>

              {/* Arrow indicator */}
              <div className="mt-6 flex items-center justify-center gap-2 text-white/0 transition-all duration-300 group-hover:text-white/60">
                <span className="text-xs tracking-widest uppercase">Open</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-sm"
                >
                  &rarr;
                </motion.span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
