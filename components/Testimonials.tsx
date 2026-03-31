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

    gsap.set(q(".test-header"), { y: 20, opacity: 0 });
    gsap.set(q(".test-card"), { y: 20, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 80%",
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(q(".test-header"), {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out"
        })
        .to(q(".test-card"), {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power2.out"
        }, "-=0.5");
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="testimonials" ref={container} className="py-40 px-6 bg-white relative cursor-default overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.03),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="test-header text-center mb-32 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Client Voices</span>
          <h2 className="text-5xl md:text-7xl font-serif text-[#0a0a0a]">
            Endorsed <span className="text-[#C9A84C]">Excellence.</span>
          </h2>
          <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto opacity-30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="test-card relative p-14 bg-white rounded-[2.5rem] border border-[#e8e2d6] hover:border-[#C9A84C]/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.03)] transition-all duration-500 flex flex-col justify-between group"
            >
              <div className="absolute top-10 right-10 text-[#C9A84C] opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <Quote size={60} fill="currentColor" stroke="none" />
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="flex gap-1.5">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={12} className="text-[#C9A84C] fill-[#C9A84C]" strokeWidth={0} />
                  ))}
                </div>
                <p className="text-[#0a0a0a] italic leading-relaxed text-2xl font-serif tracking-tight pr-4">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-[#e8e2d6]/50 relative z-10">
                <p className="font-bold text-lg tracking-tight text-[#0a0a0a] uppercase">{t.author}</p>
                <p className="text-[10px] text-[#9b9b9b] font-bold uppercase tracking-[0.3em] font-serif italic mt-1">{t.brand}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

