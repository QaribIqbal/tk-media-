"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const designManagementImages = [
  "/assets/Design and Management/Dark Aesthetic Photo Grid Collage Social Media Feed Color Swatches Instagram Post.png",
  "/assets/Design and Management/crown meals.png",
  "/assets/Design and Management/insta post for American Global school.png",
  "/assets/Design and Management/insta post for turkish.png",
  "/assets/Design and Management/mdh 2.png",
  "/assets/Design and Management/mdh masaly 1.png",
  "/assets/Design and Management/methai.png",
  "/assets/Design and Management/nail.png",
  "/assets/Design and Management/shawls.png",
];

const brandingImages = [
  "/assets/Branding/ChatGPT Image Dec 13, 2025, 07_53_59 PM (1).png",
  "/assets/Branding/ChatGPT Image Dec 19, 2025, 11_22_45 PM.png",
  "/assets/Branding/ChatGPT Image Dec 19, 2025, 11_23_02 PM.png",
  "/assets/Branding/ChatGPT Image Dec 19, 2025, 11_23_18 PM.png",
  "/assets/Branding/Gemini_Generated_Image_5os1oj5os1oj5os1 (1).png",
  "/assets/Branding/Gemini_Generated_Image_7iqafm7iqafm7iqa (1).png",
  "/assets/Branding/Gemini_Generated_Image_8u69j88u69j88u69 (1).png",
  "/assets/Branding/Gemini_Generated_Image_ahed6mahed6mahed (1).png",
  "/assets/Branding/Gemini_Generated_Image_la6s6pla6s6pla6s (1).png",
  "/assets/Branding/Gemini_Generated_Image_lmrredlmrredlmrr (1).png",
  "/assets/Branding/Gemini_Generated_Image_tt0b2tt0b2tt0b2t (1).png",
];

