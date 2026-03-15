"use client";

import React, { useRef } from "react";
import { 
  Globe, 
  Palette, 
  Video, 
  TrendingUp, 
  Layers, 
  Settings,
  ArrowRight
} from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    title: "Website Architecture",
    description: "Highly structured, strategic web platforms built for high-value conversions.",
    icon: Globe,
    href: "#website-pricing",
    pills: ["Next.js", "Luxury Design", "SEO Ready"]
  },
  {
    title: "Visual Identity",
    description: "Architecting a unique digital signature that resonates with premium markets.",
    icon: Palette,
    href: "#branding-pricing",
    pills: ["Logo", "Color Guide", "Typography"]
  },
  {
    title: "Digital Curation",
    description: "Concierge social media handling for brands that demand consistency and prestige.",
    icon: Video,
    href: "#social-media-pricing",
    pills: ["Daily Posts", "Premium Reels", "Scaling"]
  },
  {
    title: "Performance Ads",
    description: "High-impact tactical campaigns designed to scale your brand’s market reach.",
    icon: TrendingUp,
    href: "#ads-pricing",
    pills: ["Facebook", "Instagram", "ROI Focus"]
  },
  {
    title: "Brand Refresh",
    description: "Modular transformations for existing digital presences needing architectural alignment.",
    icon: Layers,
    href: "#refresh-pricing",
    pills: ["Profiles", "Feeds", "Identity"]
  },
  {
    title: "Growth Strategy",
    description: "Three-month growth maps curated specifically for your unique market position.",
    icon: Settings,
    href: "#strategy-pricing",
    pills: ["Roadmaps", "Audit", "Tactics"]
  }
];

export const Services = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);
    
    // Set initial state
    gsap.set(q(".service-card"), { y: 60, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 85%",
      onEnter: () => {
        gsap.to(q(".service-card"), {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          overwrite: true
        });
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="services" ref={container} className="py-40 px-6 bg-[#050505] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-8">
          <div className="space-y-6 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Solutions</span>
            <h2 className="text-5xl md:text-7xl font-serif">Comprehensive <br /><span className="luxury-gradient-text">Brand Curation.</span></h2>
          </div>
          <div className="w-20 h-[1px] bg-gold opacity-50 hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="service-card group relative p-12 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-700 flex flex-col justify-between h-full overflow-hidden"
            >
              <div className="absolute inset-0 gold-shimmer opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-700" />
              
              <div className="space-y-8 relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all duration-700">
                  <service.icon size={28} />
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif text-white tracking-tight group-hover:text-gold transition-colors duration-700">
                    {service.title}
                  </h3>
                  <p className="text-white/40 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/5 relative z-10 flex flex-col gap-6">
                <div className="flex flex-wrap gap-2">
                  {service.pills.map(pill => (
                    <span key={pill} className="text-[10px] uppercase tracking-widest font-bold text-white/20 px-3 py-1 bg-white/5 rounded-full">
                      {pill}
                    </span>
                  ))}
                </div>
                <a 
                  href={service.href} 
                  className="inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[0.4em] text-white/40 hover:text-gold transition-all group/link"
                >
                  Explore <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
