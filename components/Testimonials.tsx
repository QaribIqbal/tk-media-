"use client";

import React, { useRef } from "react";
import { Star, Quote } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".test-header"), { y: 30, opacity: 0 });
    gsap.set(q(".test-card"), { y: 40, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 80%",
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(q(".test-header"), {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        })
        .to(q(".test-card"), {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power2.out"
        }, "-=0.5");
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="testimonials" ref={container} className="py-40 px-6 bg-[#050505] relative cursor-default overflow-hidden">
      <div className="absolute top-0 right-[-10%] w-[30%] h-[30%] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="test-header text-center mb-32 space-y-6">
          <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Client Voices</span>
          <h2 className="text-5xl md:text-7xl font-serif text-white">Endorsed <span className="luxury-gradient-text">Excellence.</span></h2>
          <div className="w-20 h-[1px] bg-gold mx-auto opacity-50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="test-card relative p-16 bg-white/[0.02] rounded-[3rem] border border-white/10 hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-700 flex flex-col justify-between group"
            >
              <div className="absolute top-10 right-10 text-gold opacity-5 group-hover:opacity-10 transition-opacity duration-700">
                <Quote size={80} fill="currentColor" stroke="none" />
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="flex gap-2">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={14} className="text-gold fill-gold" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-white/70 italic leading-relaxed text-2xl font-serif tracking-tight pr-4">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 relative z-10">
                <p className="font-bold text-lg tracking-tight uppercase luxury-gradient-text text-white">{t.author}</p>
                <p className="text-xs text-white/30 font-bold uppercase tracking-[0.3em] font-serif italic"> {t.brand}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
