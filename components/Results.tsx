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
  { label: "Reach Growth", value: "85k+", sub: "New Monthly Eyes" },
  { label: "Engagement", value: "320%", sub: "Avg. Improvement" },
  { label: "Conversion", value: "24%", sub: "Lead Efficiency" },
];

export const Results = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".results-header"), { y: 20, opacity: 0 });
    gsap.set(q(".prog-bar"), { width: 0 });
    gsap.set(q(".stat-card"), { y: 20, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 75%",
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(q(".results-header"), {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out"
        })
        .to(q(".prog-bar"), {
          width: (i, target: any) => target.dataset.width,
          duration: 1.2,
          stagger: 0.15,
          ease: "power2.inOut"
        }, "-=0.4")
        .to(q(".stat-card"), {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.8");
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="results" ref={container} className="py-40 px-6 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(26,86,219,0.02),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 space-y-12">
            <div className="results-header space-y-6">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Results & Growth</span>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight text-[#0a0a0a]">
                Performance, <br /><span className="text-[#C9A84C]">Guaranteed.</span>
              </h2>
              <p className="text-lg text-[#6b6b6b] font-light leading-relaxed max-w-lg">
                Accounts handled by TK Media have seen consistent improvements in reach, engagement, and overall performance within 30–60 days.
              </p>
            </div>

            <div className="space-y-10">
              {[
                { label: "Organic Reach Growth", value: 94 },
                { label: "Profile Visits Increase", value: 88 },
                { label: "Content Engagement Flow", value: 82 }
              ].map((bar, i) => (
                <div key={bar.label} className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#9b9b9b]">{bar.label}</span>
                    <span className="text-[#0a0a0a] font-serif italic text-lg">+{bar.value}%</span>
                  </div>
                  <div className="h-[1px] w-full bg-[#e8e2d6] rounded-full overflow-hidden">
                    <div 
                      className="prog-bar h-full bg-[#C9A84C]" 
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
                  "stat-card group p-12 rounded-[2.5rem] bg-white border border-[#e8e2d6] hover:border-[#1A56DB]/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.03)] transition-all duration-500 flex flex-col items-center justify-center gap-4 text-center aspect-square",
                  i === 1 ? "md:translate-y-12" : ""
                )}
              >
                <div className="text-5xl font-serif font-bold text-[#1A56DB] group-hover:scale-110 transition-transform duration-500">{stat.value}</div>
                <div className="text-center space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#0a0a0a]">{stat.label}</p>
                  <p className="text-[9px] uppercase tracking-[0.1em] text-[#9b9b9b] font-bold">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

