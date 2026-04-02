"use client";

import { useRef, useEffect, useState } from "react";
import { Play } from "lucide-react";

const narrativeSteps = [
  {
    id: "01",
    title: "Initial Diagnosis",
    description: "The moment of decision with patient and family."
  },
  {
    id: "02",
    title: "Long-Term Outcome",
    description: "Years of positive results and trust built."
  },
  {
    id: "03",
    title: "Conviction",
    description: "Maintaining therapy despite generic availability."
  }
];

export function PhysicianStorySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="physician-story" ref={sectionRef} className="relative py-32 lg:py-48 bg-background text-foreground overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c084fc]/10 blur-[150px] rounded-full pointer-events-none -translate-y-1/2" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <span className="inline-flex items-center gap-4 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-widest">
            <span className="w-12 h-px bg-foreground/20" />
            Physician Story
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-[96px] font-display tracking-tight leading-[0.85]">
            <span className="block">Physician Story:</span>
            <span className="block text-white/30">My First Jakavi</span>
          </h2>
        </div>

        {/* Content Split */}
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Video Poster Container */}
          <div 
            onClick={() => setIsPlaying(true)}
            className={`relative w-full aspect-video lg:aspect-[4/5] lg:col-span-6 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer transition-all duration-1000 delay-200 border border-white/5 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
          >
            {isPlaying ? (
              <iframe
                src="https://www.youtube.com/embed/FoBgVsKgcGY?autoplay=1"
                title="The Weight of the Pen - Doctor's Narrative"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                {/* Using a local campaign image as a placeholder for the video */}
                <img 
                  src="/images/Jakavi Brand Campaign (2).jpg" 
                  alt="The Weight of the Pen - Doctor's Narrative"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Play Button UI Center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 lg:w-24 lg:h-24 bg-[#c084fc]/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(192,132,252,0.4)] group-hover:scale-110 transition-transform duration-500">
                    <Play className="w-8 h-8 lg:w-10 lg:h-10 text-white ml-2" fill="white" />
                  </div>
                </div>

                {/* Video Meta Info Bottom */}
                <div className="absolute bottom-0 left-0 p-8 lg:p-10">
                  <span className="inline-block px-4 py-1.5 bg-black/50 backdrop-blur-md rounded-full text-white/90 text-sm font-mono mb-4 border border-white/10 uppercase tracking-wide">
                    2 Mins Length
                  </span>
                  <p className="text-white/80 text-lg leading-relaxed max-w-lg hidden md:block drop-shadow-sm">
                    A narrative showcasing the doctor&apos;s journey, their responsibility, and unwavering commitment to patient care.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Right Column: Narrative Steps */}
          <div className={`lg:col-span-6 flex flex-col justify-center transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
            
            <h3 className="text-3xl lg:text-5xl font-display text-foreground mb-16 relative inline-block">
              The Weight of the Pen
              <div className="absolute -bottom-6 left-0 w-16 h-1 bg-[#c084fc] rounded-full" />
            </h3>

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-foreground/10 before:via-foreground/10 before:to-transparent">
              {narrativeSteps.map((step, index) => (
                <div key={step.id} className="relative flex items-start gap-8 group">
                  {/* Timeline node */}
                  <div className={`relative isolate flex items-center justify-center shrink-0 w-10 h-10 rounded-full font-mono text-sm bg-background border border-foreground/20 transition-all duration-500 group-hover:border-[#c084fc] group-hover:text-[#c084fc] z-10 ${isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} style={{ transitionDelay: `${400 + (index * 200)}ms` }}>
                    {step.id}
                  </div>
                  
                  {/* Step content */}
                  <div className={`flex-1 pt-1 transition-all duration-500 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"}`} style={{ transitionDelay: `${500 + (index * 200)}ms` }}>
                    <h4 className="text-2xl font-display tracking-tight text-foreground mb-2 group-hover:text-[#c084fc] transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
