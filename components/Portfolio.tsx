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

    gsap.set(q(".portfolio-header"), { y: 40, opacity: 0 });
    gsap.set(q(".project-card"), { y: 60, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(q(".portfolio-header"), {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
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
          duration: 1,
          stagger: 0.2,
          ease: "power2.out"
        });
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="portfolio" ref={container} className="py-40 px-6 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="portfolio-header flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div className="space-y-6 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Showcase</span>
            <h2 className="text-5xl md:text-7xl font-serif">Brand Architecture & <br /><span className="luxury-gradient-text">Transformations.</span></h2>
            <p className="text-xl text-white/40 font-serif italic font-bold uppercase tracking-widest">A gallery of digital legacies.</p>
          </div>
          <div className="w-20 h-[1px] bg-gold opacity-50 hidden md:block" />
        </div>

        <div className="portfolio-grid grid grid-cols-1 gap-40">
          {projects.map((project, i) => (
            <div 
              key={project.title}
              className="project-card grid grid-cols-1 lg:grid-cols-12 gap-16 items-center group"
            >
              <div className={i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-7 lg:order-2"}>
                <div className="relative aspect-[16/9] rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl bg-white/[0.02]">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover scale-100 group-hover:scale-110 transition-transform duration-[3s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent" />
                  
                  {/* Floating industry badge */}
                  <div className="absolute top-10 right-10 bg-black/40 backdrop-blur-3xl border border-white/10 px-6 py-2 rounded-full shadow-2xl">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">{project.industry}</p>
                  </div>
                </div>
              </div>

              <div className={i % 2 === 0 ? "lg:col-span-5 space-y-10" : "lg:col-span-5 lg:order-1 space-y-10"}>
                <div className="space-y-6">
                  <h3 className="text-4xl md:text-5xl font-serif text-white tracking-tight">{project.title}</h3>
                  <p className="text-xl text-white/60 font-light leading-relaxed">{project.description}</p>
                </div>

                <div className="space-y-8">
                   {project.before ? (
                    <div className="space-y-3">
                      <p className="text-xs uppercase font-bold text-white/30 tracking-widest leading-relaxed font-serif italic uppercase">The Transformation</p>
                      <p className="text-white/60 text-lg font-serif italic leading-relaxed">"{project.after}"</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs uppercase font-bold text-white/30 tracking-widest font-serif italic uppercase">The Mission</p>
                      <p className="text-white/60 text-lg font-serif italic leading-relaxed">"{project.focus}"</p>
                    </div>
                  )}
                  
                  <div className="pt-6 border-t border-white/5 space-y-3">
                    <p className="text-xs uppercase font-bold text-gold tracking-widest font-serif italic uppercase">Impact Metrics</p>
                    <p className="text-white font-medium text-lg leading-relaxed">{project.results}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  {project.pills.map(pill => (
                    <span key={pill} className="px-6 py-2 bg-white/5 text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full border border-white/5 hover:border-gold/30 hover:text-white transition-all cursor-default">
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
