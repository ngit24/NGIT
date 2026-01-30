"use client";

import React from "react";
import Head from "next/head";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import Placements from "../components/Placements";
import CampusLife from "../components/CampusLife";
import Footer from "../components/Footer";

// --- MAIN PAGE ---

const NgitProductionHome = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <Head>
        {/* Loading the "Outfit" font for that premium, geometric tech look */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <title>NGIT | Neil Gogte Institute of Technology</title>
      </Head>

      <Navigation />

      <Hero />

      <About />

      <Stats />

      <Placements />

      <CampusLife />

      <Footer />
    </div>
  );
};

export default NgitProductionHome;