"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const tales = [
  {
    id: "01",
    title: "The Wedding Diary",
    description: "A visual journey from heavy diagnosis to attending a daughter's wedding. The emotional progression shows why the family chooses to stay with Jakavi over a generic alternative.",
    message: "\"This treatment enabled a milestone worth more than cost savings.\"",
    image: "/images/The%20Wedding%20Diary.png"
  },
  {
    id: "02",
    title: "The Graduation",
    description: "A father diagnosed with myelofibrosis fears he won’t live to see his son graduate. The journey captures his physical struggle, emotional vulnerability, and gradual recovery after starting Jakavi.",
    message: "\"Some promises are too important to risk. Staying on the right treatment made this moment possible.\"",
    image: "/images/The%20Graduation.png"
  },
  {
    id: "03",
    title: "Regaining Normalcy",
    description: "A taxi driver whose life was disrupted by illness. Jakavi helps him regain not just health—but dignity, independence, and daily normalcy.",
    message: "\"It’s not just about surviving. It’s about getting life back—without interruption.\"",
    image: "/images/Regaining%20Normalcy.png"
  }
];

export function PatientStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Intersection observer to fade section in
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

  const goNext = () => setActiveIndex((prev) => (prev + 1) % tales.length);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + tales.length) % tales.length);

  // Auto-scroll loop, slowed down significantly to give much more reading time
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(goNext, 12000); // 12 seconds per slide
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section 
      id="jakavi-tales"
      ref={sectionRef} 
      className="relative min-h-screen lg:min-h-[900px] h-screen bg-black text-white overflow-hidden flex flex-col justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Massive Cinematic Background Images */}
      {tales.map((tale, index) => (
        <div 
          key={`bg-${tale.id}`} 
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === activeIndex ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
          }`}
        >
          <img 
            src={tale.image} 
            alt={tale.title} 
            className={`w-full h-full object-cover transition-transform duration-[15000ms] ease-out ${
              index === activeIndex ? "scale-105" : "scale-100"
            }`} 
          />
          {/* Subtle overlay gradients for text legibility without blocking the images */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/20 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full pt-24 pb-16 lg:py-32 h-full flex flex-col justify-between">
        
        {/* Header Section */}
        <div className={`transition-all duration-700 w-full text-left ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="inline-flex items-center gap-4 text-sm font-mono text-white/50 mb-6 uppercase tracking-widest">
            <span className="w-12 h-px bg-white/30" />
            Patient Story
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-[96px] font-display tracking-tight leading-[0.85] text-white">
            <span className="block">Jakavi</span>
            <span className="block text-white/30">Tales</span>
          </h2>
        </div>

        {/* Story Content Block (Bottom Left Alignment) */}
        <div className="flex-1 w-full flex flex-col justify-end items-start text-left mt-8">
          <div className="w-full max-w-3xl relative h-[380px] lg:h-[280px]">
            {tales.map((tale, index) => (
              <div 
                key={tale.id}
                className={`absolute inset-x-0 bottom-0 lg:bottom-auto lg:top-0 transition-all duration-1000 ease-out ${
                  index === activeIndex 
                    ? "opacity-100 translate-y-0" 
                    : index < activeIndex 
                      ? "opacity-0 -translate-y-8 pointer-events-none"
                      : "opacity-0 translate-y-8 pointer-events-none"
                }`}
              >
                <div className="pr-4">
                  <h3 className="text-3xl lg:text-5xl font-display mb-4 text-white drop-shadow-md">
                    {tale.title}
                  </h3>
                  <p className="text-base lg:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl drop-shadow-sm">
                    {tale.description}
                  </p>
                  
                  {/* Key Message Callout */}
                  <div className="inline-block px-6 py-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl">
                    <p className="text-white text-base lg:text-lg font-normal">
                      <b className="text-[#dda0dd] font-bold tracking-wider uppercase text-xs lg:text-sm mr-2 lg:mr-3">Key Message:</b> 
                      <br className="block sm:hidden" />
                      <span className="text-white italic leading-relaxed">{tale.message}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className={`mt-10 lg:mt-16 flex flex-col md:flex-row items-center justify-between gap-8 transition-opacity duration-700 delay-300 w-full ${isVisible ? "opacity-100" : "opacity-0"}`}>
          
          {/* Arrows */}
          <div className="flex gap-4">
            <button
              onClick={goPrev}
              className="p-4 bg-white/5 border border-white/20 hover:bg-[#c084fc]/30 hover:border-[#c084fc]/50 transition-all rounded-full group shadow-md"
              aria-label="Previous story"
            >
              <ArrowLeft className="w-5 h-5 text-white/90 group-hover:text-white transition-colors" />
            </button>
            <button
              onClick={goNext}
              className="p-4 bg-white/5 border border-white/20 hover:bg-[#c084fc]/30 hover:border-[#c084fc]/50 transition-all rounded-full group shadow-md"
              aria-label="Next story"
            >
              <ArrowRight className="w-5 h-5 text-white/90 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Progress Bars */}
          <div className="flex gap-3 w-full max-w-xl shrink-0">
            {tales.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="group flex-1 py-4 cursor-pointer"
                aria-label={`Go to story ${index + 1}`}
              >
                <div className="h-1.5 w-full bg-white/20 overflow-hidden rounded-full relative">
                  <div 
                    className={`absolute inset-y-0 left-0 transition-colors duration-300 ${
                      index === activeIndex ? "bg-[#c084fc]" : "bg-white/40"
                    } ${index < activeIndex ? "w-full" : "w-0"}`}
                    style={{
                      width: index <= activeIndex ? "100%" : "0%",
                      animation: index === activeIndex && !isPaused ? "fillProgress 12s linear" : "none",
                      transformOrigin: "left"
                    }}
                  />
                </div>
              </button>
            ))}
          </div>

        </div>
        
      </div>

      <style jsx>{`
        @keyframes fillProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
