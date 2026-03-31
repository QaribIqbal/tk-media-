"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    title: "Well Heard.",
    description: "Architecting a high-conversion digital presence for a specialty medical clinic.",
    image: "/assets/nail.png",
    industry: "Healthcare",
    results: "+140% Lead Generation Efficiency",
    before: "Fragmented design",
    after: "Unified architectural experience",
    pills: ["Next.js", "Brand Curation", "Lead Optimization"]
  },
  {
    title: "Turkish Hub.",
    description: "Curated social media storytelling and high-frequency content roadmap.",
    image: "/assets/insta post for turkish.png",
    industry: "Agency",
    results: "Daily 20k+ Organic Impressions",
    focus: "Visual Storytelling",
    pills: ["Digital Curation", "Content Roadmap", "Ad Strategy"]
  },
  {
    title: "Jewelluxe.",
    description: "Elevating a jewelry brand through bespoke visual identity and performance ads.",
    image: "/assets/jewelluxe.png",
    industry: "Luxury Retail",
    results: "$4.2 ROAS on Initial Campaign",
    focus: "Prestige Positioning",
    pills: ["Visual Identity", "Performance Ads", "Scaling"]
  }
];

export const Portfolio = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".portfolio-header"), { y: 30, opacity: 0 });
    gsap.set(q(".project-card"), { y: 40, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(q(".portfolio-header"), {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out"
        });
      },
      once: true
    });

    ScrollTrigger.create({
      trigger: q(".portfolio-grid"),
      start: "top 85%",
      onEnter: () => {
        gsap.to(q(".project-card"), {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out"
        });
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="portfolio" ref={container} className="py-40 px-6 bg-white relative overflow-hidden">
      {/* Subtle divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#e8e2d6] to-transparent opacity-40" />
      
      <div className="max-w-7xl mx-auto">
        <div className="portfolio-header flex flex-col md:flex-row md:items-end justify-between mb-32 gap-8">
          <div className="space-y-6 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Showcase</span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#0a0a0a] leading-tight">
              Brand Architecture & <br />
              <span className="text-[#C9A84C]">Transformations.</span>
            </h2>
            <p className="text-lg text-[#6b6b6b] font-serif italic tracking-wide">A gallery of digital legacies.</p>
          </div>
          <div className="w-20 h-[1px] bg-[#C9A84C] opacity-30 hidden md:block" />
        </div>

        <div className="portfolio-grid grid grid-cols-1 gap-48">
          {projects.map((project, i) => (
            <div 
              key={project.title}
              className="project-card grid grid-cols-1 lg:grid-cols-12 gap-20 items-center group"
            >
              <div className={i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-7 lg:order-2"}>
                <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-[#e8e2d6] shadow-[0_20px_60px_rgba(0,0,0,0.06)] bg-gray-50">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover scale-100 group-hover:scale-105 transition-transform duration-[4s] ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60" />
                  
                  {/* Floating industry badge */}
                  <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md border border-[#e8e2d6]/50 px-5 py-2 rounded-full shadow-lg">
                    <p className="text-[9px] uppercase tracking-[0.3em] text-[#9e7c2e] font-bold">{project.industry}</p>
                  </div>
                </div>
              </div>

              <div className={i % 2 === 0 ? "lg:col-span-5 space-y-10" : "lg:col-span-5 lg:order-1 space-y-10"}>
                <div className="space-y-6">
                  <h3 className="text-4xl md:text-5xl font-serif text-[#0a0a0a] tracking-tight">{project.title}</h3>
                  <p className="text-lg text-[#6b6b6b] font-light leading-relaxed">{project.description}</p>
                </div>

                <div className="space-y-8">
                   {project.before ? (
                    <div className="space-y-3">
                      <p className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.2em]">The Transformation</p>
                      <p className="text-[#0a0a0a] text-xl font-serif italic leading-relaxed">"{project.after}"</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.2em]">The Mission</p>
                      <p className="text-[#0a0a0a] text-xl font-serif italic leading-relaxed">"{project.focus}"</p>
                    </div>
                  )}
                  
                  <div className="pt-8 border-t border-[#e8e2d6] space-y-3">
                    <p className="text-[10px] uppercase font-bold text-[#1A56DB] tracking-[0.2em]">Impact Metric</p>
                    <p className="text-[#0a0a0a] font-medium text-xl leading-relaxed">{project.results}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4">
                  {project.pills.map(pill => (
                    <span key={pill} className="px-5 py-2 bg-gray-50 text-[#9b9b9b] text-[9px] font-bold uppercase tracking-[0.15em] rounded-full border border-gray-100 hover:border-[#C9A84C]/30 hover:text-[#0a0a0a] transition-all cursor-default">
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

