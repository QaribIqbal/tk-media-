"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const WhoWeAre = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });

    tl.from(".who-img", {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    })
    .from(".who-content > *", {
      y: 20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=0.6");
  }, { scope: container });

  return (
    <section id="who-we-are" ref={container} className="py-40 px-6 bg-white relative overflow-hidden">
      {/* Subtle gold decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(201,168,76,0.03),transparent_50%)]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        <div className="who-img order-2 lg:order-1 relative">
          <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-[#e8e2d6] group">
            <Image 
              src="/assets/methai.png" 
              alt="Strategy Session" 
              fill 
              className="object-cover scale-100 group-hover:scale-105 transition-transform duration-[3s] ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
          </div>
          
          <div className="absolute -bottom-8 -right-8 bg-white p-10 rounded-[2rem] hidden md:block border border-[#e8e2d6] shadow-[0_15px_40px_rgba(0,0,0,0.08)]">
            <p className="text-[#0a0a0a] text-4xl font-serif font-bold tracking-tight">Strategy</p>
            <p className="text-[#9e7c2e] text-[10px] tracking-[0.4em] uppercase font-bold mt-2">Driven Growth</p>
            <div className="w-12 h-[1px] bg-[#C9A84C] mt-4 opacity-40" />
          </div>

          {/* Decorative floating line */}
          <div className="absolute -top-8 -left-8 w-32 h-32 border-t border-l border-[#C9A84C]/20 rounded-tl-[2.5rem] -z-10" />
        </div>

        <div className="who-content order-1 lg:order-2 space-y-12">
          <div className="space-y-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A84C] font-bold">The Vision</span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#0a0a0a] leading-[1.1] tracking-tight">
              Bringing Structure to <br />
              <span className="text-[#C9A84C]">Digital Growth.</span>
            </h2>
          </div>

          <div className="space-y-8 text-[#4a4a4a] leading-relaxed text-lg font-serif italic max-w-xl">
            <p className="line-clamp-none">
              TK Media was birthed from a singular vision: to curate digital legacies that refuse to be ignored.
            </p>
          </div>

          <div className="space-y-8 text-[#6b6b6b] leading-relaxed text-base font-light max-w-xl">
            <p>
              Too many brands falter because their design, logic, and marketing are disconnected. 
              We architect unified digital presences that bring design and strategy into one elite orbit.
            </p>
            <p>
              From custom-built web platforms to high-frequency content campaigns, 
              we partner with brands ready to scale with absolute clarity and prestige.
            </p>
          </div>

          <div className="relative p-10 bg-gray-50 rounded-[2.5rem] border border-[#e8e2d6] group hover:bg-white hover:shadow-[0_15px_40px_rgba(0,0,0,0.03)] transition-all duration-500">
            <div className="absolute top-0 left-10 -translate-y-1/2 bg-white border border-[#e8e2d6] px-6 py-1 rounded-full text-[#9e7c2e] text-[10px] uppercase tracking-[0.3em] font-bold">
              Our Legacy
            </div>
            <p className="text-[#0a0a0a] italic font-serif text-lg leading-relaxed">
              "We built TK Media after seeing the chaos of fragmented services. Our goal is simple: architectural clarity, consistent prestige, and exponential scale."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

