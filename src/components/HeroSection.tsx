"use client";

import { motion } from "framer-motion";
import ImageComparisonSlider from "./ImageComparisonSlider";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-12 px-4"
      data-design-id="hero-section"
    >
      {/* Ambient background effects */}
      <div className="absolute inset-0 pointer-events-none" data-design-id="hero-bg-effects">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[120px] animate-glow-pulse" data-design-id="hero-glow-1" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/8 blur-[100px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} data-design-id="hero-glow-2" />
        <div className="absolute top-[30%] right-[20%] w-[300px] h-[300px] rounded-full bg-purple-400/5 blur-[80px]" data-design-id="hero-glow-3" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        data-design-id="hero-grid-pattern"
      />

      <div className="relative z-10 container mx-auto max-w-6xl" data-design-id="hero-content-container">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-8"
          data-design-id="hero-badge-wrapper"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs tracking-widest uppercase text-purple-300/90" data-design-id="hero-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" data-design-id="hero-badge-dot" />
            AI-Powered Art Generation
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] mb-6"
          data-design-id="hero-title"
        >
          <span className="block text-white" data-design-id="hero-title-line1">Model</span>
          <span className="block bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x" data-design-id="hero-title-line2">
            A80
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center text-lg sm:text-xl md:text-2xl text-white/50 font-light max-w-2xl mx-auto mb-4 tracking-tight"
          data-design-id="hero-tagline"
        >
          Transform Your Photos into Stunning Paintings
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center text-sm sm:text-base text-white/30 max-w-lg mx-auto mb-10"
          data-design-id="hero-description"
        >
          Harnessing deep neural style transfer, Model A80 reimagines every pixel
          of your photograph into a masterpiece worthy of a gallery wall.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          data-design-id="hero-cta-group"
        >
          <a
            href="#results"
            className="group relative px-8 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white font-medium text-sm tracking-wide shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 overflow-hidden"
            data-design-id="hero-cta-primary"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Results
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#gallery"
            className="px-8 py-3.5 rounded-full border border-white/10 text-white/70 hover:text-white hover:border-white/25 hover:bg-white/5 text-sm tracking-wide transition-all duration-300"
            data-design-id="hero-cta-secondary"
          >
            Explore Gallery
          </a>
        </motion.div>

        {/* Hero comparison slider */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          id="results"
          data-design-id="hero-slider-wrapper"
        >
          <ImageComparisonSlider
            beforeImage="/images/hagiang_before.jpg"
            afterImage="/images/hagiang_after.jpg"
            className="shadow-2xl shadow-purple-500/10"
          />
        </motion.div>
      </div>


    </section>
  );
}