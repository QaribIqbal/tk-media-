"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Working with TK Media felt effortless. They transformed our fragmented digital present into a structured legacy within months.",
    author: "Elena Rossi",
    brand: "Luxury Atelier",
    rating: 5,
  },
  {
    quote: "Finally, an agency that understands the architecture of a brand, not just the surface visuals. Our organic growth surpassed all expectations.",
    author: "Julian Vance",
    brand: "Vance & Co",
    rating: 5,
  },
  {
    quote: "A rare combination of strategic intellect and high-end artistic execution. TK Media is now our permanent growth partner.",
    author: "Sarah Chen",
    brand: "Horizon Wellness",
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-40 px-6 bg-[#050505] relative cursor-default">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-32 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">Client Voices</span>
          <h2 className="text-5xl md:text-7xl font-serif">Endorsed <span className="luxury-gradient-text">Excellence.</span></h2>
          <div className="w-20 h-[1px] bg-gold mx-auto opacity-50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-16 bg-white/[0.02] rounded-[3rem] border border-white/10 hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-700 flex flex-col justify-between group"
            >
              <div className="absolute top-10 right-10 text-gold opacity-5 group-hover:opacity-10 transition-opacity duration-700">
                <Quote size={80} fill="currentColor" stroke="none" />
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="flex gap-2">
                  {[...Array(t.rating)].map((_, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + (idx * 0.1) }}
                    >
                      <Star size={14} className="text-gold fill-gold" strokeWidth={0} />
                    </motion.div>
                  ))}
                </div>
                <p className="text-white/70 italic leading-relaxed text-2xl font-serif tracking-tight pr-4">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 relative z-10">
                <p className="font-bold text-lg tracking-tight uppercase luxury-gradient-text text-white">{t.author}</p>
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-[0.3em] font-serif italic font-bold uppercase">{t.brand}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
