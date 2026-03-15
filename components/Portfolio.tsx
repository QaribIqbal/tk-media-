"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const projects = [
  {
    name: "Well Heard",
    industry: "Mental Health Architecture",
    focus: "Strategic emotional awareness and conversation design.",
    target: "Young intellectuals seeking clarity.",
    image: "/assets/insta post for American Global school.png",
    pills: ["Strategy", "Calm", "Minimal"],
    results: "Establishment of a safe conversations brand legacy."
  },
  {
    name: "Jewelluxe",
    industry: "High Luxury Jewelry",
    before: "Fragmented focus and visual inconsistency.",
    after: "Curated aesthetic legacy with intentional photography.",
    image: "/assets/jewelluxe.png",
    pills: ["Luxury", "Legacy", "Artistic"],
    results: "Organic peak of 14K+ views via architectural content."
  },
  {
    name: "Spice Bazar",
    industry: "Festive Gastronomy",
    before: "Weak festive identity and inconsistent lighting.",
    after: "Cinematic, campaign-based festive aesthetic.",
    image: "/assets/crown meals.png",
    pills: ["Rich", "Cinematic", "Festive"],
    results: "Unrivaled brand recall during peak festive seasons."
  }
];

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 px-6 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="space-y-6 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">Showcase</span>
            <h2 className="text-5xl md:text-7xl font-serif">Brand Architecture & <span className="luxury-gradient-text">Transformations.</span></h2>
            <p className="text-xl text-white/40 font-serif italic font-bold uppercase tracking-widest">A gallery of digital legacies.</p>
          </div>
        </div>

        <div className="space-y-40">
          {projects.map((project, i) => (
            <motion.div 
              key={project.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "group flex flex-col items-center gap-16 lg:gap-32",
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              )}
            >
              <div className="w-full lg:w-3/5 relative">
                <div className="relative aspect-[16/10] rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl">
                  <Image 
                    src={project.image} 
                    alt={project.name} 
                    fill 
                    className="object-cover scale-100 group-hover:scale-105 transition-transform duration-[2s] ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent opacity-80" />
                  
                  {/* Floating ID badge */}
                  <div className="absolute top-10 right-10 bg-black/40 backdrop-blur-3xl border border-white/10 px-6 py-2 rounded-full shadow-2xl">
                    <p className="text-[8px] uppercase tracking-[0.3em] text-gold font-bold">{project.industry}</p>
                  </div>
                </div>
                {/* Decorative glow */}
                <div className="absolute -inset-10 bg-gold/5 blur-[80px] rounded-full -z-10 group-hover:bg-gold/10 transition-colors duration-1000" />
              </div>

              <div className="w-full lg:w-2/5 space-y-10">
                <div className="space-y-6">
                  <h3 className="text-5xl font-serif tracking-tight">{project.name}</h3>
                  <div className="w-16 h-[1px] bg-gold" />
                </div>

                <div className="space-y-8 bg-white/[0.02] p-10 rounded-[2.5rem] border border-white/5 backdrop-blur-sm">
                   {project.before ? (
                    <>
                      <div className="space-y-3">
                        <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest leading-relaxed font-serif italic font-bold uppercase">The Transformation</p>
                        <p className="text-white/60 text-lg font-serif italic leading-relaxed">"{project.after}"</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-3">
                        <p className="text-[10px] uppercase font-bold text-white/30 tracking-widest font-serif italic font-bold uppercase">The Mission</p>
                        <p className="text-white/60 text-lg font-serif italic leading-relaxed">"{project.focus}"</p>
                      </div>
                    </>
                  )}
                  
                  <div className="pt-6 border-t border-white/5 space-y-3">
                    <p className="text-[10px] uppercase font-bold text-gold tracking-widest font-serif italic font-bold uppercase">Impact Metrics</p>
                    <p className="text-white font-medium text-lg leading-relaxed">{project.results}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  {project.pills.map(pill => (
                    <span key={pill} className="px-6 py-2 bg-white/5 text-white/40 text-[9px] font-bold uppercase tracking-[0.2em] rounded-full border border-white/5 hover:border-gold/30 hover:text-white transition-all cursor-default">
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
