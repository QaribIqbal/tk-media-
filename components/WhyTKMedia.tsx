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
    title: "End-to-End Handling",
    description: "From architecture to daily posting, we handle every layer of your digital presence so you can focus on yours."
  },
  {
    title: "Beginner-Friendly Onboarding",
    description: "A high-touch, concierge experience designed to eliminate the complexity of digital growth for newcomers."
  },
  {
    title: "Custom Strategies (No Templates)",
    description: "We refuse generic templates. Every brand deserves a unique, strategy-driven digital signature."
  },
  {
    title: "Limited Client Slots",
    description: "We strictly limit our network to ensure every brand receives our full focus and strategic energy."
  },
  {
    title: "Boutique Attention",
    description: "Deep, elite partnership and direct access to our core strategic team for every single client."
  }
];

export const WhyTKMedia = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".why-title"), { y: 20, opacity: 0 });
    gsap.set(q(".why-item"), { y: 20, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 75%",
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(q(".why-title"), {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out"
        })
        .to(q(".why-item"), {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.5");
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="why-us" ref={container} className="py-40 px-6 bg-white overflow-hidden relative">
       {/* Subtle ambient glow top-right */}
      <div className="absolute top-0 right-0 w-[40%] h-[50%] bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="why-title space-y-12 lg:sticky lg:top-40">
            <div className="space-y-6">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">The Difference</span>
              <h2 className="text-5xl md:text-7xl font-serif text-[#0a0a0a] leading-[1.1] tracking-tight">
                Beyond Conventional <br />
                <span className="text-[#C9A84C]">Agencies.</span>
              </h2>
            </div>
            
            <p className="text-lg text-[#6b6b6b] font-serif italic tracking-wide leading-relaxed max-w-lg">
              We provide the architectural structure and elite partnership required for dominant digital growth.
            </p>
            
            <div className="w-20 h-[1px] bg-[#C9A84C] opacity-30" />
          </div>

          <div className="space-y-6">
            {differentiators.map((item, i) => (
              <div 
                key={item.title}
                className="why-item group flex gap-8 p-10 bg-white rounded-[2.5rem] border border-[#e8e2d6] hover:border-[#C9A84C]/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.03)] transition-all duration-500"
              >
                <div className="shrink-0 pt-1">
                  <div className="w-10 h-10 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-white transition-all duration-500">
                    <CheckCircle2 size={20} />
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-serif tracking-tight text-[#0a0a0a] group-hover:text-[#C9A84C] transition-colors duration-500">{item.title}</h4>
                  <p className="text-[#6b6b6b] leading-relaxed font-light text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

