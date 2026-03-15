"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const WhoWeAre = () => {
  return (
    <section id="who-we-are" className="py-40 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(212,175,55,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 lg:order-1 relative"
        >
          <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] shadow-3xl border border-white/10 group">
            <Image 
              src="/assets/methai.png" 
              alt="Strategy Session" 
              fill 
              className="object-cover scale-100 group-hover:scale-110 transition-transform duration-[3s]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent" />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute -bottom-10 -right-10 bg-gold p-12 rounded-[2rem] hidden md:block border border-white/20 shadow-2xl gold-glow"
          >
            <p className="text-white text-5xl font-serif font-bold tracking-tight">Strategy</p>
            <p className="text-white/80 text-[10px] tracking-[0.4em] uppercase font-bold mt-2">Driven Growth</p>
          </motion.div>

          {/* Decorative floating line */}
          <div className="absolute -top-10 -left-10 w-40 h-40 border-t border-l border-gold/40 rounded-tl-[3rem] -z-10" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 space-y-12"
        >
          <div className="space-y-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">The Vision</span>
            <h2 className="text-5xl md:text-7xl font-serif text-white leading-[1.1] tracking-tight">
              Bringing Structure to <br /><span className="luxury-gradient-text">Digital Growth.</span>
            </h2>
          </div>

          <div className="space-y-8 text-white/40 leading-relaxed text-xl font-serif italic uppercase font-bold tracking-widest">
            <p className="line-clamp-none">
              TK Media was birthed from a singular vision: to curate digital legacies that refuse to be ignored.
            </p>
          </div>

          <div className="space-y-8 text-white/60 leading-relaxed text-lg font-light">
            <p>
              Too many brands falter because their design, logic, and marketing are disconnected. 
              We architect unified digital presences that bring design and strategy into one elite orbit.
            </p>
            <p>
              From custom-built web platforms to high-frequency content campaigns, 
              we partner with brands ready to scale with absolute clarity and prestige.
            </p>
          </div>

          <div className="relative p-12 bg-white/[0.03] rounded-[2.5rem] border border-white/10 backdrop-blur-3xl group hover:bg-white/[0.05] transition-all duration-700">
            <div className="absolute top-0 left-12 -translate-y-1/2 bg-[#050505] border border-white/10 px-8 py-1 rounded-full text-gold text-[10px] uppercase tracking-[0.3em] font-bold">
              Our Legacy
            </div>
            <p className="text-white/80 italic font-serif text-xl leading-relaxed">
              "We built TK Media after seeing the chaos of fragmented services. Our goal is simple: architectural clarity, consistent prestige, and exponential scale."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