const brandRefreshImages = [
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_15xkga15xkga15xk (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_39rq2e39rq2e39rq(1) kkk.png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_3tftzj3tftzj3tft (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_5os1oj5os1oj5os1 (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_7iqafm7iqafm7iqa (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_8u69j88u69j88u69 (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_ahed6mahed6mahed (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_j9quhcj9quhcj9qu (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_l5fmj7l5fmj7l5fm (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_la6s6pla6s6pla6s (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_lmrredlmrredlmrr (1).png",
  "/assets/Brand_refresh and Social_media_transformation/Gemini_Generated_Image_prlj7oprlj7oprlj (1).png",
  "/assets/Brand_refresh and Social_media_transformation/WhatsApp Image 2025-12-13 at 19.20.09_8c44a27f.jpg.jpeg",
  "/assets/Brand_refresh and Social_media_transformation/WhatsApp Image 2025-12-13 at 19.20.09_d0d61cce.jpg.jpeg",
  "/assets/Brand_refresh and Social_media_transformation/WhatsApp Image 2025-12-22 at 9.04.43 PM.jpeg",
];

export const Portfolio = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".portfolio-header"), { y: 30, opacity: 0 });
    gsap.set(q(".portfolio-item"), { y: 40, opacity: 0 });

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
        gsap.to(q(".portfolio-item"), {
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
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">Portfolio</span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#0a0a0a] leading-tight">
              Work <br />
              <span className="text-[#C9A84C]">Showcase.</span>
            </h2>
            <p className="text-lg text-[#6b6b6b] font-serif italic tracking-wide">Strategic transformations & brand architecture.</p>
          </div>
          <div className="w-20 h-[1px] bg-[#C9A84C] opacity-30 hidden md:block" />
        </div>

        <div className="portfolio-grid grid grid-cols-1 gap-40">
          {/* Social Media Design Samples Gallery */}
          <div className="portfolio-item space-y-12">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.3em]">Samples Gallery</span>
              <h3 className="text-4xl font-serif text-[#0a0a0a]">Social Media Design & Management</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {designManagementImages.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-[2rem] overflow-hidden border border-[#e8e2d6] group">
                  <Image src={img} alt={`Sample ${idx}`} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              ))}
            </div>
          </div>

          {/* Branding Samples Gallery */}
          <div className="portfolio-item space-y-12">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.3em]">Visual Identity</span>
              <h3 className="text-4xl font-serif text-[#0a0a0a]">Branding & Logo Samples</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {brandingImages.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-[2rem] overflow-hidden border border-[#e8e2d6] group">
                  <Image src={img} alt={`Branding ${idx}`} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              ))}
            </div>
          </div>

          {/* Brand Refresh Samples Gallery */}
          <div className="portfolio-item space-y-12">
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.3em]">Transformations</span>
              <h3 className="text-4xl font-serif text-[#0a0a0a]">Brand Refresh Gallery</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {brandRefreshImages.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-[2rem] overflow-hidden border border-[#e8e2d6] group">
                  <Image src={img} alt={`Refresh ${idx}`} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              ))}
            </div>
          </div>

          {/* Well Heard - Strategy Case Study */}
          <div className="portfolio-item grid grid-cols-1 lg:grid-cols-12 gap-16 items-start pt-20 border-t border-[#e8e2d6]/50">
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-6 border-l-4 border-[#C9A84C] pl-8">
                <span className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.3em]">Case Study: Well Heard</span>
                <h3 className="text-4xl md:text-5xl font-serif text-[#0a0a0a]">Creative Strategy</h3>
                <p className="text-lg text-[#6b6b6b] leading-relaxed">
                  Building trust and emotional clarity for a specialized mental health platform.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <p className="text-[10px] uppercase font-bold text-[#0a0a0a] tracking-[0.2em] border-b border-[#e8e2d6] pb-2">Target Audience</p>
                  <ul className="text-sm text-[#6b6b6b] leading-snug space-y-2">
                    <li>Young adults (18–35) dealing with stress & anxiety</li>
                    <li>Seeking mental clarity & self-growth</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] uppercase font-bold text-[#0a0a0a] tracking-[0.2em] border-b border-[#e8e2d6] pb-2">Brand Tone</p>
                  <div className="flex flex-wrap gap-2">
                    {["Calm", "Supportive", "Reassuring"].map(t => (
                      <span key={t} className="text-[9px] uppercase tracking-widest bg-gray-50 px-2 py-1 border border-gray-100 rounded">{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gray-50 rounded-[2rem] border border-[#e8e2d6] space-y-6">
                <p className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.2em]">Visual Strategy</p>
                <div className="grid grid-cols-2 gap-4">
                  {["Soft colors", "Clean layouts", "Minimal text", "Gentle typography"].map(v => (
                    <div key={v} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                      <span className="text-sm text-[#4a4a4a]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative h-full">
              <div className="relative aspect-square md:aspect-video rounded-[3rem] overflow-hidden border border-[#e8e2d6] shadow-xl group bg-gray-50">
                <Image
                  src="/assets/nail.png"
                  alt="Well Heard Strategy"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-[4s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 text-white space-y-2">
                  <p className="text-[10px] uppercase font-bold tracking-[0.4em]">Content pillars</p>
                  <p className="text-2xl font-serif italic">Education, Relatability & Validation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Personal Brands Section */}
          <div className="portfolio-item bg-gray-50 rounded-[4rem] p-12 md:p-20 border border-[#e8e2d6] relative overflow-hidden text-center space-y-12">
            {/* Same as before */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#C9A84C]/5 blur-[100px] rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#1A56DB]/5 blur-[100px] rounded-full" />

            <div className="space-y-6 max-w-3xl mx-auto relative z-10 text-center flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.4em]">Service Focus</span>
              <h3 className="text-5xl md:text-6xl font-serif text-[#0a0a0a]">Personal Branding</h3>
              <p className="text-xl text-[#6b6b6b] leading-relaxed italic font-serif">"Designed with Intention."</p>
              <p className="text-lg text-[#4a4a4a] max-w-2xl font-light">
                Personal branding is not about looking perfect online; it’s about being clear, consistent, and intentional. We shape brands that reflect who you are and how you want to grow.
              </p>
              <div className="w-12 h-[1px] bg-[#C9A84C] mt-8 opacity-40 mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { title: "Personality", desc: "Defining brand voice" },
                { title: "Consistency", desc: "Visual alignment" },
                { title: "Positioning", desc: "Content direction" },
                { title: "Values", desc: "Authentic presence" }
              ].map(item => (
                <div key={item.title} className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-white shadow-sm flex flex-col gap-2 group hover:bg-white transition-all">
                  <span className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-[0.2em]">{item.title}</span>
                  <p className="text-sm text-[#4a4a4a] font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transformations: Jewlluxe & Spice Bazar */}
          <div className="portfolio-item grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Jewlluxe */}
            <div className="group space-y-8 p-10 rounded-[3rem] border border-[#e8e2d6] hover:border-[#C9A84C]/30 transition-all bg-white hover:shadow-2xl">
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border border-[#e8e2d6]">
                <Image src="/assets/jewelluxe.png" alt="Jewlluxe" fill className="object-cover group-hover:scale-105 transition-all duration-700" />
                <div className="absolute top-6 left-6 bg-white/90 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-black shadow-sm">Brand Refresh</div>
              </div>
              <div className="space-y-6">
                <h4 className="text-3xl font-serif">Jewlluxe</h4>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <span className="text-[10px] font-bold text-[#C9A84C] uppercase shrink-0 pt-1">Before:</span>
                    <p className="text-xs text-[#6b6b6b] leading-relaxed">Lacked consistency and product focus. Didn’t reflect luxury feel.</p>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[10px] font-bold text-[#1A56DB] uppercase shrink-0 pt-1">After:</span>
                    <p className="text-xs text-[#0a0a0a] leading-relaxed">Soft, elegant direction. Redesigned visuals & standardized layouts.</p>
                  </div>
                </div>
                <div className="pt-6 border-t border-[#e8e2d6] flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#9b9b9b]">Results</span>
                    <span className="text-lg font-serif italic text-[#1A56DB]">14K+ Organic Views</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Spice Bazar */}
            <div className="group space-y-8 p-10 rounded-[3rem] border border-[#e8e2d6] hover:border-[#1A56DB]/30 transition-all bg-white hover:shadow-2xl">
              {/* Product shoots / Spice Bazar */}
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border border-[#e8e2d6]">
                <Image src="/assets/Design and Management/mdh masaly 1.png" alt="Spice Bazar" fill className="object-cover group-hover:scale-105 transition-all duration-700" />
                <div className="absolute top-6 left-6 bg-white/90 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-black shadow-sm">Social Transformation</div>
              </div>
              <div className="space-y-6">
                <h4 className="text-3xl font-serif">Spice Bazar</h4>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <span className="text-[10px] font-bold text-[#C9A84C] uppercase shrink-0 pt-1">The Problem:</span>
                    <p className="text-xs text-[#6b6b6b] leading-relaxed">Mixed lighting, uneven layouts, no festive identity or storytelling.</p>
                  </div>
                  <div className="flex gap-4">
                    <span className="text-[10px] font-bold text-[#1A56DB] uppercase shrink-0 pt-1">The Fix:</span>
                    <p className="text-xs text-[#0a0a0a] leading-relaxed">Festive aesthetic, cinematic lighting, and conversion-focused layouts.</p>
                  </div>
                </div>
                <div className="pt-6 border-t border-[#e8e2d6] flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#9b9b9b]">Approach</span>
                    <span className="text-lg font-serif italic text-[#C9A84C]">Cultural Storytelling</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

