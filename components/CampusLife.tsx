"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const CampusLife = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      category: "Cultural Fest",
      title: "Nirvanna & Dandiya Night",
      description: "The most awaited annual celebration of culture, music, and dance.",
      featured: true
    },
    {
      id: 2,
      image: "https://ngit.ac.in/wp-content/uploads/2023/04/WhatsApp-Image-2023-04-02-at-18.18.21-768x576.jpeg",
      category: "Traditional Festival",
      title: "Patang Utsav",
      description: "Celebrating traditions together at NGIT.",
      featured: false
    },
    {
      id: 3,
      image: "https://educationbytes.in/wp-content/uploads/2021/04/Hackathon-Telangana-Today-683x430.jpg",
      category: "Technical Event",
      title: "Hackathons",
      description: "24-hour coding marathons in NGIT labs.",
      featured: false
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="campus" className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">Life at NGIT</span>
            <SectionHeading align="left">More Than Just Code.</SectionHeading>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 font-bold text-slate-900 hover:text-orange-600 transition-colors mb-6">
            View Gallery <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[400px] md:h-[350px]">
          {/* Main Slideshow - Takes 2/3 of the space */}
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden">
            <div className="relative h-full">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide
                      ? 'opacity-100'
                      : 'opacity-0'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white max-w-lg">
                    <div className="px-3 py-1 bg-slate-600 rounded-full inline-block text-xs font-bold mb-2">
                      {slide.category}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-1" style={{ fontFamily: '"Outfit", sans-serif' }}>
                      {slide.title}
                    </h3>
                    <p className="text-slate-300 text-sm">{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
              <div
                className="h-full bg-slate-600 transition-all duration-5000 ease-linear"
                style={{
                  width: `${((currentSlide + 1) / slides.length) * 100}%`
                }}
              />
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors opacity-0 hover:opacity-100 focus:opacity-100"
              aria-label="Previous slide"
            >
              <ArrowRight size={16} className="rotate-180" />
            </button>
            <button
              onClick={() => goToSlide((currentSlide + 1) % slides.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors opacity-0 hover:opacity-100 focus:opacity-100"
              aria-label="Next slide"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right Side Info Panel */}
          <div className="bg-white rounded-3xl p-6 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-orange-600 font-bold text-sm uppercase tracking-wider">
                  Campus Events
                </span>
                <span className="text-slate-500 text-sm">
                  {currentSlide + 1} / {slides.length}
                </span>
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: '"Outfit", sans-serif' }}>
                {slides[currentSlide].title}
              </h4>
              
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                {slides[currentSlide].description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
                  <span>{slides[currentSlide].category}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
                  <span>Annual Event</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
                  <span>Student Participation</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              {/* Slide Indicators */}
              <div className="flex gap-2 justify-center">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? 'bg-slate-900 w-6'
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <a href="#" className="w-full py-2 rounded-full bg-orange-600 hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 text-white text-sm font-medium">
                View Gallery <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusLife;
