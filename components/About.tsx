"use client";

import React from "react";
import { BookOpen, Cpu } from "lucide-react";
import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";

const About = () => {
  return (
    <section id="academics" className="py-20 md:py-25 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-orange-100/50 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-green-100/50 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-[6px] border-white">
              <img 
                src="https://ngit.ac.in/wp-content/uploads/2023/01/campus_pic26-1200x500.jpeg" 
                alt="NGIT Campus Building" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-900/90 to-transparent">
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div className="inline-block px-4 py-1 rounded-full bg-orange-50 text-orange-600 font-bold text-xs uppercase tracking-widest border border-orange-100">
              Why Choose NGIT?
            </div>
            <SectionHeading align="left">
              Empowering the Next <br />
              <span className="text-orange-600">Generation of Engineers.</span>
            </SectionHeading>
            
            <p className="text-base text-slate-600 leading-relaxed">
              NGIT, established by KMTES, builds careers through our unique <strong>Finishing School</strong> concept, preparing industry-ready engineers from Day 1.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <FeatureCard 
                title="Niranthar" 
                desc="finishing school program ensuring industry readiness from Day 1." 
                icon={BookOpen}
              />
              <FeatureCard 
                title="Research Focus" 
                desc="Centers of Excellence for AI, ML, and IoT with 24/7 lab access." 
                icon={Cpu}
                color="green"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
