"use client";

import React, { useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const differentiators = [
  {
    title: "Architectural Strategy",
    description: "Every campaign is built on a custom tactical foundation designed for longevity."
  },
  {
    title: "Curated Onboarding",
    description: "A high-touch, concierge experience designed to eliminate the complexity of growth."
  },
  {
    title: "Bespoke Execution",
    description: "We refuse generic templates. Your brand deserves a unique digital signature."
  },
  {
    title: "Exclusive Capacity",
    description: "We strictly limit our client network to ensure every brand receives boutique attention."
  },
  {
    title: "Result-Oriented Legacy",
    description: "Our focus is not just reach, but the establishment of a powerful market reputation."
  }
];

export const WhyTKMedia = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".why-title"), { y: 30, opacity: 0 });
    gsap.set(q(".why-item"), { x: 30, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 70%",
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(q(".why-title"), {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        })
        .to(q(".why-item"), {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out"
        }, "-=0.5");
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="why-us" ref={container} className="py-40 px-6 bg-white/[0.01] overflow-hidden relative">
       {/* Ambient glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[30%] h-[60%] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="why-title space-y-12 lg:sticky lg:top-40">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">The Difference</span>
              <h2 className="text-5xl md:text-7xl font-serif text-white leading-[1.1] tracking-tight">
                Beyond Conventional <br /><span className="luxury-gradient-text">Agencies.</span>
              </h2>
            </div>
            
            <p className="text-xl text-white/40 font-serif italic font-bold uppercase tracking-widest leading-relaxed max-w-lg">
              We provide the architectural structure and elite partnership required for dominant digital growth.
            </p>
            
            <div className="w-20 h-[1px] bg-gold" />
          </div>

          <div className="space-y-6">
            {differentiators.map((item, i) => (
              <div 
                key={item.title}
                className="why-item group flex gap-8 p-10 bg-white/[0.02] rounded-[2.5rem] border border-white/5 hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-700"
              >
                <div className="shrink-0 pt-1">
                  <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center group-hover:bg-gold group-hover:text-black transition-all">
                    <CheckCircle2 size={20} className="group-hover:text-black" />
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-serif tracking-tight text-white group-hover:text-gold transition-colors">{item.title}</h4>
                  <p className="text-white/40 leading-relaxed font-light">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
