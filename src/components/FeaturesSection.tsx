"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    id: "quality",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
    ),
    title: "High Resolution",
    description: "Output paintings in stunning 4K resolution, preserving every brushstroke detail.",
  },
  {
    id: "speed",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Fast Processing",
    description: "GPU-accelerated inference delivers your painting in seconds, not hours.",
  },
];

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-28 px-4" data-design-id="features-section">
      <div className="absolute inset-0 pointer-events-none" data-design-id="features-bg">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" data-design-id="features-top-line" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" data-design-id="features-bottom-line" />
      </div>

      <div ref={ref} className="relative z-10 container mx-auto max-w-5xl" data-design-id="features-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
          data-design-id="features-header"
        >
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-purple-400/60 mb-4" data-design-id="features-label">Technology</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4" data-design-id="features-title">
            <span className="text-white">Powered by </span>
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Advanced AI</span>
          </h2>
          <p className="text-white/30 max-w-md mx-auto text-sm" data-design-id="features-subtitle">
            State-of-the-art neural networks that understand both composition and artistic expression.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-design-id="features-grid">
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              className="glass rounded-2xl p-6 hover:bg-white/[0.06] transition-all duration-500 group"
              data-design-id={`feature-card-${feature.id}`}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/10 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 group-hover:border-purple-500/30 transition-all duration-300" data-design-id={`feature-icon-${feature.id}`}>
                {feature.icon}
              </div>
              <h3 className="text-base font-semibold text-white/90 mb-2" data-design-id={`feature-title-${feature.id}`}>{feature.title}</h3>
              <p className="text-sm text-white/30 leading-relaxed" data-design-id={`feature-desc-${feature.id}`}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}