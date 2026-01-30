"use client";

import React from "react";
import { Award, Users, Zap } from "lucide-react";

const Stats = () => {
  const stats = [
    { label: "Highest Package", val: "44 LPA", desc: "International Placement", icon: Award },
    { label: "Placement Rate", val: "90%+", desc: "Consistent Track Record", icon: Users },
    { label: "Learning Centers", val: "12+", desc: "Labs & CoEs", icon: Zap },
  ];

  return (
    <section className="relative z-30 px-6  mb-15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex items-start gap-4">
            <div className="p-3 bg-orange-50 rounded-lg text-orange-600">
              <stat.icon size={24} />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900" style={{ fontFamily: '"Outfit", sans-serif' }}>{stat.val}</h3>
              <p className="text-sm font-bold text-slate-700 uppercase tracking-wide mt-1">{stat.label}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
