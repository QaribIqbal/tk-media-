"use client";

import React, { useRef } from "react";
import { Instagram, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const Footer = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;
    const q = gsap.utils.selector(container);

    gsap.set(q(".footer-content > *"), { y: 20, opacity: 0 });

    ScrollTrigger.create({
      trigger: container.current,
      start: "top 95%",
      onEnter: () => {
        gsap.to(q(".footer-content > *"), {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out"
        });
      },
      once: true
    });
  }, { scope: container });

  return (
    <footer ref={container} className="bg-white border-t border-[#e8e2d6]/50 py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[30%] h-full bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.02),transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto footer-content grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 items-start relative z-10">
        <div className="md:col-span-4 space-y-8">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-[#C9A84C] rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <span className="font-serif font-bold text-xl">TK</span>
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-[#0a0a0a]">Media</span>
          </div>
          <p className="text-[#6b6b6b] leading-relaxed font-light text-sm max-w-sm">
            Architecting digital legacies for brands that refuse to be ignored. From custom strategy to high-frequency content.
          </p>
          <div className="flex gap-5">
            {[Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-[#e8e2d6] flex items-center justify-center text-[#9b9b9b] hover:text-[#C9A84C] hover:border-[#C9A84C] hover:bg-[#C9A84C]/5 transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 space-y-6">
          <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#0a0a0a]">Navigation</h4>
          <ul className="space-y-4">
            {["Services", "Portfolio", "Who We Are", "Pricing"].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(/ /g, "-")}`} className="text-sm text-[#6b6b6b] hover:text-[#C9A84C] transition-colors">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 space-y-8">
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#0a0a0a]">Get in Touch</h4>
            <p className="text-sm text-[#6b6b6b] leading-relaxed">Ready to grow your brand with clarity and confidence?</p>
          </div>
          <div className="space-y-4">
            <a 
              href="mailto:hello@tkmedia.com" 
              className="flex items-center gap-4 text-[#0a0a0a] hover:text-[#C9A84C] transition-colors group"
            >
              <div className="w-8 h-8 rounded-full border border-[#e8e2d6] flex items-center justify-center group-hover:border-[#C9A84C]/50 transition-colors">
                <Mail size={14} />
              </div>
              <span className="text-sm font-bold tracking-wider">hello@tkmedia.com</span>
            </a>
            <a 
              href="https://wa.me/92XXXXXXXXX" 
              className="flex items-center gap-4 text-[#0a0a0a] hover:text-[#C9A84C] transition-colors group"
            >
              <div className="w-8 h-8 rounded-full border border-[#e8e2d6] flex items-center justify-center group-hover:border-[#C9A84C]/50 transition-colors">
                <div className="w-3.5 h-3.5 bg-green-500 rounded-full animate-pulse" />
              </div>
              <span className="text-sm font-bold tracking-wider">WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-[#e8e2d6]/50 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 footer-content">
        <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#9b9b9b]">© {new Date().getFullYear()} TK Media. All rights reserved.</p>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-[#9b9b9b]">
          <a href="#" className="hover:text-[#0a0a0a] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#0a0a0a] transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};
