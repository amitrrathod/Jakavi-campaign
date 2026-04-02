"use client";

import { useEffect, useState, useRef } from "react";
import { Instagram, Heart, MessageCircle } from "lucide-react";

const galleryImages = [
  { src: "/images/Insta1.png", alt: "Social Campaign 1", likes: "1.2k", comments: "48" },
  { src: "/images/Insta2.png", alt: "Social Campaign 2", likes: "856", comments: "32" },
  { src: "/images/Insta3.png", alt: "Social Campaign 3", likes: "2.4k", comments: "124" },
  { src: "/images/Insta4.png", alt: "Social Campaign 4", likes: "1.1k", comments: "56" },
];

export function SocialGallerySection() {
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
    <section id="community" ref={sectionRef} className="relative py-32 lg:py-48 bg-background overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header - Matching Continuity of Care style */}
        <div className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="inline-flex items-center gap-4 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-widest">
            <span className="w-12 h-px bg-foreground/20" />
            Social Presence
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-[96px] font-display tracking-tight leading-[0.85]">
            <span className="block">Jakavi</span>
            <span className="block text-white/30">Community</span>
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative aspect-square rounded-3xl overflow-hidden bg-foreground/5 border border-white/5 shadow-2xl transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                <Instagram className="w-8 h-8 text-white mb-2" />
                <div className="flex gap-6 text-white font-medium">
                  <span className="flex items-center gap-2">
                    <Heart className="w-5 h-5 fill-white" /> {image.likes}
                  </span>
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 fill-white" /> {image.comments}
                  </span>
                </div>
              </div>
              
              {/* Subtle glass effect border */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-lg font-display text-[#c084fc] hover:text-[#dda0dd] transition-colors group"
          >
            Follow the journey @JakaviLife
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>
      </div>

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#c084fc]/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
