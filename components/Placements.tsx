"use client";

import React from "react";
import { Globe, Award, Users, LucideIcon } from "lucide-react";

interface StatCardProps {
  number: string;
  label: string;
  icon: LucideIcon;
}

const StatCard = ({ number, label, icon: Icon }: StatCardProps) => (
  <div className="group relative p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300">
    <div className="relative z-10">
      <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-orange-600/20">
        <Icon size={24} />
      </div>
      <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight" style={{ fontFamily: '"Outfit", sans-serif' }}>
        {number}
      </h3>
      <p className="text-slate-400 font-medium uppercase tracking-wider text-sm">{label}</p>
    </div>
  </div>
);

const Placements = () => {
  const brands = [
    { 
      company: "Amazon", 
      logo: "/logos/amazon.svg",
      fallbackColor: "#FF9900"
    },
   
    
    { 
      company: "Cognizant", 
      logo: "/logos/cognizant.svg",
      fallbackColor: "#00A3E0"
    },
    
    { 
      company: "Meta", 
      logo: "/logos/meta.svg",
      fallbackColor: "#1877F2"
    },
    
    { 
      company: "Flipkart", 
      logo: "/logos/flipkart.svg",
      fallbackColor: "#2874F0"
    },
   
  ];

  return (
    <section id="placements" className="py-24 bg-slate-900 text-white relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-3">Bhavishya Dwar</h3>
          <h2 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: '"Outfit", sans-serif' }}>
            Where Careers Take Flight
          </h2>
          <p className="text-slate-400 text-lg">
            Our placement cell, <strong>"Bhavishya Dwar"</strong> (Gateway to Future), connects talent with global opportunities.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 border-b border-slate-800 pb-12">
          {brands.map((brand, i) => (
            <div key={i} className="h-24 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300 p-4 group">
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={brand.logo}
                  alt={brand.company}
                  className={`object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300 ${
                    brand.company === 'Flipkart' ? 'h-15 w-auto' : 'max-h-12 max-w-full'
                  }`}
                  style={{
                    filter: brand.company === 'Microsoft' || brand.company === 'Cognizant' 
                      ? 'brightness(0) invert(1)' 
                      : 'brightness(0) invert(0.8)'
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard number="100+" label="Companies Visited" icon={Globe} />
          <StatCard number="44 LPA" label="Highest Package" icon={Award} />
          <StatCard number="1000+" label="Offers Made" icon={Users} />
        </div>
      </div>
    </section>
  );
};

export default Placements;
