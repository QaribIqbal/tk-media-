"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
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
      <div className="absolute top-4 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C9A84C] text-white px-5 py-1.5 rounded-full text-[0.6rem] font-bold uppercase tracking-[0.2em] shadow-lg z-20 whitespace-nowrap">
        {label}
      </div>
    )}
    <div
      className={cn(
        "pricing-card relative p-10 rounded-[2.5rem] border h-full flex flex-col justify-between group transition-all duration-500",
        highlight
          ? "bg-white border-[#C9A84C]/40 shadow-[0_20px_50px_rgba(0,0,0,0.05)] z-10"
          : "bg-white border-[#e8e2d6] hover:border-[#C9A84C]/30 hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
      )}
    >
      <div className="relative z-10">
        <div className="space-y-2 mb-10">
          <h4 className={cn("text-2xl font-serif font-bold tracking-tight text-[#0a0a0a]")}>
            {title}
          </h4>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tighter text-[#0a0a0a]">{price}</span>
            {price.includes("$") && !price.includes("starting") && <span className="text-[#9b9b9b] text-[0.65rem] font-bold uppercase tracking-widest">USD</span>}
          </div>
        </div>

        <ul className="space-y-5 mb-12">
          {features.map((feature) => (
            <li key={feature} className="flex gap-4 text-sm items-center group/item">
              <div className="w-5 h-5 rounded-full bg-[#C9A84C]/10 flex items-center justify-center border border-[#C9A84C]/10 text-[#C9A84C] group-hover/item:bg-[#C9A84C] group-hover/item:text-white transition-colors">
                <Check size={12} />
              </div>
              <span className="text-[#6b6b6b] group-hover/item:text-[#0a0a0a] transition-colors">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10">
        <a
          href="#contact"
          className={cn(
            "btn-cta-blue inline-flex justify-center items-center w-full py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all",
            highlight ? "shadow-xl" : ""
          )}
        >
          {buttonText}
        </a>
      </div>
    </div>
  </div>
);

const designManagementImages = [
  "/assets/Design and Management/Dark Aesthetic Photo Grid Collage Social Media Feed Color Swatches Instagram Post.png",
  "/assets/Design and Management/crown meals.png",
  "/assets/Design and Management/insta post for American Global school.png",
  "/assets/Design and Management/insta post for turkish.png",
  "/assets/Design and Management/mdh 2.png",
  "/assets/Design and Management/mdh masaly 1.png",
  "/assets/Design and Management/methai.png",
  "/assets/Design and Management/nail.png",
  "/assets/Design and Management/shawls.png"
];

const brandingImages = [
  "/assets/Branding/ChatGPT Image Dec 13, 2025, 07_53_59 PM (1).png",
  "/assets/Branding/ChatGPT Image Dec 19, 2025, 11_22_45 PM.png",
  "/assets/Branding/ChatGPT Image Dec 19, 2025, 11_23_02 PM.png",
  "/assets/Branding/ChatGPT Image Dec 19, 2025, 11_23_18 PM.png",
  "/assets/Branding/WhatsApp Image 2025-12-13 at 19.20.09_d0d61cce.jpg.jpeg"
];

const brandRefreshImages = [
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_5os1oj5os1oj5os1 (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_7iqafm7iqafm7iqa (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_8u69j88u69j88u69 (1).png",
  "/assets/Brand_refresh and Social_media_transformation/WhatsApp Image 2025-12-22 at 9.07.28 PM.jpeg",
  "/assets/Brand_refresh and Social_media_transformation/WhatsApp Image 2025-12-13 at 19.20.10_6d2ff5fd.jpg.jpeg"
];

const ImageCarousel = ({ images, title, subtitle }: { images: string[], title: string, subtitle: string }) => (
  <div className="w-full mt-24">
    <div className="flex flex-col mb-8">
      <div className="w-12 h-[2px] bg-[#C9A84C] mb-4" />
      <h5 className="text-2xl font-serif text-[#0a0a0a] tracking-tight">{title}</h5>
      <p className="text-sm text-[#6b6b6b] font-light mt-2">{subtitle}</p>
    </div>
    <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide bg-gradient-to-r from-transparent via-transparent to-white/0" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {images.map((src, idx) => (
        <div key={idx} className="shrink-0 w-[80vw] md:w-[400px] h-[300px] relative rounded-3xl overflow-hidden shadow-lg snap-center group bg-gray-50 border border-[#e8e2d6]">
          <Image 
            src={src} 
            alt="Showcase item" 
            fill 
            sizes="(max-width: 768px) 80vw, 400px"
            className="object-cover group-hover:scale-105 transition-transform duration-700 hover:opacity-90"
          />
        </div>
      ))}
    </div>
  </div>
);

export const DetailedServices = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    q(".pricing-section").forEach((section) => {
      const header = section.querySelector(".pricing-header");
      const grid = section.querySelector(".pricing-grid");

      if (header) {
        gsap.set(header, { y: 20, opacity: 0 });
        ScrollTrigger.create({
          trigger: header,
          start: "top 85%",
          onEnter: () => {
            gsap.to(header, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out"
            });
          },
          once: true
        });
      }

      if (grid) {
        const cards = grid.querySelectorAll(".pricing-card-wrapper");
        gsap.set(cards, { y: 30, opacity: 0 });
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
    <div ref={container} className="bg-white">
      {/* 1. Website Architecture */}
      <section id="website-pricing" className="pricing-section py-32 px-6 border-b border-[#e8e2d6]/50">
        <div className="max-w-7xl mx-auto">
          <div className="pricing-header text-center mb-24 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Design & Management</span>
            <h3 className="text-5xl md:text-6xl font-serif leading-tight text-[#0a0a0a]">Website Architecture</h3>
            <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto opacity-30" />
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
          <ImageCarousel images={designManagementImages} title="Platform Showcase" subtitle="Recent architecture & design transformations." />
        </div>
      </section>

      {/* 2. Brand Identity */}
      <section id="branding-pricing" className="pricing-section py-32 px-6 bg-gray-50/50 border-b border-[#e8e2d6]/50">
        <div className="max-w-4xl mx-auto">
          <div className="pricing-header text-center mb-16 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Foundation</span>
            <h3 className="text-5xl md:text-6xl font-serif leading-tight text-[#0a0a0a]">Visual Identity</h3>
            <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto opacity-30" />
          </div>
          <div className="pricing-grid bg-white p-16 rounded-[3rem] border border-[#e8e2d6] shadow-xl text-center space-y-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#C9A84C]/5 blur-[100px] rounded-full" />

            <div className="space-y-4 relative z-10">
              <div className="text-7xl font-bold tracking-tighter text-[#0a0a0a] uppercase">$90</div>
              <p className="text-[#6b6b6b] max-w-sm mx-auto font-serif italic text-lg leading-relaxed">
                "Everything you need to launch a professional, cohesive brand visual that resonates."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto relative z-10">
              {["Logo system", "Basic brand guide", "Color palette", "Typography guide"].map(f => (
                <div key={f} className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[#4a4a4a] group cursor-default">
                  <div className="w-2 h-2 rounded-full bg-[#C9A84C] shadow-lg group-hover:scale-150 transition-transform" /> {f}
                </div>
              ))}
            </div>

            <div className="pt-6 relative z-10">
              <a href="#contact" className="btn-cta-blue px-12 py-5 rounded-full text-base font-bold uppercase tracking-wider inline-flex">Secure Your Identity</a>
            </div>
          </div>
          <ImageCarousel images={brandingImages} title="Identity Showcase" subtitle="Curated brand aesthetics and visual systems." />
        </div>
      </section>

      {/* 3. Social Media Management */}
      <section id="social-media-pricing" className="pricing-section py-32 px-6 border-b border-[#e8e2d6]/50">
        <div className="max-w-7xl mx-auto">
          <div className="pricing-header text-center mb-24 space-y-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Retainer</span>
            <h3 className="text-5xl md:text-6xl font-serif leading-tight text-[#0a0a0a]">Daily Digital Handling</h3>
            <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto opacity-30" />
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
          <ImageCarousel 
            images={brandRefreshImages.slice(0, 3)} 
            title="Engagement Showcase" 
            subtitle="High-frequency social curation and daily digital handling." 
          />
        </div>
      </section>

      {/* 4. Refresh & Roadmap */}
      <section id="refresh-pricing" className="pricing-section py-32 px-6 bg-gray-50/30 border-b border-[#e8e2d6]/50">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="pricing-grid space-y-12">
              <h4 className="pricing-header text-3xl font-serif border-l-4 border-[#C9A84C] pl-8 text-[#0a0a0a]">Brand Refresh</h4>
              <div className="pricing-card bg-white p-12 rounded-[2.5rem] border border-[#e8e2d6] flex flex-col md:flex-row justify-between items-center gap-8 group hover:shadow-xl transition-all duration-500">
                <div className="space-y-5 text-center md:text-left">
                  <h5 className="font-bold text-2xl tracking-tight text-[#0a0a0a]">Profile Transformation</h5>
                  <ul className="text-xs text-[#6b6b6b] space-y-2 uppercase tracking-wider font-bold">
                    <li className="flex items-center gap-2 justify-center md:justify-start opacity-70 cursor-default">Bio rewrite</li>
                    <li className="flex items-center gap-2 justify-center md:justify-start opacity-70 cursor-default">Highlights redesign</li>
                    <li className="flex items-center gap-2 justify-center md:justify-start opacity-70 cursor-default">Feed alignment (12 posts)</li>
                  </ul>
                </div>
                <div className="text-center md:text-right space-y-6">
                  <div className="text-5xl font-bold tracking-tighter text-[#C9A84C]">$100</div>
                  <a href="#contact" className="inline-flex px-8 py-3 text-black border border-[#e8e2d6] hover:border-[#C9A84C] hover:bg-[#C9A84C] hover:text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all">Secure</a>
                </div>
              </div>
            </div>

            <div className="pricing-grid space-y-12">
              <h4 className="pricing-header text-3xl font-serif border-l-4 border-[#C9A84C] pl-8 text-[#0a0a0a]">Content Roadmap</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="pricing-card bg-white p-10 rounded-[2.5rem] border border-[#e8e2d6] hover:border-[#C9A84C]/30 transition-all group">
                  <p className="text-[10px] uppercase tracking-widest text-[#9b9b9b] font-bold mb-4">Tactical</p>
                  <h5 className="font-bold text-xl mb-1 text-[#0a0a0a] group-hover:text-[#C9A84C] transition-colors">Monthly Plan</h5>
                  <p className="text-4xl font-bold tracking-tighter text-[#0a0a0a] my-6">$90</p>
                  <p className="text-[9px] text-[#6b6b6b] leading-relaxed font-bold uppercase tracking-[0.2em]">Calendar & Direction</p>
                </div>
                <div className="pricing-card bg-white p-10 rounded-[2.5rem] border border-[#C9A84C]/30 shadow-lg group">
                  <p className="text-[10px] uppercase tracking-widest text-[#C9A84C] font-bold mb-4">Strategic</p>
                  <h5 className="font-bold text-xl mb-1 text-[#0a0a0a] group-hover:text-[#C9A84C] transition-colors">Growth Roadmap</h5>
                  <p className="text-4xl font-bold tracking-tighter text-[#0a0a0a] my-6">$250</p>
                  <p className="text-[9px] text-[#6b6b6b] leading-relaxed font-bold uppercase tracking-[0.2em]">3-Month Scale Plan</p>
                </div>
              </div>
            </div>
          </div>
          
          <ImageCarousel 
            images={brandRefreshImages.slice(2, 5)} 
            title="Transformation Showcase" 
            subtitle="Before & after architectural alignment for established profiles." 
          />
        </div>
      </section>

      {/* 5. Shoots & Ads */}
      <section id="shoots-pricing" className="pricing-section py-32 px-6 border-t border-[#e8e2d6]/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pricing-grid">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Basic Shoot", price: "$90", desc: "Retouching. 25 images.", highlight: false },
                { title: "Standard", price: "$150", desc: "Photography + Edits. 25 images.", highlight: true },
                { title: "Premium", price: "$300", desc: "Photo + Video + Edits.", highlight: false },
              ].map((item, idx) => (
                <div key={idx} className={cn(
                  "pricing-card p-10 rounded-[2.5rem] border flex flex-col justify-between gap-10 group transition-all duration-500",
                  item.highlight
                    ? "bg-[#1A56DB] text-white border-[#1A56DB] shadow-2xl"
                    : "bg-white text-[#0a0a0a] border-[#e8e2d6] hover:shadow-xl"
                )}>
                  <div className="space-y-3">
                    <p className={cn("text-[10px] uppercase tracking-widest font-bold", item.highlight ? "text-white/60" : "text-[#C9A84C]")}>{item.title}</p>
                    <p className="text-4xl font-bold tracking-tighter uppercase">{item.price}</p>
                  </div>
                  <p className={cn("text-[10px] font-bold uppercase tracking-widest", item.highlight ? "text-white/70" : "text-[#6b6b6b]")}>{item.desc}</p>
                </div>
              ))}
            </div>

            <div id="ads-pricing" className="pricing-card lg:col-span-4 bg-[#C9A84C]/5 p-12 rounded-[2.5rem] border border-[#C9A84C]/10 flex flex-col justify-between gap-10 hover:bg-white hover:shadow-xl transition-all duration-500 group">
              <div className="space-y-5">
                <span className="text-[10px] uppercase tracking-widest text-[#9e7c2e] font-bold">Scaling</span>
                <h4 className="text-3xl font-serif text-[#0a0a0a]">Paid Performance</h4>
                <p className="text-[10px] text-[#6b6b6b] leading-relaxed font-bold uppercase tracking-widest">Targeted Scale & Testing</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-[#e8e2d6] group-hover:border-[#C9A84C]/20 shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#9b9b9b]">Setup</span>
                  <span className="text-xl font-bold tracking-tighter text-[#0a0a0a]">from $70</span>
                </div>
                <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-[#1A56DB]/20 shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A56DB]">Full Funnel</span>
                  <span className="text-xl font-bold tracking-tighter text-[#1A56DB]">from $400</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

