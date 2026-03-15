"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Story", href: "#who-we-are" },
  { name: "Solutions", href: "#services" },
  { name: "Portfolios", href: "#portfolio" },
  { name: "Results", href: "#results" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 py-8",
        scrolled ? "py-4" : "py-8"
      )}
    >
      <div className={cn(
        "max-w-7xl mx-auto rounded-full transition-all duration-700 flex items-center justify-between px-10 border transition-colors",
        scrolled 
          ? "bg-[#050505]/80 backdrop-blur-3xl border-white/10 py-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.8)]" 
          : "bg-transparent border-transparent py-4"
      )}>
        <a href="#home" className="text-3xl font-serif tracking-tight text-white group">
          TK Media<span className="text-gold group-hover:animate-pulse">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/50 hover:text-white transition-all hover:tracking-[0.5em]"
            >
              {link.name}
            </a>
          ))}
          <div className="w-[1px] h-6 bg-white/10 mx-2" />
          <Button size="sm" href="#contact" className="px-8 gold-glow">
            Book Call
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 top-0 left-0 w-full h-full bg-[#050505]/95 backdrop-blur-3xl z-40 flex flex-col items-center justify-center p-12 md:hidden"
          >
            <button 
              className="absolute top-10 right-10 text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <div className="space-y-12 text-center">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-4xl font-serif text-white hover:text-gold transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {link.name}
                </motion.a>
              ))}
              <div className="pt-8">
                <Button size="lg" className="w-full" href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  Book Your Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
