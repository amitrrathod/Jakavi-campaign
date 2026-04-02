"use client";

import { useEffect, useRef, useState } from "react";

const challenges = [
  {
    number: "01",
    title: "Patent Cliff",
    description: "Lower-cost generics entering the market, threatening patient and physician loyalty.",
    icon: "molecules",
  },
  {
    number: "02",
    title: "Current Footprint",
    description: "~2,500 patients and ~200 loyal prescribers to protect from switching.",
    icon: "cells",
  },
  {
    number: "03",
    title: "Emotional Erosion",
    description: "Risk of patients abandoning proven therapy for cost alone.",
    icon: "molecules",
  },
];

// Floating dot particles visualization
function ParticleVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    // Generate stable particle positions
    const COUNT = 70;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const seed = i * 1.618;
      return {
        bx: ((seed * 127.1) % 1),
        by: ((seed * 311.7) % 1),
        phase: seed * Math.PI * 2,
        speed: 0.4 + (seed % 0.4),
        radius: 1.2 + (seed % 2.2),
      };
    });

    let time = 0;
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particles.forEach((p) => {
        const flowX = Math.sin(time * p.speed * 0.4 + p.phase) * 38;
        const flowY = Math.cos(time * p.speed * 0.3 + p.phase * 0.7) * 24;

        const bx = p.bx * w;
        const by = p.by * h;
        const dx = p.bx - mx;
        const dy = p.by - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist * 2.8);

        const x = bx + flowX + influence * Math.cos(time + p.phase) * 36;
        const y = by + flowY + influence * Math.sin(time + p.phase) * 36;

        const pulse = Math.sin(time * p.speed + p.phase) * 0.5 + 0.5;
        const alpha = 0.08 + pulse * 0.18 + influence * 0.3;

        ctx.beginPath();
        ctx.arc(x, y, p.radius + pulse * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(138, 43, 226, ${alpha})`;
        ctx.fill();
      });

      time += 0.016;
      frameRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-auto"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

// Cells SVG illustration
function CellsIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-16 h-16 text-purple-400/60">
      <circle cx="30" cy="40" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <circle cx="30" cy="40" r="6" fill="currentColor" opacity="0.4" />
      <circle cx="70" cy="35" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <circle cx="70" cy="35" r="8" fill="currentColor" opacity="0.3" />
      <circle cx="50" cy="80" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <circle cx="50" cy="80" r="5" fill="currentColor" opacity="0.5" />
      <circle cx="95" cy="75" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="95" cy="75" r="4" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

// Molecules SVG illustration
function MoleculesIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-16 h-16 text-cyan-400/60">
      <circle cx="60" cy="60" r="8" fill="currentColor" opacity="0.6" />
      <circle cx="30" cy="40" r="6" fill="currentColor" opacity="0.5" />
      <circle cx="90" cy="40" r="6" fill="currentColor" opacity="0.5" />
      <circle cx="30" cy="85" r="6" fill="currentColor" opacity="0.5" />
      <circle cx="90" cy="85" r="6" fill="currentColor" opacity="0.5" />
      <line x1="60" y1="60" x2="30" y2="40" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="60" y1="60" x2="90" y2="40" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="60" y1="60" x2="30" y2="85" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <line x1="60" y1="60" x2="90" y2="85" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="45" cy="25" r="4" fill="currentColor" opacity="0.3" />
      <line x1="30" y1="40" x2="45" y2="25" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="105" cy="60" r="4" fill="currentColor" opacity="0.3" />
      <line x1="90" y1="40" x2="105" y2="60" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  // Auto-scroll through challenges
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setActiveChallenge((prev) => (prev + 1) % challenges.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header - Full width with diagonal layout */}
        <div className="relative mb-24 lg:mb-32">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                <span className="w-12 h-px bg-foreground/30" />
                Challenge
              </span>
              <h2
                className={`text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.9] transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
              >
                The Business
                <br />
                <span className="text-muted-foreground">Challenge</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-4">
              <p className={`text-xl text-muted-foreground leading-relaxed transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}>
                Some journeys shouldn&apos;t be interrupted.
              </p>
            </div>
          </div>
        </div>

        {/* Auto-scroll Challenges Card */}
        <div 
          className={`relative bg-black border border-foreground/10 min-h-[500px] overflow-hidden transition-all duration-700 flex ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left: Auto-scrolling content */}
          <div className="relative flex-1 p-8 lg:p-12 bg-black">
            <ParticleVisualization />
            <div className="relative z-10">
              {/* Progress indicators */}
              <div className="flex gap-2 mb-8">
                {challenges.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveChallenge(index)}
                    className="group flex items-center gap-2"
                    aria-label={`Go to challenge ${index + 1}`}
                  >
                    <div className="relative h-1 w-12 bg-[#8A2BE2]/20 overflow-hidden">
                      <div 
                        className={`absolute inset-y-0 left-0 bg-[#8A2BE2] transition-all duration-300 ${
                          index === activeChallenge ? "w-full" : index < activeChallenge ? "w-full opacity-50" : "w-0"
                        }`}
                        style={{
                          animation: index === activeChallenge && !isPaused ? "progressFill 2.5s linear" : "none",
                        }}
                      />
                    </div>
                  </button>
                ))}
              </div>

              {/* Animated content */}
              <div className="relative min-h-[300px]">
                {challenges.map((challenge, index) => (
                  <div
                    key={challenge.number}
                    className={`absolute inset-0 transition-all duration-500 ${
                      index === activeChallenge 
                        ? "opacity-100 translate-y-0" 
                        : index < activeChallenge 
                          ? "opacity-0 -translate-y-8" 
                          : "opacity-0 translate-y-8"
                    }`}
                  >
                    <div className="flex items-start gap-6 mb-6">
                      <span className="font-mono text-sm text-muted-foreground">{challenge.number}</span>
                      <div className="opacity-60">
                        {challenge.icon === "cells" ? <CellsIcon /> : <MoleculesIcon />}
                      </div>
                    </div>
                    <h3 className="text-3xl lg:text-5xl font-display mb-6">
                      {challenge.title}
                    </h3>
                    <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-lg">
                      {challenge.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: image with black gradient blend, full height */}
          <div className="hidden lg:block relative w-[42%] shrink-0 overflow-hidden">
            <img
              src="/images/patient-breakfast.jpg"
              alt="Caregiver and Patient"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* Fade left edge and bottom into black for a seamless blend */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
        </div>

        {/* CSS for progress animation */}
        <style jsx>{`
          @keyframes progressFill {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </div>
    </section>
  );
}
