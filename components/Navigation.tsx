"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-xl shadow-lg py-3 border-b border-orange-100" : "bg-transparent py-6"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="NGIT Logo" 
              className={`h-12 w-auto transition-all ${scrolled ? "" : "bg-white/10 backdrop-blur-md rounded-lg p-1"}`}
            />
            <div className="leading-none">
              {/* <h1 className={`text-2xl font-bold tracking-tighter ${scrolled ? "text-slate-900" : "text-white"}`} style={{ fontFamily: '"Outfit", sans-serif' }}>
                NGIT
              </h1> */}
            </div>
          </div>

          {/* Desktop Menu */}
          <div className={`hidden md:flex items-center gap-8 ${scrolled ? "text-slate-700" : "text-white"}`}>
            {['Academics', 'Departments', 'Placements', 'Campus Life'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-base font-semibold hover:text-orange-500 transition-colors tracking-wide"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                {item}
              </a>
            ))}
            <a 
              href="#apply" 
              className={`px-6 py-2.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95 text-base ${scrolled ? "bg-orange-600 text-white hover:bg-orange-700" : "bg-white text-orange-600 hover:bg-orange-50"}`}
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              Admissions 2026
            </a>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden ${scrolled ? "text-slate-900" : "text-white"}`}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden animate-in slide-in-from-top-10">
          <div className="flex flex-col gap-6 text-2xl font-bold text-slate-900" style={{ fontFamily: '"Poppins", sans-serif' }}>
            <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#academics" onClick={() => setMenuOpen(false)}>Academics</a>
            <a href="#placements" onClick={() => setMenuOpen(false)}>Placement Cell</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a href="#apply" className="text-blue-600">Apply Now</a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
