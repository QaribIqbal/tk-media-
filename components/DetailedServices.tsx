"use client";

import React, { useRef } from "react";
import { Check } from "lucide-react";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const PricingCard = ({ 
  title, 
  price, 
  features, 
  highlight = false, 
  label = "",
  buttonText = "Choose Plan",
  className = ""
}: { 
  title: string; 
  price: string; 
  features: string[]; 
  highlight?: boolean; 
  label?: string; 
  buttonText?: string;
  className?: string;
}) => (
  <div className={cn("pricing-card-wrapper relative h-full pt-4", className)}>
    {label && (
      <div className="absolute top-4 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-6 py-1.5 rounded-full text-[0.65rem] font-bold uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(212,175,55,0.4)] z-20 whitespace-nowrap">
        {label}
      </div>
    )}
    <div 
      className={cn(
        "pricing-card relative p-10 rounded-[2rem] border h-full flex flex-col justify-between group",
        highlight 
          ? "bg-gold/10 border-gold/40 shadow-[0_20px_50px_rgba(212,175,55,0.1)] z-10" 
          : "bg-white/[0.02] border-white/10 hover:border-gold/30 hover:bg-white/[0.04]"
      )}
    >
      {highlight && <div className="absolute inset-0 gold-shimmer opacity-30 pointer-events-none rounded-[2rem]" />}
      
      <div className="relative z-10">
        <div className="space-y-2 mb-8">
          <h4 className={cn("text-2xl font-serif font-bold tracking-tight", highlight ? "text-gold-light" : "text-white")}>
            {title}
          </h4>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tighter">{price}</span>
            {price.includes("$") && !price.includes("starting") && <span className="text-white/30 text-[0.65rem] font-bold uppercase tracking-widest">USD</span>}
          </div>
        </div>

        <ul className="space-y-5 mb-10">
          {features.map((feature) => (
            <li key={feature} className="flex gap-4 text-sm items-center group/item">
              <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 group-hover/item:bg-gold group-hover/item:text-black transition-colors">
                <Check size={12} />
              </div>
              <span className={highlight ? "text-white/80" : "text-white/50 group-hover/item:text-white transition-colors"}>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10">
        <Button 
          variant={highlight ? "secondary" : "primary"} 
          fullWidth 
          className={cn("w-full py-5", highlight ? "gold-glow" : "")}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  </div>
);

export const DetailedServices = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);
    
    // Animate section titles and cards with earlier triggers
    q(".pricing-section").forEach((section) => {
      const header = section.querySelector(".pricing-header");
      const grid = section.querySelector(".pricing-grid");

      if (header) {
        gsap.set(header, { y: 30, opacity: 0 });
        ScrollTrigger.create({
          trigger: header,
          start: "top 85%",
          onEnter: () => {
            gsap.to(header, {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out"
            });
          },
          once: true
        });
      }

      if (grid) {
        const cards = grid.querySelectorAll(".pricing-card-wrapper");
        gsap.set(cards, { y: 40, opacity: 0 });
        ScrollTrigger.create({
          trigger: grid,
          start: "top 80%",
          onEnter: () => {
            gsap.to(cards, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: "power2.out"
            });
          },
          once: true
        });
      }
    });
  }, { scope: container });

  return (
    <div ref={container} className="bg-[#050505] text-white">
      {/* 1. Website Architecture */}
      <section id="website-pricing" className="pricing-section py-32 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="pricing-header text-center mb-24 space-y-6">
            <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Solutions</span>
            <h3 className="text-5xl md:text-6xl font-serif leading-tight">Website Architecture</h3>
            <div className="w-20 h-[1px] bg-gold mx-auto opacity-50" />
          </div>
          <div className="pricing-grid grid grid-cols-1 md:grid-cols-3 gap-10">
            <PricingCard 
              title="Starter Landing Page"
              price="$300"
              features={["1-page scroll website", "Contact form", "Mobile responsive", "Basic SEO"]}
            />
            <PricingCard 
              title="Business Website"
              price="$700"
              features={["4–6 pages", "Service structure & lead capture", "SEO basics", "Email integration"]}
            />
            <PricingCard 
              title="Premium Custom Website"
              price="$1,200"
              highlight
              label="Boutique Experience"
              features={["Advanced structure", "Branding alignment", "Strategy consultation", "Optimization support"]}
            />
          </div>
        </div>
      </section>

      {/* 2. Brand Identity */}
      <section id="branding-pricing" className="pricing-section py-32 px-6 bg-white/[0.01] border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="pricing-header text-center mb-16 space-y-6">
             <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Foundation</span>
            <h3 className="text-5xl md:text-6xl font-serif leading-tight">Visual Identity</h3>
            <div className="w-20 h-[1px] bg-gold mx-auto opacity-50" />
          </div>
          <div className="pricing-grid bg-white/[0.03] backdrop-blur-3xl p-16 rounded-[3rem] border border-white/10 shadow-3xl text-center space-y-10 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-gold/5 blur-[100px] rounded-full" />
            
            <div className="space-y-4 relative z-10">
                <div className="text-7xl font-bold tracking-tighter luxury-gradient-text text-white">$90</div>
                <p className="text-white/40 max-w-sm mx-auto font-serif italic text-lg leading-relaxed">
                  "Everything you need to launch a professional, cohesive brand visual that resonates."
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto relative z-10">
              {["Logo system", "Basic brand guide", "Color palette", "Typography guide"].map(f => (
                <div key={f} className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white/60 group cursor-default">
                  <div className="w-2 h-2 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.8)] group-hover:scale-150 transition-transform" /> {f}
                </div>
              ))}
            </div>
            
            <div className="pt-6 relative z-10">
              <Button size="lg" className="px-12 py-5 gold-glow">Secure Your Identity</Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Social Media Management */}
      <section id="social-media-pricing" className="pricing-section py-32 px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
           <div className="pricing-header text-center mb-24 space-y-6">
            <span className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Retainer</span>
            <h3 className="text-5xl md:text-6xl font-serif leading-tight">Daily Digital Handling</h3>
            <div className="w-20 h-[1px] bg-gold mx-auto opacity-50" />
          </div>
          <div className="pricing-grid grid grid-cols-1 md:grid-cols-3 gap-10">
            <PricingCard 
              title="Starter Growth"
              price="$130 / mo"
              features={["Daily posts", "8 reels", "Captions & hashtags", "Monthly report"]}
            />
            <PricingCard 
              title="Structured Growth"
              price="$250 / mo"
              highlight
              label="Client Favorite"
              features={["Daily posts", "15 reels", "Engagement optimization", "Analytics review"]}
            />
            <PricingCard 
              title="Premium Handling"
              price="$360 / mo"
              features={["Full content management", "Daily posts & daily reels", "Ads included", "Priority response"]}
            />
          </div>
        </div>
      </section>

      {/* 4. Refresh & Roadmap */}
      <section className="pricing-section py-32 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="pricing-grid space-y-10">
            <h4 className="pricing-header text-3xl font-serif border-l-4 border-gold pl-8">Brand Refresh</h4>
            <div className="pricing-card bg-white/[0.03] p-12 rounded-[2.5rem] border border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 group hover:bg-white/[0.05] transition-colors">
              <div className="space-y-4 text-center md:text-left">
                <h5 className="font-bold text-2xl tracking-tight">Profile Transformation</h5>
                <ul className="text-sm text-white/40 space-y-2">
                  <li className="flex items-center gap-2 justify-center md:justify-start italic font-serif opacity-70 cursor-default">Bio rewrite</li>
                  <li className="flex items-center gap-2 justify-center md:justify-start italic font-serif opacity-70 cursor-default">Highlights redesign</li>
                  <li className="flex items-center gap-2 justify-center md:justify-start italic font-serif opacity-70 cursor-default">Feed alignment (12 posts)</li>
                </ul>
              </div>
              <div className="text-center md:text-right space-y-4">
                <div className="text-5xl font-bold tracking-tighter text-gold">$100</div>
                <Button size="sm" variant="outline" className="px-8 border-white/20 hover:border-gold">Secure</Button>
              </div>
            </div>
          </div>

          <div className="pricing-grid space-y-10">
            <h4 className="pricing-header text-3xl font-serif border-l-4 border-gold pl-8">Content Roadmap</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="pricing-card bg-white/[0.03] p-10 rounded-[2rem] border border-white/10 hover:border-gold/30 transition-colors group">
                <p className="text-xs uppercase tracking-widest text-white/30 font-bold mb-4">Tactical</p>
                <h5 className="font-bold text-xl mb-1 group-hover:text-gold transition-colors">Monthly Plan</h5>
                <p className="text-4xl font-bold tracking-tighter text-white my-4">$90</p>
                <p className="text-xs text-white/30 leading-relaxed font-serif italic uppercase">Calendar & Direction</p>
              </div>
              <div className="pricing-card bg-white/[0.03] p-10 rounded-[2rem] border border-white/10 border-gold/40 shadow-lg group">
                <p className="text-xs uppercase tracking-widest text-gold font-bold mb-4">Strategic</p>
                <h5 className="font-bold text-xl mb-1 group-hover:text-gold transition-colors">Growth Roadmap</h5>
                <p className="text-4xl font-bold tracking-tighter text-white my-4">$250</p>
                <p className="text-xs text-white/30 leading-relaxed font-serif italic uppercase">3-Month Scale Plan</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Shoots & Ads */}
      <section id="shoots-pricing" className="pricing-section py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pricing-grid">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Basic Shoot", price: "$90", desc: "Retouching. 25 images.", highlight: false },
                { title: "Standard", price: "$150", desc: "Photography + Edits. 25 images.", highlight: true },
                { title: "Premium", price: "$300", desc: "Photo + Video + Edits.", highlight: false },
              ].map((item, idx) => (
                <div key={idx} className={cn(
                  "pricing-card p-10 rounded-[2rem] border flex flex-col justify-between gap-8 group transition-all duration-500",
                  item.highlight 
                    ? "bg-gold text-black border-gold shadow-[0_20px_40px_rgba(212,175,55,0.2)]" 
                    : "bg-white/[0.03] text-white border-white/10 hover:bg-white/[0.05]"
                )}>
                  <div className="space-y-2">
                    <p className={cn("text-xs uppercase tracking-widest font-bold", item.highlight ? "text-black/60" : "text-gold")}>{item.title}</p>
                    <p className="text-4xl font-bold tracking-tighter">{item.price}</p>
                  </div>
                  <p className={cn("text-xs font-serif italic", item.highlight ? "text-black/70" : "text-white/40")}>{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div id="ads-pricing" className="pricing-card lg:col-span-4 bg-white/[0.02] p-12 rounded-[2.5rem] border border-white/10 flex flex-col justify-between gap-10 hover:bg-white/[0.04] transition-all">
              <div className="space-y-4">
                 <span className="text-xs uppercase tracking-widest text-gold font-bold">Scaling</span>
                 <h4 className="text-3xl font-serif">Paid Performance</h4>
                 <p className="text-sm text-white/40 leading-relaxed font-serif italic uppercase">Targeted Scale & Testing</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/5">
                  <span className="text-xs uppercase tracking-widest font-bold text-white/30">Setup</span>
                  <span className="text-xl font-bold tracking-tighter">from $70</span>
                </div>
                <div className="flex justify-between items-center bg-gold/10 p-6 rounded-2xl border border-gold/20">
                  <span className="text-xs uppercase tracking-widest font-bold text-gold">Full Funnel</span>
                  <span className="text-xl font-bold tracking-tighter text-gold">from $400</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
