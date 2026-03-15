"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { label: "Client ROI", value: "3.5X", sub: "Average Return" },
  { label: "Content Reach", value: "12M+", sub: "Monthly Organic" },
  { label: "Retention", value: "98%", sub: "Quarterly Rate" },
];

export const Results = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".results-header"), { y: 30, opacity: 0 });
    gsap.set(q(".prog-bar"), { width: 0 });
    gsap.set(q(".stat-card"), { scale: 0.9, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 75%",
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(q(".results-header"), {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        })
        .to(q(".prog-bar"), {
          width: (i, target: any) => target.dataset.width,
          duration: 1.5,
          stagger: 0.2,
          ease: "power2.inOut"
        }, "-=0.5")
        .to(q(".stat-card"), {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)"
        }, "-=1");
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="results" ref={container} className="py-40 px-6 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 space-y-12">
            <div className="results-header space-y-6">
              <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Metrics</span>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight text-white">
                Concrete Growth, <br /><span className="luxury-gradient-text">Architected.</span>
              </h2>
              <p className="text-xl text-white/40 font-serif italic font-bold uppercase tracking-widest leading-relaxed max-w-lg">
                We believe in evidence over promises. Every brand in our network scales with measurable prestige.
              </p>
            </div>

            <div className="space-y-10">
              {[
                { label: "Market Authority", value: 92 },
                { label: "Organic Volume", value: 85 },
                { label: "Conversion Flow", value: 78 }
              ].map((bar, i) => (
                <div key={bar.label} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-xs uppercase tracking-[0.2em] font-bold text-white/30">{bar.label}</span>
                    <span className="text-gold font-serif italic text-lg">{bar.value}%</span>
                  </div>
                  <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="prog-bar h-full bg-gradient-to-r from-gold/40 to-gold" 
                      data-width={`${bar.value}%`}
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {stats.map((stat, i) => (
              <div 
                key={stat.label}
                className={cn(
                  "stat-card group p-12 rounded-[3rem] bg-white/[0.02] border border-white/10 hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-700 flex flex-col items-center justify-center gap-4 text-center aspect-square",
                  i === 1 ? "md:translate-y-12" : ""
                )}
              >
                <div className="text-5xl font-serif font-bold luxury-gradient-text text-white group-hover:scale-110 transition-transform duration-700">{stat.value}</div>
                <div className="text-center space-y-1">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-white/80">{stat.label}</p>
                  <p className="text-[10px] uppercase tracking-[0.1em] text-white/20 font-bold">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
