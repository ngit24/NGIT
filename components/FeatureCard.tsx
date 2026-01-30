"use client";

import React from "react";
import { ArrowRight, LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  desc: string;
  icon: LucideIcon;
  color?: string;
}

const FeatureCard = ({ title, desc, icon: Icon, color = "blue" }: FeatureCardProps) => (
  <div className="bg-slate-50 p-6 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100 group cursor-pointer">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:rotate-6 ${color === 'green' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
      <Icon size={24} />
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: '"Outfit", sans-serif' }}>{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm">{desc}</p>
    <div className="mt-4 flex items-center text-sm font-bold text-slate-900 group-hover:gap-2 transition-all">
      <span>Explore</span> <ArrowRight size={16} className="ml-1" />
    </div>
  </div>
);

export default FeatureCard;
