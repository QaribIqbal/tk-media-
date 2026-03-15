"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Results = () => {
  const stats = [
    { label: "Portfolio Handled", value: "50+", sub: "Premium Client Network" },
    { label: "Average Growth", value: "480%", sub: "Organic Scale Metrics" },
    { label: "Engagement Ratio", value: "9.2x", sub: "Architectural Content" },
    { label: "Retention Rate", value: "94%", sub: "Long-term Partnerships" },
  ];

  return (
    <section id="results" className="py-40 px-6 bg-[#050505] overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[30%] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">Metrics</span>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">
                Concrete Growth, <br /><span className="luxury-gradient-text">Architected.</span>
              </h2>
            </div>
            
            <p className="text-xl text-white/40 font-serif italic font-bold uppercase tracking-widest leading-relaxed">
              Our data-driven handling consistently achieves industry-leading benchmarks within the first 60 days of curation.
            </p>

            <div className="space-y-10 pt-4">
              {[
                { label: "Market Reach Expansion", value: 85, color: "gold" },
                { label: "Deep Engagement Scaling", value: 72, color: "white" }
              ].map((bar, i) => (
                <div key={bar.label} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">{bar.label}</span>
                    <span className="text-gold font-serif italic text-lg">{bar.value}%</span>
                  </div>
                  <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.2 }}
                      className={cn("h-full", bar.color === "gold" ? "bg-gold" : "bg-white/40")}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/[0.02] border border-white/5 p-12 rounded-[2.5rem] flex flex-col justify-center items-center gap-4 aspect-square group hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-500"
              >
                <div className="text-5xl font-serif font-bold luxury-gradient-text text-white group-hover:scale-110 transition-transform duration-700">{stat.value}</div>
                <div className="text-center space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/80">{stat.label}</p>
                  <p className="text-[9px] uppercase tracking-[0.1em] text-white/20 font-bold">{stat.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
