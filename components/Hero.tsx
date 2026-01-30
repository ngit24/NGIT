"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <header className="relative w-full h-screen overflow-hidden flex items-center">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover scale-105"
          poster="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2886&auto=format&fit=crop"
        >
          <source src="./ngit.mp4" type="video/mp4" />
        </video>
        {/* Professional Gradient Overlay - Darker at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-slate-900/30 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-16">
        <div className="max-w-3xl space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-orange-100 text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            Admissions Open for 2026-27
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mt-4" style={{ fontFamily: '"Outfit", sans-serif' }}>
            Building Tomorrow's <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-green-400">
              Engineers Today
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-xl font-medium mt-6">
            Neil Gogte Institute of Technology (NGIT) stands at the forefront of engineering excellence in Hyderabad. A sister concern of KMIT, dedicated to innovation and project-based learning.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all shadow-[0_0_30px_-5px_rgba(251,146,60,0.5)] flex items-center justify-center gap-2 group text-sm">
              Explore Courses 
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-6 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm">
              Virtual Tour
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-70">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white font-medium">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </header>
  );
};

export default Hero;
