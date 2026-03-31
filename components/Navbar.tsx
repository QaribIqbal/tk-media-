"use client";

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const navLinks = [
  { name: "Story", href: "#who-we-are" },
  { name: "Solutions", href: "#services" },
  { name: "Portfolios", href: "#portfolio" },
  { name: "Results", href: "#results" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(() => {
    if (!container.current) return;
    const items = container.current.querySelectorAll(".nav-item");
    if (items.length > 0) {
      gsap.fromTo(items,
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "power2.out", clearProps: "y,opacity" }
      );
    }
  }, { scope: container });

  return (
    <nav
      ref={container}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6",
        scrolled ? "py-4" : "py-8"
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto rounded-full flex items-center justify-between px-8 border transition-all duration-500 relative z-10",
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-[#e8e2d6] py-3 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
          : "bg-transparent border-transparent py-4"
      )}>
        {/* Brand */}
        <a href="#home" className="nav-item text-2xl font-serif tracking-tight text-[#0a0a0a] group flex items-center gap-1">
          TK Media<span className="text-[#C9A84C] group-hover:scale-125 transition-transform">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-item text-[0.65rem] uppercase tracking-[0.3em] font-bold text-[#6b6b6b] hover:text-[#0a0a0a] transition-colors duration-300 py-2 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <div className="nav-item w-[1px] h-4 bg-[#e8e2d6] opacity-50" />
          <div className="nav-item">
            <a
              href="#contact"
              id="nav-cta"
              className="btn-cta-blue inline-flex items-center px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Book a Call
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="nav-item md:hidden text-[#0a0a0a] p-2 hover:bg-black/5 rounded-full transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-0 left-0 w-full h-full bg-white z-40 flex flex-col items-center justify-center p-12 md:hidden"
          >
            {/* Ambient gold background for mobile */}
            <div className="absolute top-0 right-0 w-full h-[40%] bg-gradient-to-b from-[#C9A84C]/5 to-transparent pointer-events-none" />
            
            <button
              className="absolute top-10 right-10 text-[#0a0a0a] p-3 hover:bg-black/5 rounded-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={28} />
            </button>

            <div className="space-y-10 text-center relative z-10 w-full max-w-xs">
              <div className="pb-8 mb-8 border-b border-[#e8e2d6]">
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#9e7c2e] font-bold mb-4">Navigation</p>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-4xl font-serif text-[#0a0a0a] py-3 hover:text-[#C9A84C] transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-cta-blue inline-flex justify-center w-full px-10 py-5 rounded-full text-lg font-bold"
                >
                  Book Free Call
                </a>
              </div>
              <div className="pt-8 flex justify-center gap-6">
                <a href="#" className="text-[#6b6b6b] text-xs font-bold uppercase tracking-widest">WhatsApp</a>
                <a href="#" className="text-[#6b6b6b] text-xs font-bold uppercase tracking-widest">Email</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

