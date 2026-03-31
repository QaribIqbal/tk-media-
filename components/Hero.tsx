"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export const Hero = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.from(".hero-line", {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
    })
      .from(".hero-badge", {
        opacity: 0,
        y: 10,
        duration: 0.7,
      }, "-=0.8")
      .from(".hero-mockup", {
        y: 30,
        opacity: 0,
        duration: 1,
      }, "-=0.8")
      .from(".hero-stat", {
        opacity: 0,
        y: 10,
        stagger: 0.1,
        duration: 0.6,
      }, "-=0.7");
  }, { scope: container });

  return (
    <section id="home" ref={container} className="relative min-h-screen flex items-center pt-24 px-6 overflow-hidden bg-white">
      {/* Extremely subtle ambient top-right */}
      <div className="absolute top-0 right-0 w-[40%] h-[50%] bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.05),transparent_70%)] pointer-events-none" />

      {/* Gold accent line at very top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-6">
            {/* Badge */}
            <div className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#C9A84C]/20 bg-[#C9A84C]/5">
              <span className="w-1 h-1 rounded-full bg-[#C9A84C]" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#9e7c2e]">Digital Growth Agency</span>
            </div>

            {/* Brand name */}
            <h1 className="hero-line text-6xl md:text-8xl font-serif leading-[1.05] tracking-tight text-[#0a0a0a]">
              TK Media<span className="gold-gradient-text">.</span>
            </h1>

            {/* Tagline */}
            <p className="hero-line text-2xl md:text-3xl font-serif text-[#4a4a4a] leading-tight max-w-xl">
              Your Complete <span className="text-[#C9A84C] font-semibold">Digital Growth</span> Partner.
            </p>

            {/* Gold accent line */}
            <div className="hero-line gold-line-left w-20 mt-2 opacity-60" />
          </div>

          {/* Value statement */}
          <p className="hero-line text-lg text-[#6b6b6b] font-light leading-relaxed max-w-xl">
            From website to content to campaigns, we handle every layer of your brand's online presence.
          </p>

          {/* CTAs */}
          <div className="hero-line flex flex-wrap gap-8 items-center pt-2">
            {/* Primary CTA — Blue */}
            <a
              href="#contact"
              id="hero-primary-cta"
              className="btn-cta-blue inline-flex items-center gap-2 px-10 py-4 rounded-full text-base font-semibold tracking-wide"
            >
              Book a Free Strategy Call
            </a>

            {/* Secondary CTAs */}
            <div className="flex gap-2 items-center">
              <a
                href="mailto:hello@tkmedia.com"
                id="hero-email-cta"
                className="text-[#6b6b6b] hover:text-[#C9A84C] transition-colors text-sm font-bold uppercase tracking-[0.2em] flex items-center gap-2 group"
              >
                Email
                <span className="w-6 h-[1px] bg-[#e8e2d6] group-hover:bg-[#C9A84C] group-hover:w-10 transition-all" />
              </a>
              <a
                href="https://wa.me/92XXXXXXXXX"
                id="hero-whatsapp-cta"
                className="text-[#6b6b6b] hover:text-[#C9A84C] transition-colors text-sm font-bold uppercase tracking-[0.2em] flex items-center gap-2 group"
              >
                WhatsApp
                <span className="w-6 h-[1px] bg-[#e8e2d6] group-hover:bg-[#C9A84C] group-hover:w-10 transition-all" />
              </a>
            </div>
          </div>

          {/* Stats / pillars */}
          <div className="grid grid-cols-3 gap-8 pt-10 border-t border-[#e8e2d6]/50">
            {[
              { label: "Growth", value: "Structured" },
              { label: "Presence", value: "Consistent" },
              { label: "Execution", value: "Done-for-you" }
            ].map((item) => (
              <div key={item.label} className="hero-stat space-y-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9b9b9b] font-bold">{item.label}</p>
                <p className="text-[#0a0a0a] font-serif italic text-lg">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mockup panel */}
        <div className="lg:col-span-5 relative hero-mockup">
          <div className="relative group">
            {/* Extremely soft warmth behind card */}
            <div className="absolute -inset-10 bg-gradient-to-tr from-[#C9A84C]/10 via-transparent to-[#1A56DB]/5 rounded-[3rem] blur-3xl opacity-40" />

            <div className="relative bg-white rounded-[2.5rem] border border-[#e8e2d6] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.04)] aspect-square flex items-center justify-center p-8">
              {/* Gold top accent line inside card */}
              <div className="absolute top-0 left-8 right-8 h-[1px] bg-[#C9A84C]/30" />

              <div className="grid grid-cols-2 gap-6 w-full h-full">
                <div className="relative rounded-2xl overflow-hidden border border-[#e8e2d6]/50 shadow-sm">
                  <Image
                    src="/assets/nail.png"
                    alt="Work Preview"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
                <div className="flex flex-col gap-6">
                  <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#e8e2d6]/50 shadow-sm">
                    <Image
                      src="/assets/jewelluxe.png"
                      alt="Product Preview"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  </div>
                  <div className="h-1/3 bg-[#C9A84C]/90 p-5 rounded-2xl flex flex-col justify-end gap-1 shadow-sm">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white font-bold">Status</p>
                    <p className="text-sm font-serif italic text-white font-medium">Scaling Now</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 bg-white border border-[#e8e2d6] px-6 py-3 rounded-2xl shadow-lg z-20"
            >
              <p className="text-sm font-serif italic text-[#0a0a0a] tracking-wide font-medium">Digital Handled<span className="text-[#C9A84C]">.</span></p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

