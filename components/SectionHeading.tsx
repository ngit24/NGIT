"use client";

import React from "react";

const SectionHeading = ({ children, align = "center" }) => (
  <h2 className={`text-3xl md:text-5xl font-bold mb-6 text-slate-900 tracking-tight ${align === "left" ? "text-left" : "text-center"}`} style={{ fontFamily: '"Outfit", sans-serif' }}>
    {children}
  </h2>
);

export default SectionHeading;
