"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const CTA = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
      }
    });

    tl.from(".cta-content > *", {
      y: 20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out"
    });
  }, { scope: container });

  return (
    <section id="contact" ref={container} className="py-40 px-6 relative overflow-hidden bg-white">
      {/* Gold top accent rule */}
      <div className="absolute top-0 left-0 right-0 subtle-divider" />

      {/* Very subtle warm gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fafafa] to-white pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.04),transparent_65%)] pointer-events-none" />

      <div className="cta-content max-w-5xl mx-auto text-center space-y-14 relative z-10">
        <div className="space-y-7">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9A84C]/20 bg-[#C9A84C]/5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#9e7c2e]">Limited Intake</span>
          </div>

          {/* Headline */}
          <h2 className="text-5xl md:text-7xl font-serif text-[#0a0a0a] tracking-tight leading-tight">
            Currently Accepting<br />
            <span className="text-[#C9A84C]">5 New Clients Only.</span>
          </h2>

          {/* Value reminder */}
          <p className="text-lg md:text-xl text-[#6b6b6b] font-light leading-relaxed max-w-2xl mx-auto">
            We work with a limited number of clients to ensure quality and boutique attention to every detail of your brand's online presence.
          </p>
        </div>

        {/* Gold divider */}
        <div className="gold-line w-24 mx-auto opacity-40" />

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
          {/* Primary — Blue */}
          <a
            href="https://calendly.com"
            id="cta-primary-book-call"
            className="btn-cta-blue inline-flex items-center gap-2 px-12 py-5 rounded-full text-lg font-bold tracking-wide shadow-lg hover:shadow-2xl transition-all"
          >
            Book a Free Strategy Call
          </a>

          <div className="flex items-center gap-8">
            {/* Secondary — Email */}
            <a
              href="mailto:hello@tkmedia.com"
              id="cta-email"
              className="text-[#6b6b6b] font-bold tracking-[0.2em] uppercase text-xs hover:text-[#C9A84C] transition-all flex items-center gap-3 group"
            >
              Email Us
              <span className="w-6 h-[1px] bg-[#e8e2d6] group-hover:w-10 group-hover:bg-[#C9A84C] transition-all duration-300" />
            </a>

            {/* Secondary — WhatsApp */}
            <a
              href="https://wa.me/92XXXXXXXXX"
              id="cta-whatsapp"
              className="text-[#6b6b6b] font-bold tracking-[0.2em] uppercase text-xs hover:text-[#C9A84C] transition-all flex items-center gap-3 group"
            >
              WhatsApp
              <span className="w-6 h-[1px] bg-[#e8e2d6] group-hover:w-10 group-hover:bg-[#C9A84C] transition-all duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

