"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-gray-950 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-gray-500 mb-3">
              Our Story
            </p>
            <h2 className="font-heading text-5xl md:text-7xl tracking-wider text-white mb-8">
              Born From<br />The Streets
            </h2>
            <div className="space-y-6 text-gray-400 leading-relaxed max-w-lg">
              <p>
                FYN Clothes lahir dari semangat streetwear yang autentik. Setiap
                desain kami adalah pernyataan identitas — bold, berani, dan tanpa
                kompromi. Kami percaya bahwa pakaian bukan sekadar penutup tubuh,
                tapi kanvas ekspresi diri.
              </p>
              <p>
                Dengan teknik sablon premium dan material berkualitas tinggi, kami
                menghadirkan pakaian yang tidak hanya terlihat bagus tapi juga
                tahan waktu. Dari jalanan hingga ke panggung, FYN selalu ada
                untuk menemani langkahmu.
              </p>
              <p className="text-white font-medium">
                For Your Needs. For Your Expression. For You.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-12">
              {[
                { value: "500+", label: "Happy Customers" },
                { value: "50+", label: "Designs" },
                { value: "100%", label: "Premium Quality" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-3xl md:text-4xl text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs tracking-widest uppercase text-gray-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1000&fit=crop&q=80"
                alt="FYN Clothes brand story"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-6 -left-6 bg-black border border-white/10 px-8 py-6">
              <p className="font-heading text-2xl tracking-wider text-white">EST. 2024</p>
              <p className="text-xs tracking-widest uppercase text-gray-500 mt-1">
                Streetwear Sablon
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
