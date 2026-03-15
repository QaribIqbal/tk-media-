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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useGSAP(() => {
    gsap.from(".footer-item", {
      y: 20,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 90%",
      }
    });
  }, { scope: container });

  return (
    <footer ref={container} className="pt-40 pb-20 px-6 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-20">
          <div className="md:col-span-5 space-y-12 footer-item">
            <div className="space-y-6">
              <h3 className="text-4xl font-serif tracking-tight text-white">TK Media<span className="text-gold">.</span></h3>
              <p className="text-white/40 leading-relaxed font-serif italic text-lg max-w-sm">
                Architecting digital legacies for brands that demand structure and excellence.
              </p>
            </div>
            
            <div className="flex gap-8">
              {[Instagram, Linkedin, Twitter, Mail].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:border-gold hover:text-gold transition-all duration-500"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="space-y-8 footer-item">
              <p className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Solutions</p>
              <ul className="space-y-4">
                {["Website Architecture", "Visual Identity", "Growth Map", "Paid Performance"].map(item => (
                  <li key={item}>
                    <a href="#" className="text-white/40 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-8 footer-item">
              <p className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Foundation</p>
              <ul className="space-y-4">
                {["Our Story", "Portfolio", "Case Studies", "Contact"].map(item => (
                  <li key={item}>
                    <a href="#" className="text-white/40 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-8 hidden lg:block footer-item">
              <p className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Legal</p>
              <ul className="space-y-4">
                {["Privacy Policy", "Terms of Service", "Imprint"].map(item => (
                  <li key={item}>
                    <a href="#" className="text-white/40 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-40 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 footer-item">
          <p className="text-white/20 text-xs uppercase tracking-[0.4em] font-bold">
            &copy; {new Date().getFullYear()} TK Media Agency. All Rights Reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-4 text-white/40 hover:text-gold transition-colors text-xs uppercase tracking-[0.4em] font-bold"
          >
            Back to Top
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold transition-colors">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
