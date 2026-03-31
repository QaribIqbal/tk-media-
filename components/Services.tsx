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
    title: "Website Design & Development",
    description: "Highly structured, strategic web platforms built for high-value conversions.",
    icon: Globe,
    href: "#website-pricing",
    pills: ["Next.js", "Luxury Design", "SEO Ready"]
  },
  {
    title: "Brand Identity & Logo Design",
    description: "Architecting a unique digital signature that resonates with premium markets.",
    icon: Palette,
    href: "#branding-pricing",
    pills: ["Logo", "Color Guide", "Typography"]
  },
  {
    title: "Social Media Management",
    description: "Concierge social media handling for brands that demand consistency and prestige.",
    icon: Video,
    href: "#social-media-pricing",
    pills: ["Daily Posts", "Premium Reels", "Scaling"]
  },
  {
    title: "Brand Refresh & Transformation",
    description: "Modular transformations for existing digital presences needing architectural alignment.",
    icon: Layers,
    href: "#refresh-pricing",
    pills: ["Profiles", "Feeds", "Identity"]
  },
  {
    title: "Product Shoots / Edits",
    description: "High-quality visual content batching designed for premium e-commerce and luxury brands.",
    icon: Video,
    href: "#shoots-pricing",
    pills: ["Hi-Res", "Styling", "Editing"]
  },
  {
    title: "Content Creation",
    description: "Multi-format content batching including posts, reels, and story visuals.",
    icon: Video,
    href: "#portfolio",
    pills: ["Posts", "Reels", "Scripts"]
  },
  {
    title: "Content Strategy Design",
    description: "Three-month growth maps curated specifically for your unique market position.",
    icon: Settings,
    href: "#refresh-pricing",
    pills: ["Roadmaps", "Audit", "Tactics"]
  },
  {
    title: "Marketing & Growth Strategy",
    description: "End-to-end strategic planning to ensure your growth is structured and sustainable.",
    icon: TrendingUp,
    href: "#who-we-are",
    pills: ["Funnels", "Retention", "ROI"]
  },
  {
    title: "Paid Ads & Campaigns",
    description: "High-impact tactical campaigns designed to scale your brand’s market reach.",
    icon: TrendingUp,
    href: "#ads-pricing",
    pills: ["Targeted", "Testing", "Scaling"]
  }
];

export const Services = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);
    
    // Set initial state
    gsap.set(q(".service-card"), { y: 30, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(q(".service-card"), {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          overwrite: true
        });
      },
      once: true
    });
  }, { scope: container });

  return (
    <section id="services" ref={container} className="py-40 px-6 bg-white relative overflow-hidden">
      {/* Subtle gold ambient glow */}
      <div className="absolute top-0 right-0 w-[30%] h-[40%] bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.03),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-8">
          <div className="space-y-6 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Solutions</span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#0a0a0a] leading-tight">
              Comprehensive <br />
              <span className="text-[#C9A84C]">Brand Curation.</span>
            </h2>
          </div>
          <div className="w-20 h-[1px] bg-[#C9A84C] opacity-30 hidden md:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="service-card group relative p-12 rounded-[2.5rem] bg-white border border-[#e8e2d6] hover:border-[#C9A84C]/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.03)] transition-all duration-500 flex flex-col justify-between h-full overflow-hidden"
            >
              <div className="space-y-8 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#C9A84C]/5 flex items-center justify-center text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-white transition-all duration-500 shadow-sm border border-[#C9A84C]/10">
                  <service.icon size={24} />
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif text-[#0a0a0a] tracking-tight group-hover:text-[#C9A84C] transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-[#6b6b6b] leading-relaxed font-light text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-[#e8e2d6]/50 relative z-10 flex flex-col gap-6">
                <div className="flex flex-wrap gap-2">
                  {service.pills.map(pill => (
                    <span key={pill} className="text-[9px] uppercase tracking-widest font-bold text-[#9b9b9b] px-3 py-1 bg-gray-50 border border-gray-100 rounded-full">
                      {pill}
                    </span>
                  ))}
                </div>
                <a 
                  href={service.href} 
                  className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#6b6b6b] hover:text-[#C9A84C] transition-all group/link"
                >
                  Explore <ArrowRight size={14} className="group-hover/link:translate-x-1.5 transition-transform" />
                </a>
              </div>

              {/* Subtle accent line on hover */}
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-[#C9A84C] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

