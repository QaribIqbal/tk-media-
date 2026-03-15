"use client";

import React, { useRef } from "react";
import { Button } from "./ui/Button";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const CTA = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });

    tl.from(".cta-content > *", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    });
  }, { scope: container });

  return (
    <section id="contact" ref={container} className="py-48 px-6 relative overflow-hidden bg-[#050505]">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gold/5 opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1),transparent_70%)]" />
      
      <div className="cta-content max-w-5xl mx-auto text-center space-y-16 relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/40 bg-gold/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs uppercase tracking-[0.4em] font-bold text-white/90">Invitation Only</span>
          </div>
          
          <h2 className="text-6xl md:text-8xl font-serif text-white tracking-tighter leading-tight">
            Curate Your Brand’s <br /><span className="luxury-gradient-text">Next Chapter.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-white/40 font-serif italic font-bold uppercase tracking-widest leading-relaxed max-w-2xl mx-auto">
            We are currently accepting invitations for only <span className="text-gold">5 new collaborations</span> this quarter.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
          <Button size="lg" variant="secondary" className="px-16 py-6 text-xl gold-glow tracking-wide">
            Begin Consultation
          </Button>
          <a 
            href="https://wa.me/92XXXXXXXXX" 
            className="text-white/40 font-bold tracking-[0.3em] uppercase text-xs hover:text-gold transition-all flex items-center gap-3 group"
          >
            Connect via WhatsApp
            <span className="w-8 h-[1px] bg-white/10 group-hover:w-16 group-hover:bg-gold transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
};
