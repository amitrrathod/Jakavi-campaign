"use client";

import { useEffect, useState, useRef } from "react";

const stitchItems = [
  { 
    title: "Patient Milestone", 
    description: "Life event captured at home",
    icon: "milestone"
  },
  { 
    title: "Digital Stitch", 
    description: "Storytelling format connects moments",
    icon: "stitch"
  },
  { 
    title: "Clinic Connection", 
    description: "Shared journey with physician",
    icon: "clinic"
  },
];

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="infra" ref={sectionRef} className="relative py-32 lg:py-40 overflow-hidden">
        {/* Background accent — retiré, remplacé par l'image sphère */}
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-20">
          <span className={`inline-flex items-center gap-4 text-sm font-mono text-muted-foreground mb-8 transition-all duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            <span className="w-12 h-px bg-foreground/20" />
            Connected care
          </span>
          
          <div className="grid lg:grid-cols-[auto_1fr] gap-8 lg:gap-16 items-stretch">
            {/* Image globe — colonne gauche, pleine hauteur */}
            <div className={`w-48 lg:w-72 xl:w-80 shrink-0 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/world-3i68QNWJwmO7W19ztZWbevAwJQHzYL.png"
                alt="Global network sphere"
                className="w-full h-full object-contain object-center"
              />
            </div>

            {/* Titre + description empilés */}
            <div className="flex flex-col justify-center">
              <h2 className={`text-5xl md:text-6xl lg:text-[96px] font-display tracking-tight leading-[0.9] transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}>
                The &quot;Stitch&quot;
                <br />
                <span className="text-muted-foreground">Ecosystem</span>
              </h2>

              <p className={`mt-8 text-xl text-muted-foreground leading-relaxed max-w-lg transition-all duration-1000 delay-100 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}>
                An omnichannel approach that seamlessly connects patient home life milestones to the doctor&apos;s clinic, showing they&apos;re on this journey together.
              </p>
            </div>
          </div>
        </div>

        {/* Stitch items */}
        <div className={`mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          {stitchItems.map((item, index) => (
            <div
              key={item.title}
              className={`p-8 border border-foreground/10 bg-foreground/[0.02] transition-all duration-500 hover:border-foreground/30 hover:bg-[#c084fc]/30`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-6">
                {item.icon === "milestone" && (
                  <svg viewBox="0 0 48 48" className="w-12 h-12 text-[#eca8d6]">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                    <path d="M24 12v12l8 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="24" cy="24" r="3" fill="currentColor" />
                    <path d="M12 36l4-4M36 36l-4-4M24 40v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
                  </svg>
                )}
                {item.icon === "stitch" && (
                  <svg viewBox="0 0 48 48" className="w-12 h-12 text-[#eca8d6]">
                    <path d="M8 16c8-8 24-8 32 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M8 24c8-8 24-8 32 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                    <path d="M8 32c8-8 24-8 32 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                    <circle cx="12" cy="16" r="2" fill="currentColor" />
                    <circle cx="24" cy="20" r="2" fill="currentColor" />
                    <circle cx="36" cy="16" r="2" fill="currentColor" />
                  </svg>
                )}
                {item.icon === "clinic" && (
                  <svg viewBox="0 0 48 48" className="w-12 h-12 text-[#eca8d6]">
                    <rect x="10" y="18" width="28" height="22" fill="none" stroke="currentColor" strokeWidth="2" rx="2" />
                    <path d="M18 40v-8h12v8" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="M24 8v10M19 13h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="15" cy="26" r="2" fill="currentColor" opacity="0.5" />
                    <circle cx="33" cy="26" r="2" fill="currentColor" opacity="0.5" />
                  </svg>
                )}
              </div>
              <h3 className="text-xl font-display mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
