"use client";

import React from "react";
import Image from "next/image";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 px-6 overflow-hidden bg-[#050505]">
      {/* Premium Ambient Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold/10 blur-[120px] rounded-full animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-rich-blue/10 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Grainy Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-12"
        >
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/20 bg-gold/5 backdrop-blur-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-light">Digital Excellence</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-serif leading-[1.1] tracking-tight">
              <span className="luxury-gradient-text text-white">TK Media</span>
              <span className="text-gold">.</span>
            </h1>
            
            <p className="text-2xl md:text-3xl font-serif text-white/40 italic leading-relaxed">
              Your Complete Digital <span className="text-white/80">Growth Partner.</span>
            </p>
            
            <div className="w-20 h-[1px] bg-gradient-to-r from-gold to-transparent" />
          </div>

          <p className="text-xl text-white/60 font-light leading-relaxed max-w-xl">
            From architectural web design to high-impact content campaigns, we curate every layer of your brand’s digital legacy.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <Button size="lg" href="#contact" className="px-10 py-5 text-lg gold-glow">
              Start Your Growth
            </Button>
            <div className="flex gap-6">
              <a href="mailto:hello@tkmedia.com" className="text-white/40 hover:text-gold transition-colors text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
                Email
                <span className="w-8 h-[1px] bg-white/10 group-hover:bg-gold group-hover:w-12 transition-all" />
              </a>
              <a href="https://wa.me/92XXXXXXXXX" className="text-white/40 hover:text-gold transition-colors text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
                WhatsApp
                <span className="w-8 h-[1px] bg-white/10 group-hover:bg-gold group-hover:w-12 transition-all" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5">
            {[
              { label: "Growth", value: "Structured" },
              { label: "Presence", value: "Consistent" },
              { label: "Execution", value: "Done-for-you" }
            ].map((item, i) => (
              <motion.div 
                key={item.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + (i * 0.1) }}
                className="space-y-1"
              >
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">{item.label}</p>
                <p className="text-white/80 font-serif italic text-lg">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-gold/20 via-transparent to-rich-blue/20 rounded-[2rem] blur-3xl opacity-50 block" />
            
            <div className="relative bg-white/[0.03] backdrop-blur-2xl rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl overflow-hidden aspect-square flex items-center justify-center p-8">
              <div className="grid grid-cols-2 gap-6 w-full h-full">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                   <Image 
                    src="/assets/insta post for turkish.png" 
                    alt="Work Preview" 
                    fill 
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="flex flex-col gap-6">
                  <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                    <Image 
                      src="/assets/jewelluxe.png" 
                      alt="Product Preview" 
                      fill 
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>
                  <div className="h-1/3 bg-gold p-6 rounded-2xl flex flex-col justify-end gap-2 border border-white/10 shadow-xl">
                    <p className="text-[8px] uppercase tracking-[0.2em] text-black font-bold">Campaign Status</p>
                    <p className="text-sm font-serif italic text-black font-bold">Scaling Now</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 bg-white/10 backdrop-blur-3xl border border-white/10 px-8 py-4 rounded-2xl shadow-2xl z-20"
            >
              <p className="text-xs font-serif italic text-gold-light tracking-wide font-bold">Digital Handled.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
